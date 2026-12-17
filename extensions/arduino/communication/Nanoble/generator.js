function addGenerator(Blockly) {

    // ============================================================
    // BLE CONNECTION CORE
    // ------------------------------------------------------------
    // Arduino Nano (atmega328old) has only 30720 bytes flash and 2048 bytes RAM,
    // and this firmware contains every module. To fit:
    //   - no sscanf and no String class (small strtok/strtol parser instead)
    //   - every fixed text lives in flash (PSTR / F() / PROGMEM)
    //   - one shared function for each kind of reply
    // The BLE command protocol is unchanged.
    // ============================================================
    Blockly.Arduino.nano_ble_connection = function (block) {

        const rxPin = Blockly.Arduino.valueToCode(block, 'RX', Blockly.Arduino.ORDER_ATOMIC) || '10';
        const txPin = Blockly.Arduino.valueToCode(block, 'TX', Blockly.Arduino.ORDER_ATOMIC) || '11';
        const baud  = Blockly.Arduino.valueToCode(block, 'BAUD', Blockly.Arduino.ORDER_ATOMIC) || '9600';

        // ================= INCLUDES =================
        Blockly.Arduino.includes_['software_serial'] = `#include <SoftwareSerial.h>`;
        Blockly.Arduino.includes_['servo'] = `#include <Servo.h>`;
        Blockly.Arduino.includes_['dht'] = `#include <DHT.h>`;
        Blockly.Arduino.includes_['tm1637'] = `#include <TM1637Display.h>`;
        Blockly.Arduino.includes_['neopixel'] = `#include <Adafruit_NeoPixel.h>`;
        Blockly.Arduino.includes_['wire'] = `#include <Wire.h>`;
        Blockly.Arduino.includes_['lcd'] = `#include <LiquidCrystal_I2C.h>`;
        Blockly.Arduino.includes_['tcs34725'] = `#include <Adafruit_TCS34725.h>`;
        Blockly.Arduino.includes_['math'] = `#include <math.h>`;
        // Forward declaration: Arduino auto-prototypes are placed after includes,
        // so RgbLedEntry must be known before the rgbLedGet()/rgbLedApply() prototypes.
        Blockly.Arduino.includes_['rgbled_fwd'] = `struct RgbLedEntry;`;

        // ================= GLOBAL DEFINITIONS =================
        Blockly.Arduino.definitions_['ble_serial'] =
`SoftwareSerial BLESerial(${rxPin}, ${txPin});`;

        Blockly.Arduino.definitions_['ble_globals'] =
`char inBuf[72];
uint8_t inLen = 0;
unsigned long lastReadTime = 0;

Servo servoObj;
DHT* dht1 = NULL;
TM1637Display* display4 = NULL;
Adafruit_NeoPixel* ledMatrix = NULL;
LiquidCrystal_I2C* lcdI2c = NULL;
Adafruit_TCS34725* colourSensor = NULL;

// ---------- replies (all texts stay in flash) ----------
const char E_FMT[] PROGMEM = "ERR:INVALID_FORMAT";
const char E_DISP[] PROGMEM = "ERR:DISPLAY_NOT_INIT";
const char E_LED[] PROGMEM = "ERR:LED_NOT_INIT";
const char E_RGB[] PROGMEM = "ERR:RGBLED_NOT_INIT";
const char E_CHAN[] PROGMEM = "ERR:INVALID_CHANNEL";
const char E_CUR[] PROGMEM = "ERR:CURRENT_NOT_INIT";
const char E_VOLT[] PROGMEM = "ERR:VOLTAGE_NOT_INIT";
const char E_ENC[] PROGMEM = "ERR:ENCODER_NOT_INIT";
const char E_JOY[] PROGMEM = "ERR:JOYSTICK_NOT_INIT";
const char E_LCD[] PROGMEM = "ERR:LCD_NOT_INIT";
const char E_COL[] PROGMEM = "ERR:COLOUR_NOT_INIT";
const char E_LISTEN[] PROGMEM = "ERR:NOT_LISTENING";

void sendP(const char* msg) __attribute__((noinline));
void sendL(long value) __attribute__((noinline));
void sendF(float value) __attribute__((noinline));
void sendOk() __attribute__((noinline));

void sendP(const char* msg) {
  BLESerial.println((const __FlashStringHelper*)msg);
  Serial.println((const __FlashStringHelper*)msg);
}
void sendL(long value) { BLESerial.println(value); Serial.println(value); }
void sendF(float value) { BLESerial.println(value); Serial.println(value); }
void sendOk() { sendP(PSTR("OK")); }
void sendBool(bool value) { sendP(value ? PSTR("1") : PSTR("0")); }

// ---------- command arguments ----------
char* cmdArgs[8];
uint8_t cmdArgCount = 0;
const char* cmdLine = "";

// Small integer parser (replaces strtol/atoi). base 0 = decimal, or hex with "0x".
long parseNumber(const char* s, uint8_t base, const char** end) {
  while (*s == ' ') s++;
  bool negative = *s == '-';
  if (negative || *s == '+') s++;
  if (base != 10 && s[0] == '0' && (s[1] | 32) == 'x') { base = 16; s += 2; }
  else if (base == 0) base = 10;
  long value = 0;
  for (;; s++) {
    uint8_t c = *s | 32, digit;
    if (*s >= '0' && *s <= '9') digit = *s - '0';
    else if (c >= 'a' && c <= 'f') digit = c - 'a' + 10;
    else break;
    if (digit >= base) break;
    value = value * base + digit;
  }
  if (end != NULL) *end = s;
  return negative ? -value : value;
}
int argInt(uint8_t i) { return i < cmdArgCount ? (int)parseNumber(cmdArgs[i], 10, NULL) : 0; }
long argAny(uint8_t i) { return i < cmdArgCount ? parseNumber(cmdArgs[i], 0, NULL) : 0; }
// Small decimal parser ("2.5", "-0.185") - much smaller than atof().
float parseDecimal(const char* s) {
  bool negative = *s == '-';
  if (negative || *s == '+') s++;
  float value = 0, scale = 0;
  for (; *s; s++) {
    if (*s == '.' && scale == 0) scale = 1;
    else if (*s >= '0' && *s <= '9') { value = value * 10 + (*s - '0'); if (scale > 0) scale *= 10; }
    else break;
  }
  if (scale > 0) value /= scale;
  return negative ? -value : value;
}
float argFloat(uint8_t i) { return i < cmdArgCount ? parseDecimal(cmdArgs[i]) : 0; }
char argChar(uint8_t i) { return i < cmdArgCount ? cmdArgs[i][0] : 0; }

// Text after the first n words of the command line (one separator space removed).
const char* restAfter(uint8_t n) {
  const char* p = cmdLine;
  for (uint8_t k = 0; k < n; k++) {
    while (*p == ' ') p++;
    while (*p && *p != ' ') p++;
  }
  if (*p == ' ') p++;
  return p;
}

// True when the command line starts with the given flash text.
bool isCmd(const char* text) __attribute__((noinline));
bool isCmd(const char* text) {
  return strncmp_P(cmdLine, text, strlen_P(text)) == 0;
}

bool isOnText(const char* s) {
  return strcmp_P(s, PSTR("true")) == 0 || strcasecmp_P(s, PSTR("on")) == 0 ||
    strcmp_P(s, PSTR("1")) == 0;
}

int parseArduinoPin(const char* pinText) {
  if (pinText == NULL || pinText[0] == 0) return -1;
  if (pinText[0] == 'A' || pinText[0] == 'a') return A0 + (int)parseNumber(pinText + 1, 10, NULL);
  if (pinText[0] == 'D' || pinText[0] == 'd') return (int)parseNumber(pinText + 1, 10, NULL);
  return (int)parseNumber(pinText, 10, NULL);
}
int argPin(uint8_t i) { return i < cmdArgCount ? parseArduinoPin(cmdArgs[i]) : -1; }

// ---------- TM1637 ----------
uint8_t tmSegments[4] = {0, 0, 0, 0};
uint8_t tmDots = 0;
int tmLastNumber = 0;
int8_t tmLastLength = 4;
int8_t tmLastPosition = 0;
bool tmLastLeadingZeros = false;
bool tmHasLastNumber = false;

uint8_t tmSegmentForChar(char c) {
  if (c >= '0' && c <= '9') return display4->encodeDigit(c - '0');
  switch ((char)toupper((int)c)) {
    case 'A': return 0x77; case 'B': return 0x7C; case 'C': return 0x39;
    case 'D': return 0x5E; case 'E': return 0x79; case 'F': return 0x71;
    case 'G': return 0x3D; case 'H': return 0x76; case 'I': return 0x30;
    case 'J': return 0x1E; case 'L': return 0x38; case 'N': return 0x54;
    case 'O': return 0x3F; case 'P': return 0x73; case 'R': return 0x50;
    case 'S': return 0x6D; case 'T': return 0x78; case 'U': return 0x3E;
    case '-': return 0x40; case '_': return 0x08;
  }
  return 0;
}

// "SEG_A | SEG_B" style or a plain number such as 0x3F / 63.
uint8_t tmParseSegment(char* expression) {
  if (strstr_P(expression, PSTR("SEG_")) == NULL) return (uint8_t)parseNumber(expression, 0, NULL);
  uint8_t result = 0;
  for (char* t = strtok(expression, "| "); t != NULL; t = strtok(NULL, "| ")) {
    if (strncmp_P(t, PSTR("SEG_"), 4) != 0) continue;
    t += 4;
    if (strcmp_P(t, PSTR("DP")) == 0) result |= 0x80;
    else if (t[0] >= 'A' && t[0] <= 'G' && t[1] == 0) result |= 1 << (t[0] - 'A');
  }
  return result;
}

void tmShowNumber(int number, int length, int position, bool leadingZeros) {
  length = constrain(length, 1, 4);
  position = constrain(position, 0, 3);
  if (position + length > 4) length = 4 - position;
  display4->showNumberDecEx(number, tmDots, leadingZeros, length, position);
  tmLastNumber = number;
  tmLastLength = length;
  tmLastPosition = position;
  tmLastLeadingZeros = leadingZeros;
  tmHasLastNumber = true;
}

void tmSetOne(uint8_t segment, int position) {
  tmSegments[position] = segment;
  display4->setSegments(&segment, 1, position);
  tmHasLastNumber = false;
}

// ---------- RGB LEDs (one WS2812/NeoPixel per pin) ----------
#define RGBLED_MAX 4
struct RgbLedEntry {
  int8_t pin;
  uint8_t r, g, b;
  Adafruit_NeoPixel* strip;
};
RgbLedEntry rgbLeds[RGBLED_MAX];
uint8_t rgbLedCount = 0;

RgbLedEntry* rgbLedGet(int pin, bool createIfMissing) {
  for (uint8_t i = 0; i < rgbLedCount; i++) {
    if (rgbLeds[i].pin == pin) return &rgbLeds[i];
  }
  if (!createIfMissing || rgbLedCount >= RGBLED_MAX) return NULL;
  RgbLedEntry* item = &rgbLeds[rgbLedCount++];
  item->pin = pin;
  item->r = item->g = item->b = 0;
  item->strip = new Adafruit_NeoPixel(1, pin, NEO_GRB + NEO_KHZ800);
  item->strip->begin();
  item->strip->show();
  return item;
}

void rgbLedApply(RgbLedEntry* item) {
  item->strip->setPixelColor(0, item->r, item->g, item->b);
  item->strip->show();
}

void rgbLedSet(RgbLedEntry* item, int r, int g, int b) {
  item->r = constrain(r, 0, 255);
  item->g = constrain(g, 0, 255);
  item->b = constrain(b, 0, 255);
  rgbLedApply(item);
}

// ---------- Current and voltage sensors ----------
int8_t currentPin = -1;
float currentSensitivity = 0.185f;
float currentZeroPoint = 2.5f;
int8_t voltagePin = -1;
float voltageReference = 5.0f;

float readCurrentAmpsBle() {
  long sum = 0;
  for (uint8_t i = 0; i < 100; i++) {
    sum += analogRead(currentPin);
    delay(2);
  }
  float voltage = (sum / 100.0f) * (5.0f / 1023.0f);
  return (voltage - currentZeroPoint) / currentSensitivity;
}

float readVoltageBle() {
  long sum = 0;
  for (uint8_t i = 0; i < 8; i++) {
    sum += analogRead(voltagePin);
    delay(2);
  }
  return (sum / 8.0f) * (voltageReference / 1023.0f);
}

// ---------- Rotary encoder (loop polling works on all Nano pins) ----------
int8_t encClkPin = -1, encDtPin = -1, encSwPin = -1;
long encCount = 0;
int8_t encDirection = 0;
uint8_t encPreviousState = 0;
int8_t encAccumulator = 0;
unsigned long encLastStepUs = 0;
float encSpeed = 0;
bool encButtonListening = false;
bool encButtonPrevious = false;

void encoderPoll() {
  if (encClkPin < 0 || encDtPin < 0) return;
  uint8_t state = (digitalRead(encClkPin) << 1) | digitalRead(encDtPin);
  uint8_t index = (encPreviousState << 2) | state;
  static const int8_t transitions[16] PROGMEM = {
    0, -1, 1, 0, 1, 0, 0, -1, -1, 0, 0, 1, 0, 1, -1, 0
  };
  encAccumulator += (int8_t)pgm_read_byte(&transitions[index]);
  encPreviousState = state;
  if (encAccumulator >= 4 || encAccumulator <= -4) {
    int8_t direction = encAccumulator > 0 ? 1 : -1;
    unsigned long now = micros();
    if (encLastStepUs != 0 && now != encLastStepUs) {
      encSpeed = direction * (1000000.0f / (now - encLastStepUs));
    }
    encLastStepUs = now;
    encCount += direction;
    encDirection = direction;
    encAccumulator = 0;
  }
}

bool encoderButtonPressed() {
  return encSwPin >= 0 && digitalRead(encSwPin) == LOW;
}

bool encoderMoving() {
  return encLastStepUs != 0 && micros() - encLastStepUs <= 250000UL;
}

// ---------- PS2 joystick (up to 8) ----------
#define JOYSTICK_MAX 8
int8_t joystickXPin[JOYSTICK_MAX] = {-1,-1,-1,-1,-1,-1,-1,-1};
int8_t joystickYPin[JOYSTICK_MAX] = {-1,-1,-1,-1,-1,-1,-1,-1};
int8_t joystickSwPin[JOYSTICK_MAX] = {-1,-1,-1,-1,-1,-1,-1,-1};
int joystickCenterX[JOYSTICK_MAX] = {511,511,511,511,511,511,511,511};
int joystickCenterY[JOYSTICK_MAX] = {511,511,511,511,511,511,511,511};
int joystickDeadzone[JOYSTICK_MAX] = {40,40,40,40,40,40,40,40};
int joystickLowThreshold[JOYSTICK_MAX] = {200,200,200,200,200,200,200,200};
int joystickHighThreshold[JOYSTICK_MAX] = {800,800,800,800,800,800,800,800};
uint8_t joystickListening = 0;        // one bit per joystick
uint8_t joystickPreviousPressed = 0;  // one bit per joystick

bool joystickValid(int no) {
  return no >= 0 && no < JOYSTICK_MAX &&
    joystickXPin[no] >= 0 && joystickYPin[no] >= 0 && joystickSwPin[no] >= 0;
}

bool joystickButtonPressed(int no) {
  return joystickValid(no) && digitalRead(joystickSwPin[no]) == LOW;
}

int joystickDX(int no) { return analogRead(joystickXPin[no]) - joystickCenterX[no]; }
int joystickDY(int no) { return analogRead(joystickYPin[no]) - joystickCenterY[no]; }

const char* joystickDirection(int no) {
  int dx = joystickDX(no);
  int dy = joystickDY(no);
  int ax = abs(dx), ay = abs(dy);
  if (ax <= joystickDeadzone[no] && ay <= joystickDeadzone[no]) return PSTR("CENTER");
  if (ay >= ax && ay >= joystickLowThreshold[no]) return dy < 0 ? PSTR("UP") : PSTR("DOWN");
  if (ax > ay && ax >= joystickLowThreshold[no]) return dx > 0 ? PSTR("RIGHT") : PSTR("LEFT");
  return PSTR("CENTER");
}

float joystickAngle(int no) {
  int dx = joystickDX(no);
  int dy = joystickDY(no);
  if (abs(dx) <= joystickDeadzone[no] && abs(dy) <= joystickDeadzone[no]) return -1;
  float angle = atan2((float)dy, (float)dx) * 180.0f / PI;
  return angle < 0 ? angle + 360.0f : angle;
}

float joystickMagnitude(int no) {
  float dx = joystickDX(no);
  float dy = joystickDY(no);
  return sqrt(dx * dx + dy * dy);
}

// ---------- I2C LCD ----------
bool lcdReady = false;
void lcdInitBle(int address, int columns, int rows) {
  if (lcdI2c != NULL) delete lcdI2c;
  Wire.begin();
  lcdI2c = new LiquidCrystal_I2C(address, columns, rows);
  lcdI2c->init();
  lcdI2c->backlight();
  lcdI2c->clear();
  lcdReady = true;
}

// ---------- TCS34725 colour sensor ----------
uint16_t colourR = 0, colourG = 0, colourB = 0, colourClear = 0;
void colourUpdate() {
  if (colourSensor != NULL) {
    colourSensor->getRawData(&colourR, &colourG, &colourB, &colourClear);
  }
}

const char* colourName() {
  colourUpdate();
  if (colourClear < 50) return PSTR("BLACK");
  long r = (long)colourR * 255 / colourClear;
  long g = (long)colourG * 255 / colourClear;
  long b = (long)colourB * 255 / colourClear;
  if (r > 180 && g > 180 && b > 180) return PSTR("WHITE");
  if (r > 120 && g > 100 && b < 100 && r - b > 40 && g - b > 30) return PSTR("YELLOW");
  if (r >= g && r >= b) return PSTR("RED");
  if (g >= r && g >= b) return PSTR("GREEN");
  return PSTR("BLUE");
}

// ---------- 5x7 NeoPixel LED matrix ----------
const uint8_t matrixCharacters[38][5] PROGMEM = {
  {0x3E,0x51,0x49,0x45,0x3E},{0x00,0x42,0x7F,0x40,0x00},
  {0x62,0x51,0x49,0x49,0x46},{0x22,0x41,0x49,0x49,0x36},
  {0x18,0x14,0x12,0x7F,0x10},{0x2F,0x49,0x49,0x49,0x31},
  {0x3E,0x49,0x49,0x49,0x30},{0x01,0x71,0x09,0x05,0x03},
  {0x36,0x49,0x49,0x49,0x36},{0x06,0x49,0x49,0x49,0x3E},
  {0x7E,0x09,0x09,0x09,0x7E},{0x7F,0x49,0x49,0x49,0x36},
  {0x3E,0x41,0x41,0x41,0x22},{0x7F,0x41,0x41,0x22,0x1C},
  {0x7F,0x49,0x49,0x49,0x41},{0x7F,0x09,0x09,0x09,0x01},
  {0x3E,0x41,0x49,0x49,0x7A},{0x7F,0x08,0x08,0x08,0x7F},
  {0x00,0x41,0x7F,0x41,0x00},{0x20,0x40,0x41,0x3F,0x01},
  {0x7F,0x08,0x14,0x22,0x41},{0x7F,0x40,0x40,0x40,0x40},
  {0x7F,0x02,0x0C,0x02,0x7F},{0x7F,0x04,0x08,0x10,0x7F},
  {0x3E,0x41,0x41,0x41,0x3E},{0x7F,0x09,0x09,0x09,0x06},
  {0x3E,0x41,0x51,0x21,0x5E},{0x7F,0x09,0x19,0x29,0x46},
  {0x46,0x49,0x49,0x49,0x31},{0x01,0x01,0x7F,0x01,0x01},
  {0x3F,0x40,0x40,0x40,0x3F},{0x1F,0x20,0x40,0x20,0x1F},
  {0x7F,0x20,0x18,0x20,0x7F},{0x63,0x14,0x08,0x14,0x63},
  {0x07,0x08,0x70,0x08,0x07},{0x61,0x51,0x49,0x45,0x43},
  {0x1C,0x3E,0x7C,0x3E,0x1C},{0x20,0x4C,0x40,0x4C,0x20}
};

void matrixShowCharacter(char character, uint32_t colour) {
  if (ledMatrix == NULL) return;
  int characterIndex = -1;
  if (character >= '0' && character <= '9') characterIndex = character - '0';
  else if (character >= 'A' && character <= 'Z') characterIndex = 10 + character - 'A';
  else if (character == '*') characterIndex = 36;
  else if (character == ':') characterIndex = 37;
  if (characterIndex < 0) return;
  ledMatrix->clear();
  for (uint8_t x = 0; x < 5; x++) {
    uint8_t column = pgm_read_byte(&matrixCharacters[characterIndex][x]);
    for (uint8_t y = 0; y < 7; y++) {
      if (column & (1 << y)) ledMatrix->setPixelColor(y * 5 + x, colour);
    }
  }
  ledMatrix->show();
}

void ledMatrixInit(int pin, int count, int brightness) {
  if (ledMatrix != NULL) delete ledMatrix;
  ledMatrix = new Adafruit_NeoPixel(count, pin, NEO_GRB + NEO_KHZ800);
  ledMatrix->begin();
  ledMatrix->setBrightness(brightness);
  ledMatrix->show();
}

// ---------- Two-pin fan module ----------
int8_t fanPin1 = -1, fanPin2 = -1;
void fanSet(uint8_t a, uint8_t b) {
  digitalWrite(fanPin1, a);
  digitalWrite(fanPin2, b);
}`;

        // ================= SETUP =================
        Blockly.Arduino.setups_['ble_setup'] =
`Serial.begin(${baud});
BLESerial.begin(${baud});
Serial.println(F("Bluetooth Ready"));`;

        // ================= LOOP =================
        // 10 = newline, 13 = carriage return
        Blockly.Arduino.loops_['ble_loop'] =
`while (BLESerial.available()) {
  char c = BLESerial.read();
  if (c == 10 || c == 13) {
    if (inLen > 0) {
      inBuf[inLen] = 0;
      handleCommand(inBuf);
      inLen = 0;
    }
  } else {
    if (inLen < sizeof(inBuf) - 1) inBuf[inLen++] = c;
    lastReadTime = millis();
  }
}

if (inLen > 0 && millis() - lastReadTime > 10) {
  inBuf[inLen] = 0;
  handleCommand(inBuf);
  inLen = 0;
}
encoderPoll();`;

        // ================= COMMAND HANDLER =================
        // IS(x): the command line starts with x (same order and meaning as before).
        Blockly.Arduino.definitions_['ble_handler'] = `
#define IS(s) isCmd(PSTR(s))

void handleCommand(char* line) {
  while (*line == ' ' || *line == 9) line++;
  int n = strlen(line);
  while (n > 0 && (line[n - 1] == ' ' || line[n - 1] == 9 || line[n - 1] == 10 || line[n - 1] == 13)) line[--n] = 0;
  if (n == 0) return;

  Serial.print(F("CMD: "));
  Serial.println(line);

  char words[72];
  strncpy(words, line, sizeof(words) - 1);
  words[sizeof(words) - 1] = 0;
  cmdArgCount = 0;
  for (char* t = strtok(words, " "); t != NULL && cmdArgCount < 8; t = strtok(NULL, " ")) {
    cmdArgs[cmdArgCount++] = t;
  }
  cmdLine = line;

  // ---------- DIGITAL WRITE: "<pin> HIGH|LOW" ----------
  if (isdigit(line[0]) || ((line[0] == '-' || line[0] == '+') && isdigit(line[1]))) {
    const char* state;
    int pin = (int)parseNumber(line, 10, &state);
    while (*state == ' ') state++;
    if (*state) {
      bool high = strncmp_P(state, PSTR("HIGH"), 4) == 0 && (state[4] == 0 || state[4] == ' ');
      pinMode(pin, OUTPUT);
      digitalWrite(pin, high ? HIGH : LOW);
      sendOk();
      return;
    }
  }

  // ---------- PIN MODE ----------
  if (IS("pinMode")) {
    if (cmdArgCount >= 3) {
      const char* mode = cmdArgs[2];
      if (strcmp_P(mode, PSTR("OUTPUT")) == 0) pinMode(argInt(1), OUTPUT);
      else if (strcmp_P(mode, PSTR("INPUT_PULLUP")) == 0) pinMode(argInt(1), INPUT_PULLUP);
      else pinMode(argInt(1), INPUT);
      sendOk();
    }
    return;
  }

  // ---------- PWM ----------
  if (IS("PWM")) {
    if (cmdArgCount >= 3) { analogWrite(argInt(1), argInt(2)); sendOk(); }
    return;
  }

  // ---------- SERVO ----------
  if (IS("SERVO")) {
    if (cmdArgCount >= 3) {
      servoObj.attach(argInt(1));
      servoObj.write(argInt(2));
      sendOk();
    }
    return;
  }

  // ---------- DIGITAL / ANALOG READ ----------
  if (IS("digitalRead")) {
    if (cmdArgCount >= 2) sendL(digitalRead(argInt(1)));
    return;
  }

  if (IS("analogRead")) {
    if (cmdArgCount >= 2) sendL(analogRead(argInt(1)));
    return;
  }

  // ---------- DHT ----------
  if (IS("DHT_INIT")) {
    if (cmdArgCount >= 3) {
      if (dht1 != NULL) delete dht1;
      dht1 = new DHT(argInt(1), argInt(2));
      dht1->begin();
      sendOk();
    }
    return;
  }

  if (IS("DHT_TEMP") || IS("DHT_HUM")) {
    if (dht1 == NULL) sendP(PSTR("ERR:DHT_NOT_INIT"));
    else sendF(line[4] == 'T' ? dht1->readTemperature() : dht1->readHumidity());
    return;
  }

  // ---------- ULTRASONIC ----------
  if (IS("ULTRA")) {
    if (cmdArgCount >= 3) {
      int trig = argInt(1), echo = argInt(2);
      pinMode(trig, OUTPUT);
      pinMode(echo, INPUT);
      digitalWrite(trig, LOW);
      delayMicroseconds(2);
      digitalWrite(trig, HIGH);
      delayMicroseconds(10);
      digitalWrite(trig, LOW);
      long duration = pulseIn(echo, HIGH, 30000);
      if (duration == 0) sendP(PSTR("ERR:TIMEOUT"));
      else sendL(duration * 17 / 1000);
    }
    return;
  }

  // ---------- TM1637 ----------
  if (IS("TM1637_INIT")) {
    if (cmdArgCount >= 3) {
      if (display4 != NULL) delete display4;
      display4 = new TM1637Display(argInt(1), argInt(2));
      display4->setBrightness(7);
      display4->clear();
      memset(tmSegments, 0, sizeof(tmSegments));
      tmDots = 0;
      tmHasLastNumber = false;
      sendOk();
    }
    return;
  }

  if (IS("TM1637_NUMBER_DOTS")) {
    if (cmdArgCount >= 6 && display4 != NULL) {
      tmDots = (uint8_t)argAny(4);
      tmShowNumber(argInt(1), argInt(2), argInt(3), argInt(5) != 0);
      sendOk();
    } else sendP(E_DISP);
    return;
  }

  if (IS("TM1637_NUMBER_EX")) {
    if (cmdArgCount >= 5 && display4 != NULL) {
      tmShowNumber(argInt(1), argInt(2), argInt(3), argInt(4) != 0);
      sendOk();
    } else sendP(E_DISP);
    return;
  }

  if (IS("TM1637_NUMBER")) {
    if (cmdArgCount >= 2 && display4 != NULL) {
      tmShowNumber(argInt(1), 4, 0, false);
      sendOk();
    } else sendP(E_DISP);
    return;
  }

  if (IS("TM1637_STRING")) {
    if (cmdArgCount >= 2 && display4 != NULL) {
      const char* text = cmdArgs[1];
      display4->clear();
      int length = min(4, (int)strlen(text));
      for (int i = 0; i < length; i++) tmSetOne(tmSegmentForChar(text[i]), i);
      sendOk();
    } else sendP(E_DISP);
    return;
  }

  if (IS("TM1637_SEGMENTS")) {
    if (cmdArgCount >= 4 && display4 != NULL) {
      char expressions[48];
      strncpy(expressions, restAfter(3), sizeof(expressions) - 1);
      expressions[sizeof(expressions) - 1] = 0;
      uint8_t segments[4] = {0, 0, 0, 0};
      int count = 0;
      char* item = expressions;
      while (item != NULL && count < 4) {
        char* comma = strchr(item, ',');
        if (comma != NULL) *comma = 0;
        segments[count++] = tmParseSegment(item);
        item = comma != NULL ? comma + 1 : NULL;
      }
      int length = constrain(argInt(1), 1, min(4, count));
      int position = constrain(argInt(2), 0, 3);
      if (position + length > 4) length = 4 - position;
      display4->setSegments(segments, length, position);
      for (int i = 0; i < length; i++) tmSegments[position + i] = segments[i];
      tmHasLastNumber = false;
      sendOk();
    } else sendP(E_FMT);
    return;
  }

  if (IS("TM1637_BIT")) {
    int position = argInt(2);
    if (cmdArgCount >= 3 && display4 != NULL && position >= 0 && position < 4) {
      tmSetOne((uint8_t)argAny(1), position);
      sendOk();
    } else sendP(E_FMT);
    return;
  }

  if (IS("TM1637_DIGIT")) {
    if (cmdArgCount >= 3 && display4 != NULL) {
      tmSetOne(display4->encodeDigit(constrain(argInt(1), 0, 9)), constrain(argInt(2), 0, 3));
      sendOk();
    } else sendP(E_DISP);
    return;
  }

  if (IS("TM1637_POINT") || IS("TM1637_COLON")) {
    if (cmdArgCount >= 2 && display4 != NULL) {
      tmDots = isOnText(cmdArgs[1]) ? 0x40 : 0;
      if (tmHasLastNumber) {
        display4->showNumberDecEx(tmLastNumber, tmDots, tmLastLeadingZeros, tmLastLength, tmLastPosition);
      }
      sendOk();
    } else sendP(E_DISP);
    return;
  }

  if (IS("TM1637_SHOW")) {
    if (cmdArgCount >= 2) {
      if (display4 == NULL) { sendP(E_DISP); return; }
      tmShowNumber(argInt(1), 4, 0, false);
      sendOk();
    }
    return;
  }

  if (IS("TM1637_BRIGHTNESS")) {
    if (cmdArgCount >= 2) {
      if (display4 == NULL) { sendP(E_DISP); return; }
      display4->setBrightness(constrain(argInt(1), 0, 7));
      sendOk();
    }
    return;
  }

  if (IS("TM1637_CLEAR")) {
    if (display4 == NULL) { sendP(E_DISP); return; }
    display4->clear();
    memset(tmSegments, 0, sizeof(tmSegments));
    tmHasLastNumber = false;
    sendOk();
    return;
  }

  // ---------- NEOPIXEL / 5x7 LED MATRIX ----------
  if (IS("LED_INIT")) {
    if (cmdArgCount >= 4) {
      ledMatrixInit(argInt(1), argInt(2), argInt(3));
      sendOk();
    }
    return;
  }

  if (IS("LEDMATRIX_INIT")) {
    if (cmdArgCount >= 4) {
      ledMatrixInit(argInt(1), constrain(argInt(2), 1, 256), constrain(argInt(3), 0, 255));
      sendOk();
    } else sendP(E_FMT);
    return;
  }

  if (IS("LEDMATRIX_PIXEL")) {
    int x = argInt(1), y = argInt(2);
    if (cmdArgCount >= 6 && ledMatrix != NULL && x >= 0 && x < 5 && y >= 0 && y < 7) {
      ledMatrix->setPixelColor(y * 5 + x,
        constrain(argInt(3), 0, 255), constrain(argInt(4), 0, 255), constrain(argInt(5), 0, 255));
      ledMatrix->show();
      sendOk();
    } else sendP(E_FMT);
    return;
  }

  if (IS("LEDMATRIX_DIGIT") || IS("LED_SHOW_DIGIT")) {
    if (cmdArgCount >= 2 && ledMatrix != NULL) {
      matrixShowCharacter('0' + constrain(argInt(1), 0, 9), ledMatrix->Color(255, 255, 0));
      sendOk();
    } else sendP(E_LED);
    return;
  }

  if (IS("LEDMATRIX_CHAR") || IS("LED_SHOW_CHAR")) {
    if (cmdArgCount >= 2 && ledMatrix != NULL) {
      matrixShowCharacter(toupper(argChar(1)), ledMatrix->Color(0, 255, 0));
      sendOk();
    } else sendP(E_LED);
    return;
  }

  if (IS("LEDMATRIX_SYMBOL") || IS("LED_SHOW_SYMBOL")) {
    if (cmdArgCount >= 2 && ledMatrix != NULL) {
      char symbolCode = strcasecmp_P(cmdArgs[1], PSTR("HEART")) == 0 ? '*' : ':';
      matrixShowCharacter(symbolCode, ledMatrix->Color(255, 0, 0));
      sendOk();
    } else sendP(E_LED);
    return;
  }

  if (IS("LEDMATRIX_CUSTOM") || IS("LED_CUSTOM")) {
    if (ledMatrix == NULL) { sendP(E_LED); return; }
    if (cmdArgCount < 2) { sendP(E_FMT); return; }
    const char* pattern = restAfter(1);
    while (*pattern == ' ') pattern++;
    ledMatrix->clear();
    int count = min((int)ledMatrix->numPixels(), min(35, (int)strlen(pattern)));
    for (int i = 0; i < count; i++) {
      if (pattern[i] == '1') ledMatrix->setPixelColor(i, 0, 255, 0);
    }
    ledMatrix->show();
    sendOk();
    return;
  }

  if (IS("LEDMATRIX_CLEAR") || IS("LED_CLEAR")) {
    if (ledMatrix == NULL) { sendP(E_LED); return; }
    ledMatrix->clear();
    ledMatrix->show();
    sendOk();
    return;
  }

  if (IS("LED_SET")) {
    if (cmdArgCount >= 5) {
      if (ledMatrix == NULL) { sendP(E_LED); return; }
      ledMatrix->setPixelColor(argInt(1), argInt(2), argInt(3), argInt(4));
      ledMatrix->show();
      sendOk();
    }
    return;
  }

  // ---------- RGB LED ----------
  if (IS("RGBLED_INIT")) {
    int rgbPin = cmdArgCount >= 3 ? argInt(2) : argInt(1);
    if (cmdArgCount >= 2 && rgbLedGet(rgbPin, true) != NULL) sendOk();
    else sendP(PSTR("ERR:INIT_FAILED"));
    return;
  }

  if (IS("RGBLED_SET_CHANNEL") || IS("RGBLED_CHANGE_CHANNEL")) {
    if (cmdArgCount >= 4) {
      RgbLedEntry* item = rgbLedGet(argInt(1), true);
      if (item == NULL) { sendP(E_RGB); return; }
      bool change = line[7] == 'C';
      int value = argInt(3);
      char channel = argChar(2);
      uint8_t* target = channel == 'R' ? &item->r : channel == 'G' ? &item->g : channel == 'B' ? &item->b : NULL;
      if (target == NULL) { sendP(E_CHAN); return; }
      *target = constrain(change ? (int)*target + value : value, 0, 255);
      rgbLedApply(item);
      sendOk();
    } else sendP(E_FMT);
    return;
  }

  if (IS("RGBLED_GET_CHANNEL")) {
    if (cmdArgCount >= 3) {
      RgbLedEntry* item = rgbLedGet(argInt(1), false);
      if (item == NULL) { sendP(E_RGB); return; }
      char channel = argChar(2);
      if (channel == 'R') sendL(item->r);
      else if (channel == 'G') sendL(item->g);
      else if (channel == 'B') sendL(item->b);
      else sendP(E_CHAN);
    } else sendP(E_FMT);
    return;
  }

  if (IS("RGBLED_SET_FOR")) {
    if (cmdArgCount >= 6) {
      RgbLedEntry* item = rgbLedGet(argInt(1), true);
      if (item == NULL) { sendP(E_RGB); return; }
      rgbLedSet(item, argInt(2), argInt(3), argInt(4));
      delay((unsigned long)(argFloat(5) * 1000.0f));
      rgbLedSet(item, 0, 0, 0);
      sendOk();
    } else sendP(E_FMT);
    return;
  }

  if (IS("RGBLED_HEX")) {
    if (cmdArgCount >= 3) {
      const char* start = cmdArgs[2][0] == '#' ? cmdArgs[2] + 1 : cmdArgs[2];
      long colour = parseNumber(start, 16, NULL);
      RgbLedEntry* item = rgbLedGet(argInt(1), true);
      if (item == NULL) { sendP(E_RGB); return; }
      rgbLedSet(item, (colour >> 16) & 0xFF, (colour >> 8) & 0xFF, colour & 0xFF);
      sendOk();
    } else sendP(E_FMT);
    return;
  }

  if (IS("RGBLED_SET")) {
    if (cmdArgCount >= 5) {
      RgbLedEntry* item = rgbLedGet(argInt(1), true);
      if (item == NULL) { sendP(E_RGB); return; }
      rgbLedSet(item, argInt(2), argInt(3), argInt(4));
      sendOk();
    } else sendP(E_FMT);
    return;
  }

  if (IS("RGBLED_OFF")) {
    if (cmdArgCount >= 2) {
      RgbLedEntry* item = rgbLedGet(argInt(1), false);
      if (item == NULL) { sendP(E_RGB); return; }
      rgbLedSet(item, 0, 0, 0);
      sendOk();
    } else sendP(E_FMT);
    return;
  }

  // ---------- CURRENT SENSOR (ACS712) ----------
  if (IS("CURRENT_INIT")) {
    if (cmdArgCount >= 3) {
      currentPin = argPin(1);
      float sensitivity = argFloat(2);
      currentSensitivity = sensitivity > 1.0f ? sensitivity / 1000.0f : sensitivity;
      if (currentSensitivity <= 0) currentSensitivity = 0.185f;
      pinMode(currentPin, INPUT);
      sendOk();
    } else sendP(E_FMT);
    return;
  }

  if (IS("CURRENT_READ_MILLIAMPS") || IS("CURRENT_READ_AMPS") || IS("CURRENT_READ_RAW")) {
    if (currentPin < 0) sendP(E_CUR);
    else if (line[13] == 'R') sendL(analogRead(currentPin));
    else sendF(readCurrentAmpsBle() * (line[13] == 'M' ? 1000.0f : 1.0f));
    return;
  }

  if (IS("CURRENT_READ")) {
    if (cmdArgCount >= 2) sendL(analogRead(argPin(1)));
    else sendP(E_FMT);
    return;
  }

  // ---------- VOLTAGE SENSOR ----------
  if (IS("VOLTAGE_INIT")) {
    if (cmdArgCount >= 3) {
      voltagePin = argPin(1);
      voltageReference = argFloat(2);
      if (voltageReference <= 0) voltageReference = 5.0f;
      pinMode(voltagePin, INPUT);
      sendOk();
    } else sendP(E_FMT);
    return;
  }

  if (IS("VOLTAGE_READ_V") || IS("VOLTAGE_READ_RAW")) {
    if (voltagePin < 0) sendP(E_VOLT);
    else if (line[13] == 'V') sendF(readVoltageBle());
    else sendL(analogRead(voltagePin));
    return;
  }

  if (IS("VOLTAGE_READ")) {
    if (cmdArgCount >= 2) sendL(analogRead(argPin(1)));
    else sendP(E_FMT);
    return;
  }

  // ---------- ROTARY ENCODER ----------
  if (IS("ENCODER_INIT")) {
    if (cmdArgCount >= 4) {
      encClkPin = argPin(1);
      encDtPin = argPin(2);
      encSwPin = argPin(3);
      pinMode(encClkPin, INPUT_PULLUP);
      pinMode(encDtPin, INPUT_PULLUP);
      pinMode(encSwPin, INPUT_PULLUP);
      encCount = 0;
      encDirection = 0;
      encAccumulator = 0;
      encLastStepUs = 0;
      encSpeed = 0;
      encPreviousState = (digitalRead(encClkPin) << 1) | digitalRead(encDtPin);
      sendOk();
    } else sendP(E_FMT);
    return;
  }

  if (IS("ENCODER_GET_COUNT")) {
    if (encClkPin < 0) sendP(E_ENC);
    else { encoderPoll(); sendL(encCount); }
    return;
  }

  if (IS("ENCODER_RESET")) {
    encCount = 0;
    encDirection = 0;
    encSpeed = 0;
    sendOk();
    return;
  }

  if (IS("ENCODER_GET_DIRECTION")) {
    if (encClkPin < 0) sendP(E_ENC);
    else if (!encoderMoving()) sendP(PSTR("stopped"));
    else sendP(encDirection > 0 ? PSTR("clockwise") : PSTR("anticlockwise"));
    return;
  }

  if (IS("ENCODER_GET_SPEED")) {
    if (encClkPin < 0) sendP(E_ENC);
    else if (!encoderMoving()) sendP(PSTR("0"));
    else sendF(encSpeed);
    return;
  }

  if (IS("ENCODER_BUTTON_CONNECT") || IS("ENCODER_BUTTON_LISTEN")) {
    if (encSwPin < 0) sendP(E_ENC);
    else {
      encButtonListening = true;
      encButtonPrevious = encoderButtonPressed();
      sendOk();
    }
    return;
  }

  if (IS("ENCODER_BUTTON_STATE")) {
    if (encSwPin < 0) sendP(E_ENC);
    else sendL(digitalRead(encSwPin));
    return;
  }

  if (IS("ENCODER_BUTTON_PRESSED")) {
    if (encSwPin < 0) sendP(E_ENC);
    else sendBool(encoderButtonPressed());
    return;
  }

  if (IS("ENCODER_BUTTON_EVENT")) {
    if (!encButtonListening) sendP(E_LISTEN);
    else {
      bool pressed = encoderButtonPressed();
      sendBool(pressed && !encButtonPrevious);
      encButtonPrevious = pressed;
    }
    return;
  }

  // ---------- PS2 JOYSTICK ----------
  if (IS("JOYSTICK_INIT")) {
    int no = argInt(1);
    if (cmdArgCount >= 5 && no >= 0 && no < JOYSTICK_MAX) {
      int xPin = argPin(2), yPin = argPin(3), swPin = argPin(4);
      joystickXPin[no] = xPin;
      joystickYPin[no] = yPin;
      joystickSwPin[no] = swPin;
      pinMode(xPin, INPUT);
      pinMode(yPin, INPUT);
      pinMode(swPin, INPUT_PULLUP);
      delay(30);
      long sumX = 0, sumY = 0;
      for (uint8_t i = 0; i < 8; i++) {
        sumX += analogRead(xPin);
        sumY += analogRead(yPin);
        delay(5);
      }
      joystickCenterX[no] = sumX / 8;
      joystickCenterY[no] = sumY / 8;
      sendOk();
    } else sendP(E_FMT);
    return;
  }

  if (IS("JOYSTICK_")) {
    int no = argInt(1);
    uint8_t bit = 1 << (no & 7);
    bool ok = cmdArgCount >= 2 && joystickValid(no);

    if (IS("JOYSTICK_BUTTON_EVENT")) {
      if (ok && (joystickListening & bit)) {
        bool pressed = joystickButtonPressed(no);
        sendBool(pressed && !(joystickPreviousPressed & bit));
        if (pressed) joystickPreviousPressed |= bit; else joystickPreviousPressed &= ~bit;
      } else sendP(E_LISTEN);
      return;
    }

    if (!ok) { sendP(E_JOY); return; }

    if (IS("JOYSTICK_AXIS")) {
      if (cmdArgCount < 4) { sendP(E_JOY); return; }
      int result = analogRead(argChar(2) == 'Y' ? joystickYPin[no] : joystickXPin[no]);
      if (argInt(3)) result = map(constrain(result, 0, 1023), 0, 1023, 0, 100);
      sendL(result);
    } else if (IS("JOYSTICK_DIRECTION_IS")) {
      if (cmdArgCount < 3) { sendP(E_JOY); return; }
      sendBool(strcasecmp_P(cmdArgs[2], joystickDirection(no)) == 0);
    } else if (IS("JOYSTICK_DIRECTION")) {
      sendP(joystickDirection(no));
    } else if (IS("JOYSTICK_ANGLE")) {
      sendF(joystickAngle(no));
    } else if (IS("JOYSTICK_MAGNITUDE")) {
      sendF(joystickMagnitude(no));
    } else if (IS("JOYSTICK_BUTTON_STATE")) {
      sendL(digitalRead(joystickSwPin[no]));
    } else if (IS("JOYSTICK_BUTTON_PRESSED")) {
      sendBool(joystickButtonPressed(no));
    } else if (IS("JOYSTICK_DEADZONE")) {
      if (cmdArgCount < 3) { sendP(E_JOY); return; }
      joystickDeadzone[no] = max(0, argInt(2));
      sendOk();
    } else if (IS("JOYSTICK_THRESHOLDS")) {
      if (cmdArgCount < 4) { sendP(E_JOY); return; }
      int low = argInt(2);
      joystickLowThreshold[no] = max(0, low);
      joystickHighThreshold[no] = max(low, argInt(3));
      sendOk();
    } else if (IS("JOYSTICK_BUTTON_LISTEN")) {
      joystickListening |= bit;
      if (joystickButtonPressed(no)) joystickPreviousPressed |= bit; else joystickPreviousPressed &= ~bit;
      sendOk();
    } else sendP(PSTR("ERR:UNKNOWN_CMD"));
    return;
  }

  // ---------- 1602/2004 I2C LCD ----------
  if (IS("LCD_INIT_EX")) {
    if (cmdArgCount >= 6 && argInt(2) > 0 && argInt(3) > 0) {
      lcdInitBle((int)argAny(1), argInt(2), argInt(3));
      sendOk();
    } else sendP(E_FMT);
    return;
  }

  if (IS("LCD_INIT_I2C")) {
    if (cmdArgCount >= 4) {
      bool big = argInt(3) == 2004;
      lcdInitBle((int)argAny(2), big ? 20 : 16, big ? 4 : 2);
      sendOk();
    } else sendP(E_FMT);
    return;
  }

  if (IS("LCD_")) {
    if (!lcdReady) { sendP(E_LCD); return; }
    if (IS("LCD_CURSOR")) {
      if (cmdArgCount < 4) { sendP(E_LCD); return; }
      lcdI2c->setCursor(argInt(2), argInt(3));
    } else if (IS("LCD_PRINT_NUMBER")) {
      if (cmdArgCount < 3) { sendP(E_LCD); return; }
      lcdI2c->print(argFloat(2));
    } else if (IS("LCD_PRINT_CHAR")) {
      if (cmdArgCount < 3) { sendP(E_LCD); return; }
      lcdI2c->write((uint8_t)argInt(2));
    } else if (IS("LCD_PRINT")) {
      lcdI2c->print(cmdArgCount >= 3 ? restAfter(2) : (cmdArgCount == 2 ? cmdArgs[1] : ""));
    } else if (IS("LCD_CLEAR")) {
      lcdI2c->clear();
    } else if (IS("LCD_BACKLIGHT")) {
      if (cmdArgCount < 3) { sendP(E_LCD); return; }
      if (argInt(2)) lcdI2c->backlight(); else lcdI2c->noBacklight();
    } else if (IS("LCD_ACTION")) {
      if (cmdArgCount < 3) { sendP(E_LCD); return; }
      const char* action = cmdArgs[2];
      if (strcmp_P(action, PSTR("home")) == 0) lcdI2c->home();
      else if (strcmp_P(action, PSTR("display")) == 0) lcdI2c->display();
      else if (strcmp_P(action, PSTR("noDisplay")) == 0) lcdI2c->noDisplay();
      else if (strcmp_P(action, PSTR("cursor")) == 0) lcdI2c->cursor();
      else if (strcmp_P(action, PSTR("noCursor")) == 0) lcdI2c->noCursor();
      else if (strcmp_P(action, PSTR("blink")) == 0) lcdI2c->blink();
      else if (strcmp_P(action, PSTR("noBlink")) == 0) lcdI2c->noBlink();
      else if (strcmp_P(action, PSTR("scrollLeft")) == 0) lcdI2c->scrollDisplayLeft();
      else if (strcmp_P(action, PSTR("scrollRight")) == 0) lcdI2c->scrollDisplayRight();
      else { sendP(PSTR("ERR:INVALID_ACTION")); return; }
    } else { sendP(PSTR("ERR:UNKNOWN_CMD")); return; }
    sendOk();
    return;
  }

  // ---------- TCS34725 COLOUR SENSOR ----------
  if (IS("TCS34725_INIT")) {
    if (colourSensor == NULL) {
      Wire.begin();
      colourSensor = new Adafruit_TCS34725(TCS34725_INTEGRATIONTIME_50MS, TCS34725_GAIN_4X);
    }
    if (colourSensor->begin()) {
      colourSensor->setInterrupt(false);
      sendOk();
    } else sendP(PSTR("ERR:INIT_FAILED"));
    return;
  }

  if (IS("TCS34725_")) {
    if (colourSensor == NULL) { sendP(E_COL); return; }
    if (!IS("TCS34725_LED") && !IS("TCS34725_GET_NAME") && !IS("TCS34725_IS_COLOR")) colourUpdate();
    if (IS("TCS34725_READ")) {
      sendOk();
    } else if (IS("TCS34725_LED")) {
      if (cmdArgCount < 2) { sendP(E_COL); return; }
      colourSensor->setInterrupt(!isOnText(cmdArgs[1]));
      sendOk();
    } else if (IS("TCS34725_COLOR_TEMP")) {
      sendL(colourSensor->calculateColorTemperature_dn40(colourR, colourG, colourB, colourClear));
    } else if (IS("TCS34725_LUX")) {
      sendL(colourSensor->calculateLux(colourR, colourG, colourB));
    } else if (IS("TCS34725_GET_NAME")) {
      sendP(colourName());
    } else if (IS("TCS34725_GET_COLOR")) {
      if (cmdArgCount < 2) { sendP(E_COL); return; }
      char channel = argChar(1);
      sendL(channel == 'R' ? colourR : channel == 'G' ? colourG : channel == 'B' ? colourB : colourClear);
    } else if (IS("TCS34725_IS_COLOR")) {
      if (cmdArgCount < 2) { sendP(E_COL); return; }
      sendBool(strcasecmp_P(cmdArgs[1], colourName()) == 0);
    } else sendP(PSTR("ERR:UNKNOWN_CMD"));
    return;
  }

  // ---------- FAN MODULE ----------
  if (IS("FAN_INIT")) {
    if (cmdArgCount >= 3) {
      fanPin1 = argInt(1);
      fanPin2 = argInt(2);
      pinMode(fanPin1, OUTPUT);
      pinMode(fanPin2, OUTPUT);
      fanSet(LOW, LOW);
      sendOk();
    } else sendP(E_FMT);
    return;
  }

  if (IS("FAN_ROTATE") || IS("FAN_DIRECTION")) {
    if (cmdArgCount >= 2 && fanPin1 >= 0) {
      const char* direction = cmdArgs[1];
      if (strcasecmp_P(direction, PSTR("clockwise")) == 0 || strcmp_P(direction, PSTR("CW")) == 0) fanSet(HIGH, LOW);
      else if (strcasecmp_P(direction, PSTR("anticlockwise")) == 0 || strcmp_P(direction, PSTR("CCW")) == 0) fanSet(LOW, HIGH);
      else fanSet(LOW, LOW);
      sendOk();
    } else sendP(PSTR("ERR:FAN_NOT_INIT"));
    return;
  }

  sendP(PSTR("ERR:UNKNOWN_CMD"));
}
`;

        return '';
    };

    return Blockly;
}

exports = addGenerator;

function addGenerator(Blockly) {

    // BLE (app) + LEDC PWM motors (AI RC SOCCER sketch patterns)
    // ESP32 1.0.6 has no analogWrite — use ledcSetup/ledcWrite

    function ensureRcCarBase (Blockly) {
        Blockly.Arduino.includes_['ble'] = `#include <BLEDevice.h>
#include <BLEServer.h>
#include <BLEUtils.h>
#include <BLE2902.h>`;
        Blockly.Arduino.includes_['servo'] = `#include <ESP32Servo.h>`;
        delete Blockly.Arduino.includes_['bt'];

        Blockly.Arduino.definitions_['vars'] = `
#define RCCAR_BLE_SERVICE_UUID           "6E400001-B5A3-F393-E0A9-E50E24DCCA9E"
#define RCCAR_BLE_CHARACTERISTIC_UUID_RX "6E400002-B5A3-F393-E0A9-E50E24DCCA9E"
#define RCCAR_BLE_CHARACTERISTIC_UUID_TX "6E400003-B5A3-F393-E0A9-E50E24DCCA9E"

BLEServer* rccarBleServer = nullptr;
BLECharacteristic* rccarBleTx = nullptr;
bool rccarBleConnected = false;

char command;
int motorSpeed = 210;
char lastMotionCmd = 'n';
char lastDriveCmd = 'u';  // last move before stop (for resume)
String rxBuffer;

// M1=BL M2=BR M3=FR M4=FL  (same as AI RC SOCCER sketch)
int motorPinA[4] = {23, 27, 12, 13};
int motorPinB[4] = {15, 19, 18, 2};
bool motorEnabled[4] = {true, true, true, true};

Servo servo_5;
Servo servo_14;
Servo servo_32;
Servo servo_33;

int servoPin = 14;
int servoAngle = 50;

struct RcCarCmdMap {
  String cmd;
  char motion;
};
#define RCCAR_CMD_MAP_MAX 16
RcCarCmdMap rccarCmdMaps[RCCAR_CMD_MAP_MAX];
int rccarCmdMapCount = 0;

// User-defined servo commands (Servo Action block)
struct RcCarServoMap {
  String cmd;
  int pin;
  int angle;
};
#define RCCAR_SERVO_MAP_MAX 16
RcCarServoMap rccarServoMaps[RCCAR_SERVO_MAP_MAX];
int rccarServoMapCount = 0;

void rccarRegisterCommand(const char* cmd, char motion);
bool rccarLookupCommand(const String& low, char& outMotion);
void rccarRegisterServoCommand(String cmd, int pin, int angle);
bool rccarLookupServoCommand(const String& low, int& outPin, int& outAngle);
void handleAppCommand(String incoming);
void handleCommand(char cmd);
void startRcCarBle(const char* name);

const char* rccarBleName = "MyCar";
`;

        delete Blockly.Arduino.setups_['servo_setup'];

        Blockly.Arduino.definitions_['channels'] = `
// Motor i uses LEDC channels i*2 and i*2+1
#define RCCAR_MOTOR_PWM_FREQ 500   // same as Botzie (tested on car)
#define RCCAR_MOTOR_PWM_BITS 8
`;

        Blockly.Arduino.definitions_['robot_functions'] = `
void setServoByPin(int pin, int angle){
  Servo* s = nullptr;
  switch(pin){
    case 5: s = &servo_5; break;
    case 14: s = &servo_14; break;
    case 32: s = &servo_32; break;
    case 33: s = &servo_33; break;
    default: return;
  }
  // No delay() here — BLE callback must stay fast
  if (!s->attached()) s->attach(pin);
  s->write(constrain(angle, 0, 180));
  Serial.print(F("SERVO pin "));
  Serial.print(pin);
  Serial.print(F(" -> "));
  Serial.print(angle);
  Serial.print(F(" deg, attached="));
  Serial.println(s->attached() ? F("yes") : F("no"));
}

void setServoPosition(int position) {
  servoPin = 14;
  servoAngle = position;
  setServoByPin(14, position);
}

// ===== Motor driver: same method as Botzie (works on this car) =====
// Boot-strap pins (0, 2, 12, 15) are NOT attached to LEDC — plain digitalWrite.
static bool rccarIsBootStrapPin(int pin) {
  return pin == 0 || pin == 2 || pin == 12 || pin == 15;
}

static void rccarPinWrite(int pin, int ch, int val) {
  val = constrain(val, 0, 255);
  if (rccarIsBootStrapPin(pin)) {
    digitalWrite(pin, val > 0 ? HIGH : LOW);
    return;
  }
#if defined(ESP_ARDUINO_VERSION_MAJOR) && (ESP_ARDUINO_VERSION_MAJOR >= 3)
  ledcWrite(pin, val);
#else
  ledcWrite(ch, val);   // LEDC 8-15 so ESP32Servo can use 0-7
#endif
}

static void rccarPinAttach(int pin, int ch) {
  pinMode(pin, OUTPUT);
  digitalWrite(pin, LOW);
  if (rccarIsBootStrapPin(pin)) return;
#if defined(ESP_ARDUINO_VERSION_MAJOR) && (ESP_ARDUINO_VERSION_MAJOR >= 3)
  ledcAttach(pin, RCCAR_MOTOR_PWM_FREQ, RCCAR_MOTOR_PWM_BITS);
  ledcWrite(pin, 0);
#else
  ledcSetup(ch, RCCAR_MOTOR_PWM_FREQ, RCCAR_MOTOR_PWM_BITS);
  ledcAttachPin(pin, ch);
  ledcWrite(ch, 0);
#endif
}

// Called AFTER Motor Setup blocks set motorPinA/motorPinB
void rccarAttachMotors() {
  for (int i = 0; i < 4; i++) {
    if (!motorEnabled[i]) continue;
    rccarPinAttach(motorPinA[i], 8 + i * 2);
    rccarPinAttach(motorPinB[i], 8 + i * 2 + 1);
  }
}

// a -> motorPinA (forward pin), b -> motorPinB (backward pin)
// Same order as Botzie DriveSide: backward pin first, then forward pin.
void motorWrite(int i, int a, int b) {
  if (!motorEnabled[i]) return;
  rccarPinWrite(motorPinB[i], 8 + i * 2 + 1, b);
  rccarPinWrite(motorPinA[i], 8 + i * 2, a);
  // DEBUG: which pin got which value
  Serial.printf("M%d  pin%d=%d  pin%d=%d\\n", i + 1, motorPinA[i], a, motorPinB[i], b);
}

// Keep the motor write order consistent across every motion: M4, M3, M1, M2.
// motorWrite(i, pinA, pinB): pinA = forward pin (M4:13, M3:12, M1:23, M2:27)
// Front = M4/M3. Left side = M4, M1. Right side = M3, M2.
void moveForward() {
  motorWrite(3, motorSpeed, 0);           // M4 pin 13
  motorWrite(2, motorSpeed, 0);           // M3 pin 12
  motorWrite(0, motorSpeed, 0);           // M1 pin 23
  motorWrite(1, motorSpeed, 0);           // M2 pin 27
}

void moveBackward() {
  motorWrite(3, 0, motorSpeed);           // M4 pin 2
  motorWrite(2, 0, motorSpeed);           // M3 pin 18
  motorWrite(0, 0, motorSpeed);           // M1 pin 15
  motorWrite(1, 0, motorSpeed);           // M2 pin 19
}

// Left: left side back, right side forward
void moveLeft() {
  motorWrite(3, 0, motorSpeed);           // M4 back
  motorWrite(2, motorSpeed, 0);           // M3 forward
  motorWrite(0, 0, motorSpeed);           // M1 back
  motorWrite(1, motorSpeed, 0);           // M2 forward
}

// Right: left side forward, right side back
void moveRight() {
  motorWrite(3, motorSpeed, 0);           // M4 forward
  motorWrite(2, 0, motorSpeed);           // M3 back
  motorWrite(0, motorSpeed, 0);           // M1 forward
  motorWrite(1, 0, motorSpeed);           // M2 back
}

void rotateClockwise() {
  moveRight();
}

void rotateAnticlockwise() {
  moveLeft();
}

void stopMotors() {
  motorWrite(3, 0, 0);                   // M4
  motorWrite(2, 0, 0);                   // M3
  motorWrite(0, 0, 0);                   // M1
  motorWrite(1, 0, 0);                   // M2
}

void applyMotionChar(char cmd) {
  switch (cmd) {
    case 'u': moveForward(); break;
    case 'd': moveBackward(); break;
    case 'l': moveLeft(); break;
    case 'r': moveRight(); break;
    case 'C': case 'c': rotateClockwise(); break;
    case 'G': case 'g': rotateAnticlockwise(); break;
    default: stopMotors(); break;
  }
}

void rccarRegisterCommand(const char* cmd, char motion) {
  if (rccarCmdMapCount >= RCCAR_CMD_MAP_MAX) return;
  String key = String(cmd);
  key.trim();
  key.toLowerCase();
  if (key.length() == 0) return;
  rccarCmdMaps[rccarCmdMapCount].cmd = key;
  rccarCmdMaps[rccarCmdMapCount].motion = motion;
  rccarCmdMapCount++;
}

bool rccarLookupCommand(const String& low, char& outMotion) {
  for (int i = 0; i < rccarCmdMapCount; i++) {
    if (low == rccarCmdMaps[i].cmd) {
      outMotion = rccarCmdMaps[i].motion;
      return true;
    }
  }
  return false;
}

void rccarRegisterServoCommand(String cmd, int pin, int angle) {
  if (rccarServoMapCount >= RCCAR_SERVO_MAP_MAX) return;
  cmd.trim();
  cmd.toLowerCase();
  if (cmd.length() == 0) return;
  rccarServoMaps[rccarServoMapCount].cmd = cmd;
  rccarServoMaps[rccarServoMapCount].pin = pin;
  rccarServoMaps[rccarServoMapCount].angle = constrain(angle, 0, 180);
  rccarServoMapCount++;
}

bool rccarLookupServoCommand(const String& low, int& outPin, int& outAngle) {
  for (int i = 0; i < rccarServoMapCount; i++) {
    if (low == rccarServoMaps[i].cmd) {
      outPin = rccarServoMaps[i].pin;
      outAngle = rccarServoMaps[i].angle;
      return true;
    }
  }
  return false;
}

void handleAppCommand(String incoming) {
  incoming.trim();
  if (incoming.length() == 0) return;

  String low = incoming;
  low.toLowerCase();
  Serial.print(F("CMD: "));
  Serial.println(incoming);

  // User Servo Action commands first (override built-in f/b/6-9)
  int userServoPin = 0;
  int userServoAngle = 0;
  if (rccarLookupServoCommand(low, userServoPin, userServoAngle)) {
    servoPin = userServoPin;
    servoAngle = userServoAngle;
    setServoByPin(userServoPin, userServoAngle);
    return;
  }

  if (low.startsWith("speed:")) {
    int v = low.substring(6).toInt();
    if (v >= 1 && v <= 5) motorSpeed = v * 50;
    else if (v > 5) motorSpeed = constrain(v, 0, 255);
    return;
  }
  if (low == "+" || low == "speed+") {
    motorSpeed = constrain(motorSpeed + 20, 0, 255);
    return;
  }
  if (low == "-" || low == "speed-") {
    motorSpeed = constrain(motorSpeed - 20, 0, 255);
    return;
  }
  if (low.length() == 1 && low[0] >= '1' && low[0] <= '5') {
    motorSpeed = (low[0] - '0') * 50;
    return;
  }

  char motion = 0;
  if (rccarLookupCommand(low, motion)) {
    // custom RC Car Action map
  } else if (low == "forward" || low == "u") motion = 'u';
  else if (low == "backward" || low == "reverse" || low == "d") motion = 'd';
  else if (low == "left" || low == "l") motion = 'l';
  else if (low == "right" || low == "r") motion = 'r';
  else if (low == "rotatecw" || low == "clockwise" || low == "c" || low == "rcw" ||
           low == "rotate clockwise" || low == "turn right") motion = 'C';
  else if (low == "rotateacw" || low == "anticlockwise" || low == "g" || low == "racw" ||
           low == "rotate anticlockwise" || low == "turn left") motion = 'G';
  else if (low == "stop" || low == "idle" || low == "n" || low == "halt" || low == "brake") motion = 'n';
  else if (low == "resume" || low == "start" || low == "go") {
    // Resume = last real move (NOT stop). Never lose direction on 'n'.
    motion = lastDriveCmd;
  } else if (low == "f" || low == "kick") {
    setServoPosition(60);
    return;
  } else if (low == "b" || low == "release") {
    setServoPosition(0);
    return;
  } else if (low.length() == 1 && low[0] >= '6' && low[0] <= '9') {
    setServoPosition((low[0] - '0') * 15);
    return;
  } else {
    return;
  }

  // RC Car Action "Resume" block maps to 'S'
  if (motion == 'S') {
    motion = lastDriveCmd;
  }

  lastMotionCmd = motion;
  if (motion == 'n') {
    stopMotors();
    // keep lastDriveCmd — so resume still knows previous move
  } else {
    lastDriveCmd = motion;
    applyMotionChar(motion);
  }
}

void handleCommand(char cmd) {
  handleAppCommand(String(cmd));
}

class RcCarBleServerCallbacks : public BLEServerCallbacks {
  void onConnect(BLEServer* pServer) {
    rccarBleConnected = true;
  }
  void onDisconnect(BLEServer* pServer) {
    // Do NOT call stopMotors() here — PWM/ledcWrite from BLE
    // disconnect callback can crash ESP32 (watchdog / queue assert).
    rccarBleConnected = false;
    pServer->getAdvertising()->start();
  }
};

class RcCarBleRxCallbacks : public BLECharacteristicCallbacks {
  void onWrite(BLECharacteristic* pCharacteristic) {
#if defined(ESP_ARDUINO_VERSION_MAJOR) && (ESP_ARDUINO_VERSION_MAJOR >= 3)
    String rxStr = pCharacteristic->getValue();
    std::string value(rxStr.c_str(), rxStr.length());
#else
    std::string value = pCharacteristic->getValue();
#endif
    if (value.empty()) return;

    // IMPORTANT: do NOT treat first char of a word as a command.
    // "forward" starts with 'f' (servo) and "backward" with 'b' —
    // early single-char handling broke forward/backward.
    for (size_t i = 0; i < value.size(); ++i) {
      char ch = value[i];
      if (ch == '\\n' || ch == '\\r') {
        if (rxBuffer.length() > 0) {
          handleAppCommand(rxBuffer);
          rxBuffer = "";
        }
      } else {
        rxBuffer += ch;
      }
    }

    if (rxBuffer.length() > 0) {
      String peek = rxBuffer;
      peek.toLowerCase();
      char mappedMotion = 0;
      int mappedServoPin = 0;
      int mappedServoAngle = 0;
      bool isMapped = rccarLookupCommand(peek, mappedMotion) ||
                      rccarLookupServoCommand(peek, mappedServoPin, mappedServoAngle);
      // Complete word, custom map, OR single-char (u/d/l/r/n/C/G/f/b/1-9/+/-)
      if (peek == "forward" || peek == "backward" || peek == "left" || peek == "right" ||
          peek == "stop" || peek == "resume" || peek == "start" || peek == "go" ||
          peek == "rotatecw" || peek == "rotateacw" || peek == "rcw" || peek == "racw" ||
          peek == "clockwise" || peek == "anticlockwise" || peek == "reverse" ||
          peek == "kick" || peek == "release" ||
          peek.startsWith("speed:") ||
          peek == "speed+" || peek == "speed-" ||
          isMapped ||
          (peek.length() == 1)) {
        handleAppCommand(rxBuffer);
        rxBuffer = "";
      } else if (rxBuffer.length() > 20) {
        // Unknown text without newline — drop it so later commands still work
        Serial.print(F("Unknown CMD dropped: "));
        Serial.println(rxBuffer);
        rxBuffer = "";
      }
    }
  }
};

void startRcCarBle(const char* name) {
  BLEDevice::init(name);
  rccarBleServer = BLEDevice::createServer();
  rccarBleServer->setCallbacks(new RcCarBleServerCallbacks());

  BLEService* pService = rccarBleServer->createService(RCCAR_BLE_SERVICE_UUID);

  rccarBleTx = pService->createCharacteristic(
    RCCAR_BLE_CHARACTERISTIC_UUID_TX,
    BLECharacteristic::PROPERTY_NOTIFY
  );
  rccarBleTx->addDescriptor(new BLE2902());

  BLECharacteristic* pRx = pService->createCharacteristic(
    RCCAR_BLE_CHARACTERISTIC_UUID_RX,
    BLECharacteristic::PROPERTY_WRITE | BLECharacteristic::PROPERTY_WRITE_NR
  );
  pRx->setCallbacks(new RcCarBleRxCallbacks());

  pService->start();
  BLEAdvertising* pAdvertising = BLEDevice::getAdvertising();
  pAdvertising->addServiceUUID(RCCAR_BLE_SERVICE_UUID);

  BLEAdvertisementData advData;
  advData.setName(name);
  advData.setCompleteServices(BLEUUID(RCCAR_BLE_SERVICE_UUID));
  pAdvertising->setAdvertisementData(advData);

  BLEAdvertisementData scanResp;
  scanResp.setName(name);
  pAdvertising->setScanResponseData(scanResp);

  pAdvertising->setScanResponse(true);
  BLEDevice::startAdvertising();
}
`;

        Blockly.Arduino.loops_['main_loop'] = `
if (Serial.available()) {
  String input = Serial.readStringUntil('\\n');
  handleAppCommand(input);
}
`;
    }

    function ensureMotorsReady (Blockly) {
        // Motor attach must run AFTER Motor Setup pin assignments (a0_).
        // setups_ keep insertion order, so re-insert this key at the end.
        const code = `
rccarAttachMotors();
// Servo is attached only when used (setServoByPin), same as Botzie
servoPin = 14;
`;
        delete Blockly.Arduino.setups_['a1_rccar_motors'];
        Blockly.Arduino.setups_['a1_rccar_motors'] = code;
    }

    function ensureSerialMonitor (Blockly) {
        if (Blockly.Arduino.setups_['00_rccar_serial']) return;
        // Blockzie serial monitor = 9600 (same as wifi / rcAppBluetooth)
        Blockly.Arduino.setups_['00_rccar_serial'] = `
Serial.begin(9600);
delay(1500);
`;
    }

    function ensureBluetoothStart (Blockly, name) {
        ensureRcCarBase(Blockly);
        ensureSerialMonitor(Blockly);
        ensureMotorsReady(Blockly);
        Blockly.Arduino.setups_['b_rccar_ble'] = `
rccarBleName = ${name};
startRcCarBle(rccarBleName);
Serial.println();
Serial.println("=== BLE RC Car Ready ===");
Serial.print("Name: ");
Serial.println(rccarBleName);
Serial.println("Connect from app (BLE scan)");
`;
    }

    Blockly.Arduino.bt_connect = function () {
        ensureRcCarBase(Blockly);
        if (!Blockly.Arduino.setups_['b_rccar_ble']) {
            ensureBluetoothStart(Blockly, '"MyCar"');
        }
        return '';
    };

    Blockly.Arduino.bt_name = function (block) {
        ensureRcCarBase(Blockly);
        const name = Blockly.Arduino.valueToCode(
            block,
            'NAME',
            Blockly.Arduino.ORDER_ATOMIC
        ) || '"MyCar"';
        ensureBluetoothStart(Blockly, name);
        return '';
    };

    Blockly.Arduino.motor_setup = function (block) {
        ensureRcCarBase(Blockly);
        ensureSerialMonitor(Blockly);

        const motorIndex = { M1: 0, M2: 1, M3: 2, M4: 3 };
        const motor = block.getFieldValue('MOTOR') || 'M1';
        const pin1 = block.getFieldValue('PIN1');
        const pin2 = block.getFieldValue('PIN2');
        const idx = motorIndex[motor];

        let enableCode = '';
        if (!Blockly.Arduino.rcCarMotorSelectStarted) {
            Blockly.Arduino.rcCarMotorSelectStarted = true;
            enableCode += `motorEnabled[0]=false; motorEnabled[1]=false; motorEnabled[2]=false; motorEnabled[3]=false;\n`;
        }
        enableCode += `motorPinA[${idx}] = ${pin1};\n`;
        enableCode += `motorPinB[${idx}] = ${pin2};\n`;
        enableCode += `motorEnabled[${idx}] = true;\n`;

        if (!Blockly.Arduino.setups_['a0_rccar_enable']) {
            Blockly.Arduino.setups_['a0_rccar_enable'] = '';
        }
        Blockly.Arduino.setups_['a0_rccar_enable'] += enableCode;

        // Attach motors after the pin assignments above
        ensureMotorsReady(Blockly);
        return '';
    };

    const actionToMotion = {
        forward: 'u',
        backward: 'd',
        left: 'l',
        right: 'r',
        rotateCW: 'C',
        rotateACW: 'G',
        stop: 'n',
        resume: 'S'
    };

    Blockly.Arduino.rc_car_command = function (block) {
        ensureRcCarBase(Blockly);
        if (!Blockly.Arduino.setups_['b_rccar_ble']) {
            ensureBluetoothStart(Blockly, '"MyCar"');
        }

        const action = block.getFieldValue('ACTION') || 'forward';
        const motion = actionToMotion[action] || 'u';
        const cmd = Blockly.Arduino.valueToCode(block, 'CMD', Blockly.Arduino.ORDER_ATOMIC) || `"${action}"`;

        if (!Blockly.Arduino.setups_['a_rccar_cmd_maps']) {
            Blockly.Arduino.setups_['a_rccar_cmd_maps'] = '';
        }
        Blockly.Arduino.setups_['a_rccar_cmd_maps'] += `rccarRegisterCommand(${cmd}, '${motion}');\n`;
        return '';
    };

    Blockly.Arduino.set_speed = function (block) {
        ensureRcCarBase(Blockly);
        const speed = Blockly.Arduino.valueToCode(
            block,
            'SPEED',
            Blockly.Arduino.ORDER_ATOMIC
        ) || 210;
        return `motorSpeed = constrain((int)(${speed}), 0, 255);\n`;
    };

    Blockly.Arduino.rc_servo_command = function (block) {
        ensureRcCarBase(Blockly);
        if (!Blockly.Arduino.setups_['b_rccar_ble']) {
            ensureBluetoothStart(Blockly, '"MyCar"');
        }
        const pin = block.getFieldValue('PIN') || '14';
        const angle = Blockly.Arduino.valueToCode(
            block,
            'ANGLE',
            Blockly.Arduino.ORDER_ATOMIC
        ) || 90;
        const cmd = Blockly.Arduino.valueToCode(
            block,
            'CMD',
            Blockly.Arduino.ORDER_ATOMIC
        ) || '"kick"';

        if (!Blockly.Arduino.setups_['a_rccar_servo_maps']) {
            Blockly.Arduino.setups_['a_rccar_servo_maps'] = '';
        }
        Blockly.Arduino.setups_['a_rccar_servo_maps'] +=
            `rccarRegisterServoCommand(String(${cmd}), ${pin}, (int)(${angle}));\n`;
        return '';
    };

    Blockly.Arduino.set_servo = function (block) {
        ensureRcCarBase(Blockly);
        const pin = block.getFieldValue('PIN');
        const angle = Blockly.Arduino.valueToCode(
            block,
            'ANGLE',
            Blockly.Arduino.ORDER_ATOMIC
        ) || 90;
        return `
servoPin = ${pin};
servoAngle = ${angle};
setServoByPin(${pin}, ${angle});
`;
    };

    return Blockly;
}

exports = addGenerator;

/* eslint-disable func-style */
/* eslint-disable require-jsdoc */

function addGenerator (Blockly) {
    // Module = 3 WS2812 (NeoPixel) LEDs on one data pin: 0 = Red, 1 = Yellow, 2 = Green
    // Used only when the init block is missing: D6 on AI & IoT, D32 on AI & Robotics
    const DEFAULT_PIN = 'TRAFFICLIGHT_DEFAULT_PIN';

    // The init block always (re)writes the LED object with its pin; other
    // blocks only add it with the default pin when the init block is missing.
    const writeVars = function (pin) {
        Blockly.Arduino.includes_.trafficlight_init = '#include <Adafruit_NeoPixel.h>';
        Blockly.Arduino.definitions_.trafficlight_vars = `
#if defined(ARDUINO_ARCH_ESP32)
#define TRAFFICLIGHT_DEFAULT_PIN 32
#else
#define TRAFFICLIGHT_DEFAULT_PIN 6
#endif

Adafruit_NeoPixel trafficlight_leds(3, ${pin}, NEO_GRB + NEO_KHZ800);

uint32_t trafficlight_colour(uint8_t light) {
  if (light == 0) return trafficlight_leds.Color(255, 0, 0);   // Red
  if (light == 1) return trafficlight_leds.Color(255, 150, 0); // Yellow
  return trafficlight_leds.Color(0, 255, 0);                    // Green
}

void trafficlight_set(uint8_t light, bool on) {
  trafficlight_leds.setPixelColor(light, on ? trafficlight_colour(light) : 0);
  trafficlight_leds.show();
}

void trafficlight_showOnly(uint8_t light) {
  trafficlight_leds.clear();
  trafficlight_leds.setPixelColor(light, trafficlight_colour(light));
  trafficlight_leds.show();
}

void trafficlight_allOff() {
  trafficlight_leds.clear();
  trafficlight_leds.show();
}

void trafficlight_cycle(float redSec, float yellowSec, float greenSec) {
  trafficlight_showOnly(0);
  delay(redSec * 1000);
  trafficlight_showOnly(1);
  delay(yellowSec * 1000);
  trafficlight_showOnly(2);
  delay(greenSec * 1000);
}

void trafficlight_blink(uint8_t light, int times) {
  for (int i = 0; i < times; i++) {
    trafficlight_showOnly(light);
    delay(500);
    trafficlight_allOff();
    delay(500);
  }
}
`;
    };

    const ensureVars = function () {
        if (!Blockly.Arduino.definitions_.trafficlight_vars) {
            writeVars(DEFAULT_PIN);
        }
        Blockly.Arduino.setups_.trafficlight_init = 'trafficlight_leds.begin();\n  trafficlight_leds.show();';
    };

    const num = function (block, name, fallback) {
        return Blockly.Arduino.valueToCode(block, name, Blockly.Arduino.ORDER_NONE) || fallback;
    };

    Blockly.Arduino.trafficlight_init = function (block) {
        writeVars(block.getFieldValue('PIN') || DEFAULT_PIN);
        ensureVars();
        return '';
    };

    Blockly.Arduino.trafficlight_showOnly = function (block) {
        ensureVars();
        return `trafficlight_showOnly(${block.getFieldValue('LIGHT')});\n`;
    };

    Blockly.Arduino.trafficlight_set = function (block) {
        ensureVars();
        const on = block.getFieldValue('STATE') === 'ON' ? 'true' : 'false';
        return `trafficlight_set(${block.getFieldValue('LIGHT')}, ${on});\n`;
    };

    Blockly.Arduino.trafficlight_allOff = function () {
        ensureVars();
        return 'trafficlight_allOff();\n';
    };

    Blockly.Arduino.trafficlight_cycle = function (block) {
        ensureVars();
        const red = num(block, 'RED', '3');
        const yellow = num(block, 'YELLOW', '1');
        const green = num(block, 'GREEN', '3');
        return `trafficlight_cycle(${red}, ${yellow}, ${green});\n`;
    };

    Blockly.Arduino.trafficlight_blink = function (block) {
        ensureVars();
        const times = num(block, 'TIMES', '3');
        return `trafficlight_blink(${block.getFieldValue('LIGHT')}, ${times});\n`;
    };

    return Blockly;
}

module.exports = addGenerator;

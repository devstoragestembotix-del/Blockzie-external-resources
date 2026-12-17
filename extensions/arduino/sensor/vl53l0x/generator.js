/* eslint-disable func-style */
/* eslint-disable require-jsdoc */

function addGenerator (Blockly) {
    // I2C: AI & IoT (Nano) SDA = A4, SCL = A5; AI & Robotics (ESP32) SDA = 21, SCL = 22
    const ensureVars = function () {
        Blockly.Arduino.includes_.vl53l0x_init = `#include <Wire.h>\n#include <Adafruit_VL53L0X.h>`;
        Blockly.Arduino.definitions_.vl53l0x_vars = `
Adafruit_VL53L0X vl53l0x_lox = Adafruit_VL53L0X();
bool vl53l0x_ok = false;

uint8_t vl53l0x_errors = 0;

// Distance in mm, or -1 when the sensor is missing / out of range / did not answer.
// The library leaves the measurement untouched when the I2C read fails, so the
// status must be checked, otherwise random numbers come out.
int vl53l0x_readMm() {
  if (!vl53l0x_ok) {
    // Sensor missing at start (or lost): try again now and then
    if (++vl53l0x_errors < 20) return -1;
    vl53l0x_errors = 0;
    vl53l0x_ok = vl53l0x_lox.begin();
    if (!vl53l0x_ok) return -1;
  }
  VL53L0X_RangingMeasurementData_t measure;
  memset(&measure, 0, sizeof(measure));
  if (vl53l0x_lox.getSingleRangingMeasurement(&measure, false) != VL53L0X_ERROR_NONE) {
    // Several failed reads in a row: restart the sensor
    if (++vl53l0x_errors >= 5) {
      vl53l0x_errors = 0;
      vl53l0x_ok = vl53l0x_lox.begin();
    }
    return -1;
  }
  vl53l0x_errors = 0;
  if (measure.RangeStatus == 4) return -1;        // out of range
  if (measure.RangeMilliMeter >= 8190) return -1;  // sensor's "no target" value
  return measure.RangeMilliMeter;
}

float vl53l0x_readCm() {
  int mm = vl53l0x_readMm();
  if (mm < 0) return -1;
  return mm / 10.0;
}

bool vl53l0x_isCloser(float cm) {
  int mm = vl53l0x_readMm();
  return mm >= 0 && mm < cm * 10.0;
}
`;
    };

    Blockly.Arduino.vl53l0x_init = function () {
        ensureVars();
        Blockly.Arduino.setups_.vl53l0x_init = '\n#if defined(ARDUINO_ARCH_ESP32)\n' +
            '  Wire.begin(21, 22); // AI & Robotics: SDA 21, SCL 22\n' +
            '#else\n' +
            '  Wire.begin();       // AI & IoT: SDA A4, SCL A5\n' +
            '#endif\n' +
            '  vl53l0x_ok = vl53l0x_lox.begin();';
        return '';
    };

    Blockly.Arduino.vl53l0x_distance = function (block) {
        ensureVars();
        const unit = block.getFieldValue('UNIT');
        const code = unit === 'CM' ? 'vl53l0x_readCm()' : 'vl53l0x_readMm()';
        return [code, Blockly.Arduino.ORDER_ATOMIC];
    };

    Blockly.Arduino.vl53l0x_isCloser = function (block) {
        ensureVars();
        const cm = Blockly.Arduino.valueToCode(block, 'CM', Blockly.Arduino.ORDER_ATOMIC) || '10';
        return [`vl53l0x_isCloser(${cm})`, Blockly.Arduino.ORDER_ATOMIC];
    };

    Blockly.Arduino.vl53l0x_inRange = function () {
        ensureVars();
        return ['(vl53l0x_readMm() >= 0)', Blockly.Arduino.ORDER_ATOMIC];
    };

    return Blockly;
}

module.exports = addGenerator;

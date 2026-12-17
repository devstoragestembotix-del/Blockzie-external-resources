/* eslint-disable func-style */
/* eslint-disable require-jsdoc */

function addGenerator (Blockly) {
    // DS1307 and DS3231 share I2C address 0x68 and the same time registers,
    // so plain Wire code works for both (no external library needed).
    const ensureVars = function () {
        Blockly.Arduino.includes_.rtcmodule_init = '#include <Wire.h>';
        Blockly.Arduino.definitions_.rtcmodule_vars = `
#define RTCMODULE_ADDR 0x68

byte rtcmodule_bcdToDec(byte val) {
  return ((val >> 4) * 10) + (val & 0x0F);
}

byte rtcmodule_decToBcd(byte val) {
  return ((val / 10) << 4) | (val % 10);
}

int rtcmodule_sec = 0, rtcmodule_min = 0, rtcmodule_hour = 0;
int rtcmodule_date = 1, rtcmodule_month = 1, rtcmodule_year = 2000;

void rtcmodule_read() {
  Wire.beginTransmission(RTCMODULE_ADDR);
  Wire.write(0x00);
  if (Wire.endTransmission() != 0) return;
  if (Wire.requestFrom((uint8_t)RTCMODULE_ADDR, (uint8_t)7) < 7) return;
  rtcmodule_sec   = rtcmodule_bcdToDec(Wire.read() & 0x7F);
  rtcmodule_min   = rtcmodule_bcdToDec(Wire.read() & 0x7F);
  rtcmodule_hour  = rtcmodule_bcdToDec(Wire.read() & 0x3F);
  Wire.read(); // day of week (skip)
  rtcmodule_date  = rtcmodule_bcdToDec(Wire.read() & 0x3F);
  rtcmodule_month = rtcmodule_bcdToDec(Wire.read() & 0x1F);
  rtcmodule_year  = 2000 + rtcmodule_bcdToDec(Wire.read());
}

void rtcmodule_set(int y, int mo, int d, int h, int mi, int s) {
  Wire.beginTransmission(RTCMODULE_ADDR);
  Wire.write(0x00);
  Wire.write(rtcmodule_decToBcd(constrain(s, 0, 59)) & 0x7F); // clock-halt bit off (DS1307)
  Wire.write(rtcmodule_decToBcd(constrain(mi, 0, 59)));
  Wire.write(rtcmodule_decToBcd(constrain(h, 0, 23)) & 0x3F); // 24-hour mode
  Wire.write(rtcmodule_decToBcd(1));                           // day of week (not used)
  Wire.write(rtcmodule_decToBcd(constrain(d, 1, 31)));
  Wire.write(rtcmodule_decToBcd(constrain(mo, 1, 12)));
  Wire.write(rtcmodule_decToBcd(constrain(y, 2000, 2099) % 100));
  Wire.endTransmission();
}

int rtcmodule_get(char field) {
  rtcmodule_read();
  switch (field) {
    case 'h': return rtcmodule_hour;
    case 'm': return rtcmodule_min;
    case 's': return rtcmodule_sec;
    case 'd': return rtcmodule_date;
    case 'M': return rtcmodule_month;
    default:  return rtcmodule_year;
  }
}

String rtcmodule_twoDigits(int v) {
  return v < 10 ? String("0") + String(v) : String(v);
}

String rtcmodule_timeText() {
  rtcmodule_read();
  return rtcmodule_twoDigits(rtcmodule_hour) + ":" + rtcmodule_twoDigits(rtcmodule_min) + ":" + rtcmodule_twoDigits(rtcmodule_sec);
}

String rtcmodule_dateText() {
  rtcmodule_read();
  return rtcmodule_twoDigits(rtcmodule_date) + "/" + rtcmodule_twoDigits(rtcmodule_month) + "/" + String(rtcmodule_year);
}
`;
        Blockly.Arduino.setups_.rtcmodule_wire = '\n#if defined(ARDUINO_ARCH_ESP32)\n' +
            '  Wire.begin(21, 22); // AI & Robotics: SDA 21, SCL 22\n' +
            '#else\n' +
            '  Wire.begin();       // AI & IoT: SDA A4, SCL A5\n' +
            '#endif';
    };

    const FIELD_CHARS = {
        HOUR: 'h',
        MINUTE: 'm',
        SECOND: 's',
        DATE: 'd',
        MONTH: 'M',
        YEAR: 'y'
    };

    Blockly.Arduino.rtcmodule_init = function () {
        ensureVars();
        return '';
    };

    Blockly.Arduino.rtcmodule_setDateTime = function (block) {
        ensureVars();
        const order = Blockly.Arduino.ORDER_NONE;
        const y = Blockly.Arduino.valueToCode(block, 'YEAR', order) || '2026';
        const mo = Blockly.Arduino.valueToCode(block, 'MONTH', order) || '1';
        const d = Blockly.Arduino.valueToCode(block, 'DATE', order) || '1';
        const h = Blockly.Arduino.valueToCode(block, 'HOUR', order) || '0';
        const mi = Blockly.Arduino.valueToCode(block, 'MINUTE', order) || '0';
        const s = Blockly.Arduino.valueToCode(block, 'SECOND', order) || '0';
        return `rtcmodule_set(${y}, ${mo}, ${d}, ${h}, ${mi}, ${s});\n`;
    };

    Blockly.Arduino.rtcmodule_get = function (block) {
        ensureVars();
        const ch = FIELD_CHARS[block.getFieldValue('FIELD')] || 'y';
        return [`rtcmodule_get('${ch}')`, Blockly.Arduino.ORDER_ATOMIC];
    };

    Blockly.Arduino.rtcmodule_timeText = function () {
        ensureVars();
        return ['rtcmodule_timeText()', Blockly.Arduino.ORDER_ATOMIC];
    };

    Blockly.Arduino.rtcmodule_dateText = function () {
        ensureVars();
        return ['rtcmodule_dateText()', Blockly.Arduino.ORDER_ATOMIC];
    };

    return Blockly;
}

module.exports = addGenerator;

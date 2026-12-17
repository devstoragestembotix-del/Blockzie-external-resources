/* eslint-disable func-style */
/* eslint-disable require-jsdoc */

function addGenerator (Blockly) {
    // Board UART port: AI & IoT RX D8 / TX D12, AI & Robotics RX D17 / TX D16
    const DEFAULT_RX = 'GPSMODULE_DEFAULT_RX';
    const DEFAULT_TX = 'GPSMODULE_DEFAULT_TX';
    // Used when the init block is missing: 115200 on AI & Robotics, 9600 on AI & IoT
    const DEFAULT_BAUD = 'GPSMODULE_DEFAULT_BAUD';

    // The init block always (re)writes the serial object with its pins; other
    // blocks only add it with the defaults when the init block is missing.
    // AI & IoT (Nano) = SoftwareSerial, AI & Robotics (ESP32) = hardware Serial2.
    const writeVars = function (rx, tx) {
        Blockly.Arduino.includes_.gpsmodule_init =
            '#if !defined(ARDUINO_ARCH_ESP32)\n#include <SoftwareSerial.h>\n#endif\n#include <TinyGPS++.h>';
        Blockly.Arduino.definitions_.gpsmodule_vars = `
#if defined(ARDUINO_ARCH_ESP32)
#define GPSMODULE_DEFAULT_RX 17
#define GPSMODULE_DEFAULT_TX 16
#define gpsmodule_serial Serial2
#define GPSMODULE_DEFAULT_BAUD 115200
#else
#define GPSMODULE_DEFAULT_BAUD 9600
#define GPSMODULE_DEFAULT_RX 8
#define GPSMODULE_DEFAULT_TX 12
SoftwareSerial gpsmodule_serial(${rx}, ${tx}); // RX, TX
#endif
const int gpsmodule_rx = ${rx};
const int gpsmodule_tx = ${tx};
TinyGPSPlus gpsmodule_gps;

void gpsmodule_update() {
  while (gpsmodule_serial.available()) {
    gpsmodule_gps.encode(gpsmodule_serial.read());
  }
}

// Value blocks call this, so they work without an "update GPS" block and even
// when the program has long waits (the GPS sends one burst of NMEA text per second).
// Listens up to 1.1 s for a fresh position; a refresh done in the last 0.9 s is reused.
unsigned long gpsmodule_lastRefresh = 0;
bool gpsmodule_refreshed = false;

void gpsmodule_refresh() {
  if (gpsmodule_refreshed && millis() - gpsmodule_lastRefresh < 900) {
    gpsmodule_update();
    return;
  }
  unsigned long start = millis();
  while (millis() - start < 1100) {
    gpsmodule_update();
    if (gpsmodule_gps.location.isUpdated() && gpsmodule_gps.altitude.isUpdated()) break;
  }
  gpsmodule_refreshed = true;
  gpsmodule_lastRefresh = millis();
}

String gpsmodule_mapsLink() {
  gpsmodule_refresh();
  return String("https://maps.google.com/?q=") +
         String(gpsmodule_gps.location.lat(), 6) + "," +
         String(gpsmodule_gps.location.lng(), 6);
}
`;
    };

    const beginCode = function (baud) {
        return '\n#if defined(ARDUINO_ARCH_ESP32)\n' +
            `  gpsmodule_serial.begin(${baud}, SERIAL_8N1, gpsmodule_rx, gpsmodule_tx);\n` +
            '#else\n' +
            `  gpsmodule_serial.begin(${baud});\n` +
            '#endif';
    };

    const ensureVars = function () {
        if (!Blockly.Arduino.definitions_.gpsmodule_vars) {
            writeVars(DEFAULT_RX, DEFAULT_TX);
        }
        if (!Blockly.Arduino.setups_.gpsmodule_init) {
            Blockly.Arduino.setups_.gpsmodule_init = beginCode(DEFAULT_BAUD);
        }
    };

    Blockly.Arduino.gpsmodule_init = function (block) {
        // RX / TX are fixed to the board's UART port (see the macros in writeVars)
        const baud = block.getFieldValue('BAUD') || DEFAULT_BAUD;
        writeVars(DEFAULT_RX, DEFAULT_TX);
        Blockly.Arduino.setups_.gpsmodule_init = beginCode(baud);
        return '';
    };

    Blockly.Arduino.gpsmodule_update = function () {
        ensureVars();
        return 'gpsmodule_update();\n';
    };

    Blockly.Arduino.gpsmodule_isUpdated = function () {
        ensureVars();
        return ['(gpsmodule_update(), gpsmodule_gps.location.isUpdated())', Blockly.Arduino.ORDER_ATOMIC];
    };

    Blockly.Arduino.gpsmodule_location = function (block) {
        ensureVars();
        const code = block.getFieldValue('AXIS') === 'LNG' ?
            '(gpsmodule_refresh(), gpsmodule_gps.location.lng())' :
            '(gpsmodule_refresh(), gpsmodule_gps.location.lat())';
        return [code, Blockly.Arduino.ORDER_ATOMIC];
    };

    Blockly.Arduino.gpsmodule_info = function (block) {
        ensureVars();
        let code;
        switch (block.getFieldValue('INFO')) {
        case 'ALT':
            code = 'gpsmodule_gps.altitude.meters()';
            break;
        case 'SPEED':
            code = 'gpsmodule_gps.speed.kmph()';
            break;
        default:
            code = 'gpsmodule_gps.satellites.value()';
        }
        return [`(gpsmodule_refresh(), ${code})`, Blockly.Arduino.ORDER_ATOMIC];
    };

    Blockly.Arduino.gpsmodule_mapsLink = function () {
        ensureVars();
        return ['gpsmodule_mapsLink()', Blockly.Arduino.ORDER_ATOMIC];
    };

    return Blockly;
}

module.exports = addGenerator;

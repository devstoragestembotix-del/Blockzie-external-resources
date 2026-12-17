/* eslint-disable func-style */
/* eslint-disable require-jsdoc */

function addGenerator (Blockly) {
    // I2C only, on SDA A4 / SCL A5. The library's I2C constructor still wants an
    // IRQ and a RESET pin, so it gets the I2C pins themselves: in I2C mode IRQ is
    // never read, and the RESET pulse on A5 only toggles the SCL pull-up after
    // Wire.begin(). This keeps every other board port free.
    const writeVars = function () {
        Blockly.Arduino.includes_.pn532_init = '#include <Wire.h>\n#include <Adafruit_PN532.h>';
        Blockly.Arduino.definitions_.pn532_vars = `
Adafruit_PN532 pn532_nfc(A4, A5); // I2C mode (SDA A4, SCL A5), no extra IRQ / RESET wires
bool pn532_ok = false;
String pn532_lastUid = "";
unsigned long pn532_lastSeen = 0;

// Waits up to 100 ms for a card so the program never gets stuck
bool pn532_detect() {
  if (!pn532_ok) return false;
  uint8_t uid[7];
  uint8_t uidLength = 0;
  if (!pn532_nfc.readPassiveTargetID(PN532_MIFARE_ISO14443A, uid, &uidLength, 100)) {
    return false;
  }
  pn532_lastSeen = millis();
  pn532_lastUid = "";
  for (uint8_t i = 0; i < uidLength; i++) {
    if (uid[i] < 0x10) pn532_lastUid += "0";
    pn532_lastUid += String(uid[i], HEX);
    if (i < uidLength - 1) pn532_lastUid += " ";
  }
  pn532_lastUid.toUpperCase();
  return true;
}

// UID of the card on the reader now ("" when there is none). Reads the card itself,
// so "RFID card UID" works without an "is RFID card detected ?" block; a card seen
// in the last 300 ms is reused so both blocks together do not read twice.
String pn532_currentUid() {
  if (millis() - pn532_lastSeen > 300 || pn532_lastUid.length() == 0) {
    if (!pn532_detect()) pn532_lastUid = "";
  }
  return pn532_lastUid;
}

String pn532_uidText() {
  String uid = pn532_currentUid();
  if (!pn532_ok) return "RFID not connected";
  return uid.length() > 0 ? uid : "No card";
}

bool pn532_uidIs(String expected) {
  expected.trim();
  expected.toUpperCase();
  String uid = pn532_currentUid();
  return uid.length() > 0 && uid == expected;
}
`;
    };

    const ensureVars = function () {
        if (!Blockly.Arduino.definitions_.pn532_vars) {
            writeVars();
        }
        Blockly.Arduino.setups_.pn532_init = 'Wire.begin();\n' +
            '  pn532_nfc.begin();\n' +
            '  pn532_ok = (pn532_nfc.getFirmwareVersion() != 0);\n' +
            '  if (pn532_ok) pn532_nfc.SAMConfig();';
    };

    Blockly.Arduino.pn532_init = function (block) {
        writeVars();
        ensureVars();
        return '';
    };

    Blockly.Arduino.pn532_isConnected = function () {
        ensureVars();
        return ['pn532_ok', Blockly.Arduino.ORDER_ATOMIC];
    };

    Blockly.Arduino.pn532_isCardDetected = function () {
        ensureVars();
        return ['pn532_detect()', Blockly.Arduino.ORDER_ATOMIC];
    };

    Blockly.Arduino.pn532_uid = function () {
        ensureVars();
        return ['pn532_uidText()', Blockly.Arduino.ORDER_ATOMIC];
    };

    Blockly.Arduino.pn532_uidIs = function (block) {
        ensureVars();
        const uid = Blockly.Arduino.valueToCode(block, 'UID', Blockly.Arduino.ORDER_NONE) || '""';
        return [`pn532_uidIs(String(${uid}))`, Blockly.Arduino.ORDER_ATOMIC];
    };

    return Blockly;
}

module.exports = addGenerator;

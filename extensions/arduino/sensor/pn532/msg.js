/* eslint-disable func-style */
/* eslint-disable require-jsdoc */

function addMsg (Blockly) {
    Object.assign(Blockly.ScratchMsgs.locales.en, {
        PN532_CATEGORY: 'RFID',
        PN532_INIT: 'init PN532 RFID module SDA %1 SCL %2',
        PN532_ISCONNECTED: 'is PN532 RFID module connected ?',
        PN532_ISCARDDETECTED: 'is RFID card detected ?',
        PN532_UID: 'RFID card UID',
        PN532_UIDIS: 'is card UID = %1 ?'
    });

    Object.assign(Blockly.ScratchMsgs.locales['zh-cn'], {
        PN532_CATEGORY: 'RFID',
        PN532_INIT: '初始化 PN532 RFID 模块 SDA %1 SCL %2',
        PN532_ISCONNECTED: 'PN532 RFID 模块已连接？',
        PN532_ISCARDDETECTED: '检测到 RFID 卡？',
        PN532_UID: 'RFID 卡 UID',
        PN532_UIDIS: '卡 UID = %1 ？'
    });

    return Blockly;
}

module.exports = addMsg;

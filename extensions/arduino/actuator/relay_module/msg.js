/* eslint-disable func-style */
/* eslint-disable require-jsdoc */

function addMsg (Blockly) {
    Object.assign(Blockly.ScratchMsgs.locales.en, {
        RELAYMODULE_CATEGORY: 'Relay',
        RELAYMODULE_SET: 'set relay pin %1 %2',
        RELAYMODULE_ON: 'ON',
        RELAYMODULE_OFF: 'OFF',
        RELAYMODULE_TOGGLE: 'toggle relay pin %1',
        RELAYMODULE_ISON: 'is relay pin %1 ON ?',
        RELAYMODULE_ONFOR: 'relay pin %1 ON for %2 seconds'
    });

    Object.assign(Blockly.ScratchMsgs.locales['zh-cn'], {
        RELAYMODULE_CATEGORY: '继电器',
        RELAYMODULE_SET: '设置继电器 引脚 %1 %2',
        RELAYMODULE_ON: '开',
        RELAYMODULE_OFF: '关',
        RELAYMODULE_TOGGLE: '切换继电器 引脚 %1',
        RELAYMODULE_ISON: '继电器 引脚 %1 已打开？',
        RELAYMODULE_ONFOR: '继电器 引脚 %1 打开 %2 秒'
    });

    return Blockly;
}

module.exports = addMsg;

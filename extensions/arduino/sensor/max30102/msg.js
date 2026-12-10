/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
function addMsg (Blockly) {
    Object.assign(Blockly.ScratchMsgs.locales.en, {
        MAX30102_CATEGORY: 'Heart Rate',
        MAX30102_INIT: 'init heart rate sensor SDA %1 SCL %2 LED brightness %3',
        MAX30102_UPDATE: 'heart rate read sensor',
        MAX30102_MEASURE: 'heart rate measure for %1 seconds',
        MAX30102_FINGER: 'heart rate finger detected?',
        MAX30102_BEAT: 'heart rate beat detected?',
        MAX30102_VALUE: 'heart rate %1'
    });
    Object.assign(Blockly.ScratchMsgs.locales['zh-cn'], {
        MAX30102_CATEGORY: '心率',
        MAX30102_INIT: '初始化心率传感器 SDA %1 SCL %2 LED 亮度 %3',
        MAX30102_UPDATE: '心率 读取传感器',
        MAX30102_MEASURE: '心率 测量 %1 秒',
        MAX30102_FINGER: '心率 检测到手指?',
        MAX30102_BEAT: '心率 检测到心跳?',
        MAX30102_VALUE: '心率 %1'
    });
    return Blockly;
}

exports = addMsg;

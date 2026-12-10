/* eslint-disable func-style */
/* eslint-disable require-jsdoc */

function addMsg (Blockly) {
    Object.assign(Blockly.ScratchMsgs.locales.en, {
        VL53L0X_CATEGORY: 'TOF',
        VL53L0X_INIT: 'init VL53L0X TOF sensor SDA %1 SCL %2',
        VL53L0X_DISTANCE: 'TOF distance in %1',
        VL53L0X_UNIT_MM: 'mm',
        VL53L0X_UNIT_CM: 'cm',
        VL53L0X_ISCLOSER: 'is object closer than %1 cm ?',
        VL53L0X_INRANGE: 'is TOF in range ?'
    });

    Object.assign(Blockly.ScratchMsgs.locales['zh-cn'], {
        VL53L0X_CATEGORY: 'TOF',
        VL53L0X_INIT: '初始化 VL53L0X TOF 传感器 SDA %1 SCL %2',
        VL53L0X_DISTANCE: 'TOF 距离 单位 %1',
        VL53L0X_UNIT_MM: '毫米',
        VL53L0X_UNIT_CM: '厘米',
        VL53L0X_ISCLOSER: '物体距离小于 %1 厘米？',
        VL53L0X_INRANGE: 'TOF 在测量范围内？'
    });

    return Blockly;
}

module.exports = addMsg;

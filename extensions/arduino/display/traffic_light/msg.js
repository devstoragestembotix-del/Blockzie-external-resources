/* eslint-disable func-style */
/* eslint-disable require-jsdoc */

function addMsg (Blockly) {
    Object.assign(Blockly.ScratchMsgs.locales.en, {
        TRAFFICLIGHT_CATEGORY: 'Traffic Light',
        TRAFFICLIGHT_INIT: 'init traffic light module on pin %1',
        TRAFFICLIGHT_SHOWONLY: 'show only %1 light',
        TRAFFICLIGHT_SET: 'turn %1 light %2',
        TRAFFICLIGHT_ALLOFF: 'turn all traffic lights off',
        TRAFFICLIGHT_CYCLE: 'run traffic cycle red %1 s yellow %2 s green %3 s',
        TRAFFICLIGHT_BLINK: 'blink %1 light %2 times',
        TRAFFICLIGHT_RED: 'red',
        TRAFFICLIGHT_YELLOW: 'yellow',
        TRAFFICLIGHT_GREEN: 'green',
        TRAFFICLIGHT_ON: 'ON',
        TRAFFICLIGHT_OFF: 'OFF'
    });

    Object.assign(Blockly.ScratchMsgs.locales['zh-cn'], {
        TRAFFICLIGHT_CATEGORY: '交通灯',
        TRAFFICLIGHT_INIT: '初始化 交通灯模块 引脚 %1',
        TRAFFICLIGHT_SHOWONLY: '只亮 %1 灯',
        TRAFFICLIGHT_SET: '%1 灯 %2',
        TRAFFICLIGHT_ALLOFF: '关闭所有交通灯',
        TRAFFICLIGHT_CYCLE: '运行交通灯循环 红 %1 秒 黄 %2 秒 绿 %3 秒',
        TRAFFICLIGHT_BLINK: '%1 灯 闪烁 %2 次',
        TRAFFICLIGHT_RED: '红',
        TRAFFICLIGHT_YELLOW: '黄',
        TRAFFICLIGHT_GREEN: '绿',
        TRAFFICLIGHT_ON: '开',
        TRAFFICLIGHT_OFF: '关'
    });

    return Blockly;
}

module.exports = addMsg;

/* eslint-disable func-style */
/* eslint-disable require-jsdoc */

function addMsg (Blockly) {
    Object.assign(Blockly.ScratchMsgs.locales.en, {
        RTCMODULE_CATEGORY: 'RTC',
        RTCMODULE_INIT: 'init RTC module SDA %1 SCL %2',
        RTCMODULE_SETDATETIME: 'set RTC date %1 / %2 / %3 time %4 : %5 : %6',
        RTCMODULE_GET: 'RTC %1',
        RTCMODULE_HOUR: 'hour',
        RTCMODULE_MINUTE: 'minute',
        RTCMODULE_SECOND: 'second',
        RTCMODULE_DATE: 'date',
        RTCMODULE_MONTH: 'month',
        RTCMODULE_YEAR: 'year',
        RTCMODULE_TIMETEXT: 'RTC time as text',
        RTCMODULE_DATETEXT: 'RTC date as text'
    });

    Object.assign(Blockly.ScratchMsgs.locales['zh-cn'], {
        RTCMODULE_CATEGORY: '时钟',
        RTCMODULE_INIT: '初始化 时钟模块 SDA %1 SCL %2',
        RTCMODULE_SETDATETIME: '设置时钟 日期 %1 / %2 / %3 时间 %4 : %5 : %6',
        RTCMODULE_GET: '时钟 %1',
        RTCMODULE_HOUR: '时',
        RTCMODULE_MINUTE: '分',
        RTCMODULE_SECOND: '秒',
        RTCMODULE_DATE: '日',
        RTCMODULE_MONTH: '月',
        RTCMODULE_YEAR: '年',
        RTCMODULE_TIMETEXT: '时钟 时间文本',
        RTCMODULE_DATETEXT: '时钟 日期文本'
    });

    return Blockly;
}

module.exports = addMsg;

/* eslint-disable func-style */
/* eslint-disable require-jsdoc */

function addMsg (Blockly) {
    Object.assign(Blockly.ScratchMsgs.locales.en, {
        GPSMODULE_CATEGORY: 'GPS',
        GPSMODULE_INIT: 'init NEO-6M GPS RX %1 TX %2 baud %3',
        GPSMODULE_UPDATE: 'update GPS data',
        GPSMODULE_ISUPDATED: 'is GPS location updated ?',
        GPSMODULE_LOCATION: 'GPS %1',
        GPSMODULE_LATITUDE: 'latitude',
        GPSMODULE_LONGITUDE: 'longitude',
        GPSMODULE_INFO: 'GPS %1',
        GPSMODULE_SATELLITES: 'satellites',
        GPSMODULE_ALTITUDE: 'altitude (m)',
        GPSMODULE_SPEED: 'speed (km/h)',
        GPSMODULE_MAPSLINK: 'GPS Google Maps link'
    });

    Object.assign(Blockly.ScratchMsgs.locales['zh-cn'], {
        GPSMODULE_CATEGORY: 'GPS',
        GPSMODULE_INIT: '初始化 NEO-6M GPS RX %1 TX %2 波特率 %3',
        GPSMODULE_UPDATE: '更新 GPS 数据',
        GPSMODULE_ISUPDATED: 'GPS 位置已更新？',
        GPSMODULE_LOCATION: 'GPS %1',
        GPSMODULE_LATITUDE: '纬度',
        GPSMODULE_LONGITUDE: '经度',
        GPSMODULE_INFO: 'GPS %1',
        GPSMODULE_SATELLITES: '卫星数量',
        GPSMODULE_ALTITUDE: '海拔 (米)',
        GPSMODULE_SPEED: '速度 (千米/时)',
        GPSMODULE_MAPSLINK: 'GPS 谷歌地图链接'
    });

    return Blockly;
}

module.exports = addMsg;

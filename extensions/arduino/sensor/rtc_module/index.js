const rtcModule = formatMessage => ({
    name: formatMessage({
        id: 'rtcmodule.name',
        default: 'RTC Module'
    }),
    extensionId: 'rtcmodule',
    // AI & IoT (Nano) + AI & Robotics (ESP32)
    supportDevice: [
        'arduinoNano',
        'arduinoEsp32',
        'intermediateKit',
        'iotAiKit',
        'iotAiKitnew'
    ],
    iconURL: 'asset/rtcmodule.png',
    description: formatMessage({
        id: 'rtcmodule.description',
        default: 'Read and set date and time on the DS1307 / DS3231 real-time clock module.'
    }),
    featured: true,
    blocks: 'blocks.js',
    generator: 'generator.js',
    toolbox: 'toolbox.js',
    msg: 'msg.js',
    tags: ['sensor', 'rtc', 'clock', 'time', 'i2c']
});

module.exports = rtcModule;

const vl53l0x = formatMessage => ({
    name: formatMessage({
        id: 'vl53l0x.name',
        default: 'TOF Sensor'
    }),
    extensionId: 'vl53l0x',
    // AI & IoT (Nano) + AI & Robotics (ESP32)
    supportDevice: [
        'arduinoNano',
        'arduinoEsp32',
        'intermediateKit',
        'iotAiKit',
        'iotAiKitnew'
    ],
    iconURL: 'asset/vl53l0x.png',
    description: formatMessage({
        id: 'vl53l0x.description',
        default: 'Measure distance with the VL53L0X laser time-of-flight module.'
    }),
    featured: true,
    blocks: 'blocks.js',
    generator: 'generator.js',
    toolbox: 'toolbox.js',
    msg: 'msg.js',
    library: 'lib',
    tags: ['sensor', 'distance', 'tof', 'laser', 'i2c']
});

module.exports = vl53l0x;

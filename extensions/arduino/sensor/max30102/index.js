const max30102 = formatMessage => ({
    name: formatMessage({
        id: 'max30102.name',
        default: 'Heart Rate Sensor'
    }),
    extensionId: 'max30102',
    // AI & IoT (Nano) + AI & Robotics (ESP32)
    supportDevice: [
        'arduinoNano',
        'arduinoEsp32',
        'intermediateKit',
        'iotAiKit',
        'iotAiKitnew'
    ],
    iconURL: 'asset/max30102.png',
    description: formatMessage({
        id: 'max30102.description',
        default: 'Measure heart rate (BPM) with the pulse sensor.'
    }),
    featured: true,
    blocks: 'blocks.js',
    generator: 'generator.js',
    toolbox: 'toolbox.js',
    msg: 'msg.js',
    library: 'lib',
    tags: ['sensor', 'heart', 'pulse', 'i2c']
});

module.exports = max30102;

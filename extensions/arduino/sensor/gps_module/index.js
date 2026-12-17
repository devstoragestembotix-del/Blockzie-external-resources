const gpsModule = formatMessage => ({
    name: formatMessage({
        id: 'gpsmodule.name',
        default: 'GPS Module'
    }),
    extensionId: 'gpsmodule',
    // AI & IoT (Nano) + AI & Robotics (ESP32)
    supportDevice: [
        'arduinoNano',
        'arduinoEsp32',
        'intermediateKit',
        'iotAiKit',
        'iotAiKitnew'
    ],
    iconURL: 'asset/gpsmodule.png',
    description: formatMessage({
        id: 'gpsmodule.description',
        default: 'Read location, speed and altitude from the NEO-6M GPS module.'
    }),
    featured: true,
    blocks: 'blocks.js',
    generator: 'generator.js',
    toolbox: 'toolbox.js',
    msg: 'msg.js',
    library: 'lib',
    tags: ['sensor', 'gps', 'location', 'serial']
});

module.exports = gpsModule;

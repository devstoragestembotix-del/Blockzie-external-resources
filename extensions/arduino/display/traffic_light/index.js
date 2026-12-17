const trafficLight = formatMessage => ({
    name: formatMessage({
        id: 'trafficlight.name',
        default: 'Traffic Light Module'
    }),
    extensionId: 'trafficlight',
    // AI & IoT (Nano) + AI & Robotics (ESP32)
    supportDevice: [
        'arduinoNano',
        'arduinoEsp32',
        'intermediateKit',
        'iotAiKit',
        'iotAiKitnew'
    ],
    iconURL: 'asset/trafficlight.png',
    description: formatMessage({
        id: 'trafficlight.description',
        default: 'Control the red, yellow and green lights of the RGB traffic light module.'
    }),
    featured: true,
    blocks: 'blocks.js',
    generator: 'generator.js',
    toolbox: 'toolbox.js',
    msg: 'msg.js',
    library: 'lib',
    tags: ['display', 'traffic', 'light', 'led']
});

module.exports = trafficLight;

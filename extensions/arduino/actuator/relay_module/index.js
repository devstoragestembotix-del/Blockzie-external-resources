const relayModule = formatMessage => ({
    name: formatMessage({
        id: 'relaymodule.name',
        default: 'Relay Module'
    }),
    extensionId: 'relaymodule',
    // AI & IoT (Nano) + AI & Robotics (ESP32)
    supportDevice: [
        'arduinoNano',
        'arduinoEsp32',
        'intermediateKit',
        'iotAiKit',
        'iotAiKitnew'
    ],
    iconURL: 'asset/relaymodule.png',
    description: formatMessage({
        id: 'relaymodule.description',
        default: 'Switch lamps, fans and other loads on or off with the relay module.'
    }),
    featured: true,
    blocks: 'blocks.js',
    generator: 'generator.js',
    toolbox: 'toolbox.js',
    msg: 'msg.js',
    tags: ['actuator', 'relay', 'switch', 'digital']
});

module.exports = relayModule;

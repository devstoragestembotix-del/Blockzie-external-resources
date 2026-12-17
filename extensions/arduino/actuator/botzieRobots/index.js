const botzieRobots = formatMessage => ({
    name: formatMessage({
        id: 'botzieRobots.name',
        default: 'Botzie'
    }),
    extensionId: 'botzieRobots',
    // STEMbot family (Humanoid / STEM / LEE / Ninja / Spider / Dog) — the GUI uses one
    // device id for all of them; the robot itself comes from window.__stembotSelectedRobotKey.
    supportDevice: ['ottoRobot'],
    iconURL: 'asset/botzieRobots.png',
    description: formatMessage({
        id: 'botzieRobots.description',
        default: 'Drive the selected STEMbot robot from the Botzie mobile app over HC-05 Bluetooth.'
    }),
    featured: true,
    blocks: 'blocks.js',
    generator: 'generator.js',
    toolbox: 'toolbox.js',
    msg: 'msg.js',
    tags: ['actuator', 'robot', 'communication']
});

module.exports = botzieRobots;

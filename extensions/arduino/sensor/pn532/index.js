const pn532 = formatMessage => ({
    name: formatMessage({
        id: 'pn532.name',
        default: 'RFID Module'
    }),
    extensionId: 'pn532',
    // AI & IoT kit ONLY (do not add other kits)
    supportDevice: [
        'iotAiKit',
        'iotAiKitnew'
    ],
    iconURL: 'asset/pn532.png',
    description: formatMessage({
        id: 'pn532.description',
        default: 'Read RFID / NFC card UIDs with the PN532 module over I2C.'
    }),
    featured: true,
    blocks: 'blocks.js',
    generator: 'generator.js',
    toolbox: 'toolbox.js',
    msg: 'msg.js',
    library: 'lib',
    tags: ['sensor', 'rfid', 'nfc', 'i2c']
});

module.exports = pn532;

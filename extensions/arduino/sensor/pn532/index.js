const pn532 = formatMessage => ({
    name: formatMessage({
        id: 'pn532.name',
        default: 'RFID Module'
    }),
    extensionId: 'pn532',
    // AI & IoT kit + Arduino Nano (same ATmega328, I2C on A4/A5)
    supportDevice: [
        'arduinoNano',
        'arduinoNano_arduinoUno',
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

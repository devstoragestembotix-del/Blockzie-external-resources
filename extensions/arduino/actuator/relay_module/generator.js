/* eslint-disable func-style */
/* eslint-disable require-jsdoc */

function addGenerator (Blockly) {
    // Active HIGH relay: HIGH = ON, LOW = OFF.
    // The relay state is kept in a variable per pin, because digitalRead() on an
    // OUTPUT pin is not reliable on ESP32 (AI & Robotics board).
    const ensurePin = function (pin) {
        Blockly.Arduino.definitions_[`relaymodule_state_${pin}`] = `bool relaymodule_state_${pin} = false;`;
        Blockly.Arduino.setups_[`relaymodule_pin_${pin}`] =
            `pinMode(${pin}, OUTPUT);\n  digitalWrite(${pin}, LOW);`;
    };

    const write = function (pin, on) {
        return `relaymodule_state_${pin} = ${on};\ndigitalWrite(${pin}, relaymodule_state_${pin} ? HIGH : LOW);\n`;
    };

    Blockly.Arduino.relaymodule_set = function (block) {
        const pin = block.getFieldValue('PIN');
        ensurePin(pin);
        return write(pin, block.getFieldValue('STATE') === 'ON' ? 'true' : 'false');
    };

    Blockly.Arduino.relaymodule_toggle = function (block) {
        const pin = block.getFieldValue('PIN');
        ensurePin(pin);
        return write(pin, `!relaymodule_state_${pin}`);
    };

    Blockly.Arduino.relaymodule_isOn = function (block) {
        const pin = block.getFieldValue('PIN');
        ensurePin(pin);
        return [`relaymodule_state_${pin}`, Blockly.Arduino.ORDER_ATOMIC];
    };

    Blockly.Arduino.relaymodule_onFor = function (block) {
        const pin = block.getFieldValue('PIN');
        const seconds = Blockly.Arduino.valueToCode(block, 'SECONDS', Blockly.Arduino.ORDER_ATOMIC) || '1';
        ensurePin(pin);
        return `${write(pin, 'true')}delay((${seconds}) * 1000);\n${write(pin, 'false')}`;
    };

    return Blockly;
}

module.exports = addGenerator;

/* eslint-disable func-style */
/* eslint-disable require-jsdoc */

function addBlocks (Blockly) {
    const color = '#5C6BC0';
    const secondaryColour = '#3949AB';

    // ---- Board detection: AI & Robotics (ESP32) vs AI & IoT (Nano) ----
    const ESP32_KIT_IDS = ['arduinoesp32', 'intermediatekit'];
    const NANO_KIT_IDS = ['arduinonano', 'iotaikit', 'iotaikitnew'];

    const getWorkspaceDeviceId = function () {
        try {
            const ws = Blockly.getMainWorkspace && Blockly.getMainWorkspace();
            if (!ws) return '';
            return String(
                ws.deviceId || ws.deviceType ||
                (typeof ws.getDeviceId === 'function' ? ws.getDeviceId() : '') ||
                (ws.options && (ws.options.deviceId || ws.options.deviceType)) ||
                ''
            ).toLowerCase();
        } catch (e) {
            return '';
        }
    };

    // Fallback: look at the analog pin dropdown of the core "read analog pin" block
    const flyoutLooksEsp32 = function () {
        try {
            const ws = Blockly.getMainWorkspace && Blockly.getMainWorkspace();
            const flyout = ws && ws.getFlyout && ws.getFlyout();
            const items = flyout && flyout.getFlyoutItems ? flyout.getFlyoutItems() : [];
            const analog = items.find(b => b && b.type === 'arduino_pin_readAnalogPin');
            const field = analog && analog.getField && analog.getField('PIN');
            const opts = field && field.getOptions ? field.getOptions() : [];
            return opts.some(entry => {
                const label = String(entry[0] || '');
                const n = parseInt(String(entry[1] || '').replace(/^IO/i, ''), 10);
                return /^(IO|D)\d+/i.test(label) || (Number.isFinite(n) && n >= 25);
            });
        } catch (e) {
            return false;
        }
    };

    const isEsp32Kit = function () {
        const id = getWorkspaceDeviceId();
        if (ESP32_KIT_IDS.some(k => id && id.includes(k))) return true;
        if (NANO_KIT_IDS.some(k => id && id.includes(k))) return false;
        return flyoutLooksEsp32();
    };

    // I2C wiring shown on the block (fixed, not selectable):
    // AI & IoT (Nano) SDA A4 / SCL A5, AI & Robotics (ESP32) SDA D21 / SCL D22
    Blockly.Blocks.vl53l0x_init = {
        init: function () {
            const esp32 = isEsp32Kit();
            this.jsonInit({
                message0: Blockly.Msg.VL53L0X_INIT,
                args0: [
                    {type: 'field_label', text: esp32 ? 'D21' : 'A4'},
                    {type: 'field_label', text: esp32 ? 'D22' : 'A5'}
                ],
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.vl53l0x_distance = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.VL53L0X_DISTANCE,
                args0: [{
                    type: 'field_dropdown',
                    name: 'UNIT',
                    options: [
                        [Blockly.Msg.VL53L0X_UNIT_MM, 'MM'],
                        [Blockly.Msg.VL53L0X_UNIT_CM, 'CM']
                    ]
                }],
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['output_number']
            });
        }
    };

    Blockly.Blocks.vl53l0x_isCloser = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.VL53L0X_ISCLOSER,
                args0: [{
                    type: 'input_value',
                    name: 'CM',
                    check: 'Number'
                }],
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['output_boolean']
            });
        }
    };

    Blockly.Blocks.vl53l0x_inRange = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.VL53L0X_INRANGE,
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['output_boolean']
            });
        }
    };

    return Blockly;
}

module.exports = addBlocks;

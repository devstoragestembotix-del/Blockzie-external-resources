/* eslint-disable func-style */
/* eslint-disable require-jsdoc */

function addBlocks (Blockly) {
    const color = '#E53935';
    const secondaryColour = '#C62828';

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

    // MAX30102 always uses the board's I2C port, so the pins are only shown (not selectable):
    // AI & IoT (Nano)       SDA A4,  SCL A5
    // AI & Robotics (ESP32) SDA D21, SCL D22
    // The labels have no name, so they are not saved in the project.
    Blockly.Blocks.max30102_init = {
        init: function () {
            const esp32 = isEsp32Kit();
            this.jsonInit({
                message0: Blockly.Msg.MAX30102_INIT,
                args0: [
                    {type: 'field_label', text: esp32 ? 'D21' : 'A4'},
                    {type: 'field_label', text: esp32 ? 'D22' : 'A5'},
                    {
                        type: 'field_dropdown',
                        name: 'BRIGHT',
                        // ADC range 16384 (see generator), so these do not saturate
                        options: [
                            ['low', '31'],
                            ['medium', '60'],
                            ['high', '127']
                        ]
                    }
                ],
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.max30102_update = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.MAX30102_UPDATE,
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    // Reads the sensor without a break for N seconds, so waits in the loop do not matter
    Blockly.Blocks.max30102_measure = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.MAX30102_MEASURE,
                args0: [
                    {type: 'input_value', name: 'SEC'}
                ],
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.max30102_fingerDetected = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.MAX30102_FINGER,
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['output_boolean']
            });
        }
    };

    Blockly.Blocks.max30102_beatDetected = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.MAX30102_BEAT,
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['output_boolean']
            });
        }
    };

    Blockly.Blocks.max30102_value = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.MAX30102_VALUE,
                args0: [
                    {
                        type: 'field_dropdown',
                        name: 'TYPE',
                        options: [
                            ['BPM', 'max30102_bpm'],
                            ['average BPM', 'max30102_avg'],
                            ['IR value', 'max30102_ir']
                        ]
                    }
                ],
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['output_number']
            });
        }
    };

    return Blockly;
}

exports = addBlocks;

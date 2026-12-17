/* eslint-disable func-style */
/* eslint-disable require-jsdoc */

function addBlocks (Blockly) {
    const color = '#8D6E63';
    const secondaryColour = '#6D4C41';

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
    Blockly.Blocks.rtcmodule_init = {
        init: function () {
            const esp32 = isEsp32Kit();
            this.jsonInit({
                message0: Blockly.Msg.RTCMODULE_INIT,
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

    Blockly.Blocks.rtcmodule_setDateTime = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.RTCMODULE_SETDATETIME,
                args0: [
                    {type: 'input_value', name: 'YEAR', check: 'Number'},
                    {type: 'input_value', name: 'MONTH', check: 'Number'},
                    {type: 'input_value', name: 'DATE', check: 'Number'},
                    {type: 'input_value', name: 'HOUR', check: 'Number'},
                    {type: 'input_value', name: 'MINUTE', check: 'Number'},
                    {type: 'input_value', name: 'SECOND', check: 'Number'}
                ],
                inputsInline: true,
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.rtcmodule_get = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.RTCMODULE_GET,
                args0: [{
                    type: 'field_dropdown',
                    name: 'FIELD',
                    options: [
                        [Blockly.Msg.RTCMODULE_HOUR, 'HOUR'],
                        [Blockly.Msg.RTCMODULE_MINUTE, 'MINUTE'],
                        [Blockly.Msg.RTCMODULE_SECOND, 'SECOND'],
                        [Blockly.Msg.RTCMODULE_DATE, 'DATE'],
                        [Blockly.Msg.RTCMODULE_MONTH, 'MONTH'],
                        [Blockly.Msg.RTCMODULE_YEAR, 'YEAR']
                    ]
                }],
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['output_number']
            });
        }
    };

    Blockly.Blocks.rtcmodule_timeText = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.RTCMODULE_TIMETEXT,
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['output_string']
            });
        }
    };

    Blockly.Blocks.rtcmodule_dateText = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.RTCMODULE_DATETEXT,
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['output_string']
            });
        }
    };

    return Blockly;
}

module.exports = addBlocks;

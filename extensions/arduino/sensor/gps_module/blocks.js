/* eslint-disable func-style */
/* eslint-disable require-jsdoc */

function addBlocks (Blockly) {
    const color = '#43A047';
    const secondaryColour = '#2E7D32';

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

    // GPS always uses the board's UART port, so the pins are only shown (not selectable):
    // AI & IoT (Nano)      RX D8,  TX D12 (SoftwareSerial)
    // AI & Robotics (ESP32) RX D17, TX D16 (hardware Serial2)
    // The labels have no name, so they are not saved in the project.
    Blockly.Blocks.gpsmodule_init = {
        init: function () {
            const esp32 = isEsp32Kit();
            this.jsonInit({
                message0: Blockly.Msg.GPSMODULE_INIT,
                args0: [
                    {type: 'field_label', text: esp32 ? 'D17' : 'D8'},
                    {type: 'field_label', text: esp32 ? 'D16' : 'D12'},
                    {
                        type: 'field_dropdown',
                        name: 'BAUD',
                        // First option = default: 115200 on AI & Robotics, 9600 on AI & IoT
                        // (SoftwareSerial on the Nano is not reliable at 115200)
                        options: esp32 ? [
                            ['115200', '115200'],
                            ['9600', '9600'],
                            ['4800', '4800'],
                            ['38400', '38400'],
                            ['57600', '57600']
                        ] : [
                            ['9600', '9600'],
                            ['4800', '4800'],
                            ['38400', '38400']
                        ]
                    }
                ],
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.gpsmodule_update = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.GPSMODULE_UPDATE,
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.gpsmodule_isUpdated = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.GPSMODULE_ISUPDATED,
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['output_boolean']
            });
        }
    };

    Blockly.Blocks.gpsmodule_location = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.GPSMODULE_LOCATION,
                args0: [{
                    type: 'field_dropdown',
                    name: 'AXIS',
                    options: [
                        [Blockly.Msg.GPSMODULE_LATITUDE, 'LAT'],
                        [Blockly.Msg.GPSMODULE_LONGITUDE, 'LNG']
                    ]
                }],
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['output_number']
            });
        }
    };

    Blockly.Blocks.gpsmodule_info = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.GPSMODULE_INFO,
                args0: [{
                    type: 'field_dropdown',
                    name: 'INFO',
                    options: [
                        [Blockly.Msg.GPSMODULE_SATELLITES, 'SAT'],
                        [Blockly.Msg.GPSMODULE_ALTITUDE, 'ALT'],
                        [Blockly.Msg.GPSMODULE_SPEED, 'SPEED']
                    ]
                }],
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['output_number']
            });
        }
    };

    Blockly.Blocks.gpsmodule_mapsLink = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.GPSMODULE_MAPSLINK,
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['output_string']
            });
        }
    };

    return Blockly;
}

module.exports = addBlocks;

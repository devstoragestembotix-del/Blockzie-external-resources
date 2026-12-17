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

    // AI & IoT board (Arduino Nano) digital ports: D4, D5, D6, D7, D10, D11.
    // D8/D12 = UART port (GPS), A4/A5 = I2C, A6/A7 = analog input only.
    const nanoPins = [
        ['D4', '4'], ['D5', '5'], ['D6', '6'], ['D7', '7'], ['D10', '10'], ['D11', '11']
    ];
    // AI & Robotics board (ESP32) digital ports.
    // D16/D17 = UART, D21/D22 = I2C, D34/D35/D36/D39 = input only.
    const esp32Pins = [
        ['D1', '1'], ['D3', '3'], ['D4', '4'], ['D5', '5'], ['D14', '14'],
        ['D25', '25'], ['D26', '26'], ['D32', '32'], ['D33', '33']
    ];
    const NANO_DEFAULT = '6';
    const ESP32_DEFAULT = '32';

    const boardPins = () => (isEsp32Kit() ? esp32Pins : nanoPins);
    const boardDefault = () => (isEsp32Kit() ? ESP32_DEFAULT : NANO_DEFAULT);
    const isValidPin = v => boardPins().some(p => p[1] === String(v));

    const pinArg = function () {
        return {type: 'field_dropdown', name: 'PIN', options: () => boardPins()};
    };

    // Any pin that is not on the current board falls back to the board default
    const fixPinField = function (block) {
        const field = block.getField('PIN');
        if (!field) return;
        field.setValidator(v => (isValidPin(v) ? String(v) : boardDefault()));
        // The toolbox gives no pin, so a new block starts on this board's default;
        // a saved project sets its own pin after init.
        field.setValue(boardDefault());
    };

    const lightArg = function () {
        return {
            type: 'field_dropdown',
            name: 'LIGHT',
            options: [
                [Blockly.Msg.TRAFFICLIGHT_RED, '0'],
                [Blockly.Msg.TRAFFICLIGHT_YELLOW, '1'],
                [Blockly.Msg.TRAFFICLIGHT_GREEN, '2']
            ]
        };
    };

    const numberArg = function (name) {
        return {type: 'input_value', name: name, check: 'Number'};
    };

    // Messages and dropdown labels are read inside init() so they follow the current language
    const statement = function (msgKey, getArgs) {
        return {
            init: function () {
                this.jsonInit({
                    message0: Blockly.Msg[msgKey],
                    args0: getArgs(),
                    colour: color,
                    secondaryColour: secondaryColour,
                    extensions: ['shape_statement']
                });
            }
        };
    };

    Blockly.Blocks.trafficlight_init = {
        init: function () {
            statement('TRAFFICLIGHT_INIT', () => [pinArg()]).init.call(this);
            fixPinField(this);
        }
    };

    Blockly.Blocks.trafficlight_showOnly = statement('TRAFFICLIGHT_SHOWONLY', () => [lightArg()]);

    Blockly.Blocks.trafficlight_set = statement('TRAFFICLIGHT_SET', () => [
        lightArg(),
        {
            type: 'field_dropdown',
            name: 'STATE',
            options: [
                [Blockly.Msg.TRAFFICLIGHT_ON, 'ON'],
                [Blockly.Msg.TRAFFICLIGHT_OFF, 'OFF']
            ]
        }
    ]);

    Blockly.Blocks.trafficlight_allOff = statement('TRAFFICLIGHT_ALLOFF', () => []);

    Blockly.Blocks.trafficlight_cycle = statement('TRAFFICLIGHT_CYCLE', () => [
        numberArg('RED'),
        numberArg('YELLOW'),
        numberArg('GREEN')
    ]);

    Blockly.Blocks.trafficlight_blink = statement('TRAFFICLIGHT_BLINK', () => [
        lightArg(),
        numberArg('TIMES')
    ]);

    return Blockly;
}

module.exports = addBlocks;

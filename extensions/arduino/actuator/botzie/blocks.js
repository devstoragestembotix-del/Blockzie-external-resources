/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */

function addBlocks (Blockly) {
    const color = '#FF6F00';
    const secondaryColour = '#1565C0';

    const directionOptions = [
        [Blockly.Msg.BOTZIE_MOVE_FORWARD || 'forward', 'FORWARD'],
        [Blockly.Msg.BOTZIE_MOVE_BACKWARD || 'backward', 'BACKWARD'],
        [Blockly.Msg.BOTZIE_TURN_LEFT || 'left', 'LEFT'],
        [Blockly.Msg.BOTZIE_TURN_RIGHT || 'right', 'RIGHT']
    ];

    const commandOptions = [
        ['forward', 'forward'],
        ['backward', 'backward'],
        ['left', 'left'],
        ['right', 'right'],
        ['stop', 'stop'],
        ['rotateCW', 'rotateCW'],
        ['rotateCCW', 'rotateCCW'],
        ['resume', 'resume']
    ];

    Blockly.Blocks.botzie_setup = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.BOTZIE_SETUP,
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    function bluetoothModeOptions () {
        const ble = [Blockly.Msg.BOTZIE_BT_BLE || 'BLE', 'BLE'];
        const classic = [Blockly.Msg.BOTZIE_BT_CLASSIC || 'classic', 'CLASSIC'];
        return [ble, classic];
    }

    Blockly.Blocks.botzie_connect_bluetooth = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.BOTZIE_CONNECT_BT,
                args0: [
                    {
                        type: 'field_dropdown',
                        name: 'MODE',
                        options: bluetoothModeOptions
                    },
                    {
                        type: 'input_value',
                        name: 'NAME'
                    }
                ],
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    const wifiModeOptions = [
        [Blockly.Msg.BOTZIE_WIFI_STA || 'join network', 'STA'],
        [Blockly.Msg.BOTZIE_WIFI_AP || 'hotspot (AP)', 'AP']
    ];

    Blockly.Blocks.botzie_connect_wifi = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.BOTZIE_CONNECT_WIFI,
                args0: [
                    {
                        type: 'field_dropdown',
                        name: 'MODE',
                        options: wifiModeOptions
                    },
                    { type: 'input_value', name: 'SSID' },
                    { type: 'input_value', name: 'PASSWORD' }
                ],
                colour: secondaryColour,
                secondaryColour: color,
                extensions: ['shape_statement']
            });
        }
    };

    // Not shown in toolbox — kept for older saved projects.

    Blockly.Blocks.botzie_disconnect = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.BOTZIE_DISCONNECT,
                colour: secondaryColour,
                secondaryColour: color,
                extensions: ['shape_statement']
            });
        }
    };

    // Palette blocks below are not shown in toolbox (app remote control only).
    // Kept so older saved projects still load.

    Blockly.Blocks.botzie_move_forward = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.BOTZIE_MOVE_FORWARD,
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.botzie_move_backward = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.BOTZIE_MOVE_BACKWARD,
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.botzie_turn_left = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.BOTZIE_TURN_LEFT,
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.botzie_turn_right = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.BOTZIE_TURN_RIGHT,
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.botzie_stop = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.BOTZIE_STOP,
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.botzie_rotate_cw = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.BOTZIE_ROTATE_CW,
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.botzie_rotate_ccw = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.BOTZIE_ROTATE_CCW,
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    // Legacy block — kept for saved projects; not shown in toolbox palette.
    Blockly.Blocks.botzie_move_direction_speed = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.BOTZIE_MOVE_DIR_SPEED,
                args0: [
                    {
                        type: 'field_dropdown',
                        name: 'DIR',
                        options: directionOptions
                    },
                    {
                        type: 'input_value',
                        name: 'SPEED'
                    }
                ],
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.botzie_set_lr_speed = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.BOTZIE_SET_LR_SPEED,
                args0: [
                    { type: 'input_value', name: 'LEFT' },
                    { type: 'input_value', name: 'RIGHT' }
                ],
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.botzie_set_speed_percent = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.BOTZIE_SET_SPEED_PCT,
                args0: [{ type: 'input_value', name: 'PCT' }],
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.botzie_increase_speed = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.BOTZIE_INCREASE_SPEED,
                args0: [{ type: 'input_value', name: 'AMT' }],
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.botzie_decrease_speed = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.BOTZIE_DECREASE_SPEED,
                args0: [{ type: 'input_value', name: 'AMT' }],
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.botzie_speed_value = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.BOTZIE_SPEED_VALUE,
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['output_number']
            });
        }
    };

    Blockly.Blocks.botzie_distance_cm = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.BOTZIE_DISTANCE_CM,
                colour: secondaryColour,
                secondaryColour: color,
                extensions: ['output_number']
            });
        }
    };

    Blockly.Blocks.botzie_obstacle_detected = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.BOTZIE_OBSTACLE,
                args0: [{ type: 'input_value', name: 'CM' }],
                colour: secondaryColour,
                secondaryColour: color,
                extensions: ['output_boolean']
            });
        }
    };

    Blockly.Blocks.botzie_line_sensor_left = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.BOTZIE_LINE_LEFT,
                colour: secondaryColour,
                secondaryColour: color,
                extensions: ['output_number']
            });
        }
    };

    Blockly.Blocks.botzie_line_sensor_right = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.BOTZIE_LINE_RIGHT,
                colour: secondaryColour,
                secondaryColour: color,
                extensions: ['output_number']
            });
        }
    };

    Blockly.Blocks.botzie_send_terminal = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.BOTZIE_SEND_TERMINAL,
                args0: [{ type: 'input_value', name: 'TEXT' }],
                colour: secondaryColour,
                secondaryColour: color,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.botzie_send_graph = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.BOTZIE_SEND_GRAPH,
                args0: [
                    { type: 'input_value', name: 'LABEL' },
                    { type: 'input_value', name: 'VALUE' }
                ],
                colour: secondaryColour,
                secondaryColour: color,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.botzie_action_command = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.BOTZIE_ACTION_COMMAND || 'Botzie action %1 command %2',
                args0: [
                    {
                        type: 'field_dropdown',
                        name: 'ACTION',
                        options: [
                            [Blockly.Msg.BOTZIE_MOVE_FORWARD || 'Move Forward', 'forward'],
                            [Blockly.Msg.BOTZIE_MOVE_BACKWARD || 'Move Backward', 'backward'],
                            [Blockly.Msg.BOTZIE_TURN_LEFT || 'Steer Left', 'left'],
                            [Blockly.Msg.BOTZIE_TURN_RIGHT || 'Steer Right', 'right'],
                            [Blockly.Msg.BOTZIE_ROTATE_CW || 'Rotate CW', 'rotateCW'],
                            [Blockly.Msg.BOTZIE_ROTATE_CCW || 'Rotate ACW', 'rotateCCW'],
                            [Blockly.Msg.BOTZIE_STOP || 'Stop', 'stop'],
                            [Blockly.Msg.BOTZIE_RESUME || 'Resume', 'resume']
                        ]
                    },
                    {
                        type: 'input_value',
                        name: 'CMD'
                    }
                ],
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
            // Dropdown change -> command text auto-updates to the app command,
            // so 4 blocks never keep the same default "u".
            const actionCmd = {
                forward: 'u',
                backward: 'd',
                left: 'l',
                right: 'r',
                rotateCW: 'c',
                rotateCCW: 'g',
                stop: 'n',
                resume: 'resume'
            };
            const defaults = Object.keys(actionCmd).map(k => actionCmd[k]);
            const actionField = this.getField('ACTION');
            if (actionField) {
                actionField.setValidator(function (newValue) {
                    const src = this.sourceBlock_;
                    setTimeout(() => {
                        try {
                            const target = src && src.getInputTargetBlock('CMD');
                            const textField = target && target.isShadow() && target.getField('TEXT');
                            if (!textField) return;
                            const cur = String(textField.getValue() || '').trim().toLowerCase();
                            // Only replace a default/empty command; keep user's custom text
                            if (cur === '' || defaults.indexOf(cur) >= 0) {
                                textField.setValue(actionCmd[newValue] || cur);
                            }
                        } catch (e) { /* ignore */ }
                    }, 0);
                    return newValue;
                });
            }
        }
    };

    Blockly.Blocks.botzie_command_is = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.BOTZIE_COMMAND_IS,
                args0: [{
                    type: 'field_dropdown',
                    name: 'CMD',
                    options: commandOptions
                }],
                message1: '%1',
                args1: [{
                    type: 'input_statement',
                    name: 'STACK'
                }],
                colour: secondaryColour,
                secondaryColour: color,
                extensions: ['shape_hat']
            });
            this.setNextStatement(false, null);
        }
    };

    Blockly.Blocks.botzie_received_command = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.BOTZIE_RECEIVED_COMMAND,
                colour: secondaryColour,
                secondaryColour: color,
                extensions: ['output_string']
            });
        }
    };

    Blockly.Blocks.botzie_beep = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.BOTZIE_BEEP,
                args0: [{ type: 'input_value', name: 'SECS' }],
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    // =========================
    // MOTOR SETUP (same as RC Car)
    // First pin = forward pin. Swap the pins to reverse a wheel.
    // =========================
    const io = (p) => [`IO${p}`, p];
    const nanoPin = (p) => [/^A/.test(p) ? p : `D${p}`, p];
    const botzieMotorPinPairs = {
        zappie: { M1: [io('27'), io('25')], M2: [io('26'), io('32')] },
        // ESP32 = same AI & Robotics board: same 4 motors as intermediatekit.
        esp32: {
            M1: [io('23'), io('15')],
            M2: [io('27'), io('19')],
            M3: [io('12'), io('18')],
            M4: [io('13'), io('2')]
        },
        intermediatekit: {
            M1: [io('23'), io('15')],
            M2: [io('27'), io('19')],
            M3: [io('12'), io('18')],
            M4: [io('13'), io('2')]
        },
        nano: {
            M1: [nanoPin('6'), nanoPin('A2')],
            M2: [nanoPin('9'), nanoPin('A3')],
            M3: [nanoPin('5'), nanoPin('A1')],
            M4: [nanoPin('3'), nanoPin('A0')]
        }
    };

    function botzieMotorKit () {
        let key = '';
        try {
            if (typeof Blockly.botzieMotorKitKey === 'function') {
                key = Blockly.botzieMotorKitKey();
            }
        } catch (e) {
            key = '';
        }
        return botzieMotorPinPairs[key] ? key : 'zappie';
    }

    function botzieMotorOptions () {
        const pairs = botzieMotorPinPairs[botzieMotorKit()];
        return Object.keys(pairs).map((m) => [m, m]);
    }

    function botzieMotorPinOptions (motor) {
        const pairs = botzieMotorPinPairs[botzieMotorKit()];
        return pairs[motor] || pairs.M1;
    }

    function botzieOtherMotorPin (motor, pin) {
        const opts = botzieMotorPinOptions(motor);
        const other = opts.find((entry) => String(entry[1]) !== String(pin || ''));
        return other ? String(other[1]) : String(opts[0][1]);
    }

    function botzieApplyMotorPinPair (block) {
        if (!block || typeof block.getField !== 'function') {
            return;
        }
        const motor = block.getFieldValue('MOTOR') || 'M1';
        const opts = botzieMotorPinOptions(motor);
        const pin1Field = block.getField('PIN1');
        const pin2Field = block.getField('PIN2');
        if (!pin1Field || !pin2Field) {
            return;
        }
        const pin1 = String(opts[0][1]);
        block.botzieSyncingPins_ = true;
        pin1Field.setValue(pin1);
        pin2Field.setValue(botzieOtherMotorPin(motor, pin1));
        block.botzieSyncingPins_ = false;
    }

    function botzieMotorPinValidator (otherFieldName) {
        return function (newValue) {
            const block = this.sourceBlock_;
            if (!block || block.botzieSyncingPins_) {
                return newValue;
            }
            const motor = block.getFieldValue('MOTOR') || 'M1';
            const validPins = botzieMotorPinOptions(motor).map((entry) => String(entry[1]));
            let value = String(newValue || '');
            if (!validPins.includes(value)) {
                value = validPins[0];
            }
            const otherField = block.getField(otherFieldName);
            if (otherField) {
                block.botzieSyncingPins_ = true;
                otherField.setValue(botzieOtherMotorPin(motor, value));
                block.botzieSyncingPins_ = false;
            }
            return value;
        };
    }

    Blockly.Blocks.botzie_motor_setup = {
        init: function () {
            const block = this;
            const pinOptions = function () {
                const motor = (block.getFieldValue && block.getFieldValue('MOTOR')) || 'M1';
                return botzieMotorPinOptions(motor);
            };
            this.jsonInit({
                message0: Blockly.Msg.BOTZIE_MOTOR_SETUP || 'Motor Setup %1 %2 %3',
                args0: [
                    { type: 'field_dropdown', name: 'MOTOR', options: botzieMotorOptions },
                    { type: 'field_dropdown', name: 'PIN1', options: pinOptions },
                    { type: 'field_dropdown', name: 'PIN2', options: pinOptions }
                ],
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });

            const motorField = this.getField('MOTOR');
            const pin1Field = this.getField('PIN1');
            const pin2Field = this.getField('PIN2');
            if (pin1Field) {
                pin1Field.setValidator(botzieMotorPinValidator('PIN2'));
            }
            if (pin2Field) {
                pin2Field.setValidator(botzieMotorPinValidator('PIN1'));
            }
            if (motorField) {
                motorField.setValidator(function (newValue) {
                    const src = this.sourceBlock_;
                    setTimeout(() => botzieApplyMotorPinPair(src), 0);
                    return newValue;
                });
            }
            botzieApplyMotorPinPair(this);
        }
    };

    // =========================
    // ZAPPIE ATTACHMENTS (servo / LED matrix) - only for Zappie
    // =========================
    const zaServoPins = () => [['12', '12'], ['13', '13'], ['14', '14'], ['33', '33']];
    const zaPin = (options) => ({ type: 'field_dropdown', name: 'PIN', options: options });
    const zaInput = (name) => ({ type: 'input_value', name: name });

    function zaBlock (message, args) {
        return {
            init: function () {
                this.jsonInit({
                    message0: message,
                    args0: args,
                    colour: color,
                    secondaryColour: secondaryColour,
                    extensions: ['shape_statement']
                });
            }
        };
    }

    Blockly.Blocks.botzie_za_servo_angle = zaBlock(
        Blockly.Msg.BOTZIE_ZA_SERVO_ANGLE || 'Servo Action Pin %1 Angle %2 Command %3',
        [zaPin(zaServoPins), zaInput('ANGLE'), zaInput('CMD')]);

    Blockly.Blocks.botzie_za_servo_step = zaBlock(
        Blockly.Msg.BOTZIE_ZA_SERVO_STEP || 'Servo Step Pin %1 Start %2 Change %3 Min %4 Max %5 Command %6',
        [zaPin(zaServoPins), zaInput('START'), zaInput('CHANGE'), zaInput('MIN'), zaInput('MAX'), zaInput('CMD')]);

    Blockly.Blocks.botzie_za_servo_360 = zaBlock(
        Blockly.Msg.BOTZIE_ZA_SERVO_360 || 'Servo 360 Pin %1 Direction %2 Speed %3 % Time %4 ms Command %5',
        [
            zaPin(zaServoPins),
            { type: 'field_dropdown', name: 'DIR', options: [['up', 'UP'], ['down', 'DOWN']] },
            zaInput('SPEED'),
            zaInput('TIME'),
            zaInput('CMD')
        ]);

    // ---------- Zappie Display Painter (6 x 7 colour pattern) ----------
    // Value = 42 chars, row by row (7 per row). '0' = off, '1'..'8' = palette colour.
    const ZA_ROWS = 6;
    const ZA_COLS = 7;
    const ZA_CELLS = ZA_ROWS * ZA_COLS;
    const ZA_EMPTY = '0'.repeat(ZA_CELLS);
    const ZA_PALETTE = ['#ffffff', '#ff0000', '#ffc800', '#ff00ff', '#00e5ff', '#0033ff', '#00ff00', '#ff8000', '#00a040'];
    const zaRowsToPattern = (rows, c) => rows.join('').replace(/x/g, c).replace(/\./g, '0');
    const ZA_PRESETS = [
        zaRowsToPattern(['...x...', '...x...', 'xxxxxxx', '...x...', '...x...', '.......'], '1'), // plus
        zaRowsToPattern(['.xx.xx.', 'xxxxxxx', 'xxxxxxx', '.xxxxx.', '..xxx..', '...x...'], '1'), // heart
        zaRowsToPattern(['x.....x', '.x...x.', '..x.x..', '...x...', '..x.x..', '.x...x.'], '1'), // cross
        zaRowsToPattern(['.......', '.x...x.', '.......', 'x.....x', '.x...x.', '..xxx..'], '1'), // smiley
        zaRowsToPattern(['...x...', '..xxx..', '.x.x.x.', '...x...', '...x...', '...x...'], '1') // arrow
    ];
    const zaNormalizePattern = (v) => {
        const s = String(v || '').replace(/[^0-8]/g, '');
        return (s + ZA_EMPTY).slice(0, ZA_CELLS);
    };
    const zaSvg = (name, attrs, parent) => {
        const el = document.createElementNS('http://www.w3.org/2000/svg', name);
        Object.keys(attrs).forEach((k) => el.setAttribute(k, attrs[k]));
        if (parent) parent.appendChild(el);
        return el;
    };

    function ZaPainterField (value) {
        Blockly.Field.call(this, value || ZA_EMPTY);
    }
    ZaPainterField.prototype = Object.create(Blockly.Field.prototype);
    ZaPainterField.prototype.constructor = ZaPainterField;
    ZaPainterField.prototype.EDITABLE = true;
    ZaPainterField.prototype.SERIALIZABLE = true;
    ZaPainterField.prototype.CURSOR = 'pointer';
    ZaPainterField.prototype.FIELD_W = 46;
    ZaPainterField.prototype.FIELD_H = 34;

    ZaPainterField.prototype.getValue = function () {
        return this.pattern_ || ZA_EMPTY;
    };
    ZaPainterField.prototype.getText = function () {
        return '';
    };
    ZaPainterField.prototype.setValue = function (value) {
        const next = zaNormalizePattern(value);
        const prev = this.pattern_;
        if (prev === next) return;
        if (prev !== undefined && this.sourceBlock_ && Blockly.Events && Blockly.Events.isEnabled()) {
            const ChangeEvent = Blockly.Events.BlockChange || Blockly.Events.Change;
            if (ChangeEvent) {
                Blockly.Events.fire(new ChangeEvent(this.sourceBlock_, 'field', this.name, prev, next));
            }
        }
        this.pattern_ = next;
        this.updateThumb_();
    };

    ZaPainterField.prototype.init = function () {
        if (this.fieldGroup_) return;
        Blockly.Field.prototype.init.call(this);
        if (this.textElement_) this.textElement_.style.display = 'none';
        if (this.borderRect_) this.borderRect_.style.display = 'none';
        this.thumbBg_ = zaSvg('rect', {
            x: 0, y: 0, rx: 6, ry: 6, width: this.FIELD_W, height: this.FIELD_H,
            fill: 'rgba(0,0,0,0.18)', stroke: 'rgba(255,255,255,0.6)', 'stroke-width': 1
        }, this.fieldGroup_);
        this.thumbCells_ = [];
        for (let i = 0; i < ZA_CELLS; i++) {
            const r = Math.floor(i / ZA_COLS);
            const c = i % ZA_COLS;
            this.thumbCells_.push(zaSvg('rect', {
                x: 6 + c * 5, y: 3 + r * 5, width: 4, height: 4, rx: 1, ry: 1
            }, this.fieldGroup_));
        }
        this.updateThumb_();
        this.render_();
    };

    ZaPainterField.prototype.updateThumb_ = function () {
        if (!this.thumbCells_) return;
        const p = this.getValue();
        for (let i = 0; i < ZA_CELLS; i++) {
            const k = Number(p[i]);
            this.thumbCells_[i].setAttribute('fill', k ? ZA_PALETTE[k] : 'rgba(255,255,255,0.35)');
        }
    };

    ZaPainterField.prototype.updateWidth = function () {
        this.size_.width = this.FIELD_W;
    };
    ZaPainterField.prototype.render_ = function () {
        if (this.visible_ === false) {
            this.size_.width = 0;
            return;
        }
        this.size_.width = this.FIELD_W;
        this.size_.height = this.FIELD_H;
    };

    ZaPainterField.prototype.showEditor_ = function () {
        const field = this;
        let work = this.getValue().split('');
        let current = 1;

        const overlay = document.createElement('div');
        overlay.style.cssText = 'position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,0.25);display:flex;align-items:center;justify-content:center;font-family:Helvetica,Arial,sans-serif;';
        const box = document.createElement('div');
        box.style.cssText = 'background:#fff;border-radius:12px;box-shadow:0 8px 30px rgba(0,0,0,0.3);width:300px;overflow:hidden;';
        overlay.appendChild(box);

        const head = document.createElement('div');
        head.style.cssText = 'background:#ff4c8b;color:#fff;font-weight:bold;font-size:16px;padding:12px 16px;display:flex;justify-content:space-between;align-items:center;';
        head.textContent = 'Zappie Display Painter';
        const x = document.createElement('span');
        x.textContent = '×';
        x.style.cssText = 'cursor:pointer;font-size:20px;line-height:1;';
        head.appendChild(x);
        box.appendChild(head);

        const body = document.createElement('div');
        body.style.cssText = 'display:flex;gap:12px;padding:14px;';
        box.appendChild(body);

        const left = document.createElement('div');
        left.style.cssText = 'display:grid;grid-template-columns:repeat(2,26px);gap:8px;align-content:start;';
        body.appendChild(left);
        const swatches = [];
        ZA_PALETTE.forEach((col, k) => {
            const sw = document.createElement('div');
            sw.style.cssText = `width:24px;height:24px;border-radius:50%;cursor:pointer;background:${k ? col : '#fff'};border:2px solid ${k ? col : '#999'};box-sizing:border-box;`;
            sw.title = k ? col : 'off';
            sw.onclick = () => { current = k; paintSwatches(); };
            left.appendChild(sw);
            swatches.push(sw);
        });
        function paintSwatches () {
            swatches.forEach((sw, k) => {
                sw.style.boxShadow = k === current ? '0 0 0 2px #fff, 0 0 0 4px #333' : 'none';
            });
        }

        const grid = document.createElement('div');
        grid.style.cssText = `display:grid;grid-template-columns:repeat(${ZA_COLS},22px);gap:4px;`;
        body.appendChild(grid);
        const cells = [];
        for (let i = 0; i < ZA_CELLS; i++) {
            const cell = document.createElement('div');
            cell.style.cssText = 'width:22px;height:22px;border-radius:4px;cursor:pointer;';
            cell.onclick = () => {
                work[i] = (Number(work[i]) === current) ? '0' : String(current);
                paintGrid();
            };
            grid.appendChild(cell);
            cells.push(cell);
        }
        function paintGrid () {
            cells.forEach((cell, i) => {
                const k = Number(work[i]);
                cell.style.background = k ? ZA_PALETTE[k] : '#e3e3e3';
            });
        }

        const btn = (label, css, onClick) => {
            const b = document.createElement('button');
            b.textContent = label;
            b.style.cssText = `cursor:pointer;border-radius:6px;font-size:13px;padding:6px 12px;${css}`;
            b.onclick = onClick;
            return b;
        };
        const tools = document.createElement('div');
        tools.style.cssText = 'display:flex;gap:6px;padding:0 14px 10px;';
        tools.appendChild(btn('Fill', 'border:1px solid #bbb;background:#f4f4f4;', () => {
            work = work.map(() => String(current || 1));
            paintGrid();
        }));
        tools.appendChild(btn('Clear', 'border:1px solid #bbb;background:#f4f4f4;', () => {
            work = work.map(() => '0');
            paintGrid();
        }));
        box.appendChild(tools);

        const presets = document.createElement('div');
        presets.style.cssText = 'display:flex;gap:8px;padding:10px 14px;border-top:1px solid #eee;';
        ZA_PRESETS.forEach((pat) => {
            const pv = document.createElement('div');
            pv.style.cssText = `display:grid;grid-template-columns:repeat(${ZA_COLS},5px);gap:1px;padding:4px;border:1px solid #ccc;border-radius:4px;cursor:pointer;`;
            for (let i = 0; i < ZA_CELLS; i++) {
                const d = document.createElement('div');
                const k = Number(pat[i]);
                d.style.cssText = `width:5px;height:5px;background:${k ? ZA_PALETTE[k] : '#e3e3e3'};`;
                pv.appendChild(d);
            }
            pv.onclick = () => {
                const k = current || 1;
                work = pat.split('').map((ch) => (ch === '0' ? '0' : String(k)));
                paintGrid();
            };
            presets.appendChild(pv);
        });
        box.appendChild(presets);

        const foot = document.createElement('div');
        foot.style.cssText = 'display:flex;justify-content:flex-end;gap:8px;padding:10px 14px 14px;';
        const close = () => {
            document.removeEventListener('keydown', onKey, true);
            if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
        };
        function onKey (e) {
            if (e.key === 'Escape') close();
        }
        foot.appendChild(btn('Cancel', 'border:none;background:#e6e6e6;', close));
        foot.appendChild(btn('Okay', 'border:none;background:#6a3de8;color:#fff;font-weight:bold;', () => {
            field.setValue(work.join(''));
            close();
        }));
        box.appendChild(foot);

        x.onclick = close;
        overlay.addEventListener('mousedown', (e) => {
            if (e.target === overlay) close();
        });
        document.addEventListener('keydown', onKey, true);
        paintSwatches();
        paintGrid();
        document.body.appendChild(overlay);
    };

    Blockly.Blocks.botzie_za_matrix_pattern = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.BOTZIE_ZA_MATRIX_PATTERN || 'Matrix Pattern %1 Time %2 sec Command %3',
                args0: [
                    { type: 'input_dummy', name: 'PAT' },
                    zaInput('TIME'),
                    zaInput('CMD')
                ],
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
            this.getInput('PAT').appendField(new ZaPainterField(ZA_PRESETS[1]), 'PATTERN');
        }
    };

    Blockly.Blocks.botzie_za_matrix_web = zaBlock(
        Blockly.Msg.BOTZIE_ZA_MATRIX_WEB || 'LED Matrix Web Control',
        []);

    // =========================
    // ROBOTICS SERVO (gripper / dozzer / soccer) - AI & Robotics board only
    // Same as the old RC Car "Servo Action" and "Set Servo" blocks.
    // =========================
    const roboticsServoPins = () => [['14', '14'], ['5', '5'], ['32', '32'], ['33', '33']];

    Blockly.Blocks.botzie_servo_command = zaBlock(
        Blockly.Msg.BOTZIE_SERVO_COMMAND || 'Servo Action Pin %1 Angle %2 Command %3',
        [zaPin(roboticsServoPins), zaInput('ANGLE'), zaInput('CMD')]);

    // One block for up + down: Up command adds Change, Down command subtracts it, kept within Min..Max (smooth).
    Blockly.Blocks.botzie_servo_step = zaBlock(
        Blockly.Msg.BOTZIE_SERVO_STEP || 'Servo Step Pin %1 Start %2 Change %3 Min %4 Max %5 Up command %6 Down command %7',
        [zaPin(roboticsServoPins), zaInput('START'), zaInput('CHANGE'), zaInput('MIN'), zaInput('MAX'), zaInput('UP_CMD'), zaInput('DOWN_CMD')]);

    Blockly.Blocks.botzie_set_servo = zaBlock(
        Blockly.Msg.BOTZIE_SET_SERVO || 'Set Servo Pin %1 Angle %2',
        [zaPin(roboticsServoPins), zaInput('ANGLE')]);

    // =========================
    // AI CAMERA (ESP32-CAM) - AI & Robotics board only.
    // Camera TX -> D16, camera RX <- D17, GND - GND.
    // =========================
    Blockly.Blocks.botzie_connect_camera = zaBlock(
        Blockly.Msg.BOTZIE_CONNECT_CAMERA || 'connect AI Camera (ESP32-CAM) RX D16 TX D17',
        []);

    // =========================
    // ROBOTICS VISION (phone camera) - AI & Robotics board only.
    // The board makes its own WiFi; the app uses the phone camera.
    // =========================
    // The user types the WiFi name and password. Left blank: Robotics Vision / 12345678.
    Blockly.Blocks.botzie_connect_vision = zaBlock(
        Blockly.Msg.BOTZIE_CONNECT_VISION || 'connect Robotics Vision (phone camera) WiFi %1 password %2',
        [zaInput('SSID'), zaInput('PASSWORD')]);

    // =========================
    // VISION LITE CAMERA FIRMWARE - upload to the ESP32-CAM (use this block alone).
    // =========================
    // WiFi name / password typed by the user; left blank: Vision Lite / 12345678.
    Blockly.Blocks.botzie_camera_firmware = zaBlock(
        Blockly.Msg.BOTZIE_CAMERA_FIRMWARE || 'Vision Lite camera firmware (upload to ESP32-CAM) WiFi %1 password %2',
        [zaInput('SSID'), zaInput('PASSWORD')]);

    return Blockly;
}

module.exports = addBlocks;

/* eslint-disable func-style */
/* eslint-disable require-jsdoc */

function addBlocks (Blockly) {
    const color = '#7E57C2';
    const secondaryColour = '#5E35B1';

    // PN532 talks over the AI & IoT I2C port only (SDA A4, SCL A5); no IRQ / RESET
    // wires are needed. The pins are only shown on the block (not saved, not selectable).
    Blockly.Blocks.pn532_init = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.PN532_INIT,
                args0: [
                    {type: 'field_label', text: 'A4'},
                    {type: 'field_label', text: 'A5'}
                ],
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.pn532_isConnected = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.PN532_ISCONNECTED,
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['output_boolean']
            });
        }
    };

    Blockly.Blocks.pn532_isCardDetected = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.PN532_ISCARDDETECTED,
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['output_boolean']
            });
        }
    };

    Blockly.Blocks.pn532_uid = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.PN532_UID,
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['output_string']
            });
        }
    };

    Blockly.Blocks.pn532_uidIs = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.PN532_UIDIS,
                args0: [{
                    type: 'input_value',
                    name: 'UID'
                }],
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['output_boolean']
            });
        }
    };

    return Blockly;
}

module.exports = addBlocks;

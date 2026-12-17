/* eslint-disable func-style */
/* eslint-disable require-jsdoc */

function addToolbox () {
    return `
<category name="%{BKY_PN532_CATEGORY}" id="PN532_CATEGORY" colour="#7E57C2" secondaryColour="#5E35B1">
    <block type="pn532_init" id="pn532_init">
    </block>
    <block type="pn532_isConnected" id="pn532_isConnected"></block>
    <block type="pn532_isCardDetected" id="pn532_isCardDetected"></block>
    <block type="pn532_uid" id="pn532_uid"></block>
    <block type="pn532_uidIs" id="pn532_uidIs">
        <value name="UID">
            <shadow type="text">
                <field name="TEXT">A1 B2 C3 D4</field>
            </shadow>
        </value>
    </block>
</category>`;
}

module.exports = addToolbox;

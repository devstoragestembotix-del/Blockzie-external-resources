/* eslint-disable func-style */
/* eslint-disable require-jsdoc */

function addToolbox () {
    return `
<category name="%{BKY_RELAYMODULE_CATEGORY}" id="RELAYMODULE_CATEGORY" colour="#EF6C00" secondaryColour="#E65100">
    <block type="relaymodule_set" id="relaymodule_set">
        <field name="STATE">ON</field>
    </block>
    <block type="relaymodule_toggle" id="relaymodule_toggle">
    </block>
    <block type="relaymodule_isOn" id="relaymodule_isOn">
    </block>
    <block type="relaymodule_onFor" id="relaymodule_onFor">
        <value name="SECONDS">
            <shadow type="math_positive_number">
                <field name="NUM">1</field>
            </shadow>
        </value>
    </block>
</category>`;
}

module.exports = addToolbox;

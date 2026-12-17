/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */

function addToolbox () {
    return `
<category name="%{BKY_BOTZIE_ROBOTS_CATEGORY}" id="BOTZIE_ROBOTS_CATEGORY" colour="#FF6F00" secondaryColour="#1565C0">
    <block type="botzierobots_connect" id="botzierobots_connect">
        <field name="NAME">STEMbot</field>
    </block>
    <block type="botzierobots_action_command" id="botzierobots_action_command">
        <field name="ACTION">m1</field>
        <value name="CMD">
            <shadow type="text">
                <field name="TEXT">u</field>
            </shadow>
        </value>
    </block>
</category>`;
}

module.exports = addToolbox;

/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
function addToolbox () {
    return `
<category name="%{BKY_MAX30102_CATEGORY}" id="MAX30102_CATEGORY" colour="#E53935" secondaryColour="#C62828">
    <block type="max30102_init" id="max30102_init">
        <field name="BRIGHT">31</field>
    </block>
    <block type="max30102_measure" id="max30102_measure">
        <value name="SEC"><shadow type="math_number"><field name="NUM">5</field></shadow></value>
    </block>
    <block type="max30102_update" id="max30102_update"></block>
    <block type="max30102_fingerDetected" id="max30102_fingerDetected"></block>
    <block type="max30102_beatDetected" id="max30102_beatDetected"></block>
    <block type="max30102_value" id="max30102_value"></block>
</category>`;
}

exports = addToolbox;

/* eslint-disable func-style */
/* eslint-disable require-jsdoc */

function addToolbox () {
    return `
<category name="%{BKY_VL53L0X_CATEGORY}" id="VL53L0X_CATEGORY" colour="#5C6BC0" secondaryColour="#3949AB">
    <block type="vl53l0x_init" id="vl53l0x_init"></block>
    <block type="vl53l0x_distance" id="vl53l0x_distance">
        <field name="UNIT">MM</field>
    </block>
    <block type="vl53l0x_isCloser" id="vl53l0x_isCloser">
        <value name="CM">
            <shadow type="math_number">
                <field name="NUM">10</field>
            </shadow>
        </value>
    </block>
    <block type="vl53l0x_inRange" id="vl53l0x_inRange"></block>
</category>`;
}

module.exports = addToolbox;

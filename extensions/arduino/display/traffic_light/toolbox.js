/* eslint-disable func-style */
/* eslint-disable require-jsdoc */

function num (name, value, type = 'math_positive_number') {
    return `
        <value name="${name}">
            <shadow type="${type}">
                <field name="NUM">${value}</field>
            </shadow>
        </value>`;
}

function addToolbox () {
    return `
<category name="%{BKY_TRAFFICLIGHT_CATEGORY}" id="TRAFFICLIGHT_CATEGORY" colour="#E53935" secondaryColour="#C62828">
    <block type="trafficlight_init" id="trafficlight_init">
    </block>
    <block type="trafficlight_showOnly" id="trafficlight_showOnly">
        <field name="LIGHT">0</field>
    </block>
    <block type="trafficlight_set" id="trafficlight_set">
        <field name="LIGHT">0</field>
        <field name="STATE">ON</field>
    </block>
    <block type="trafficlight_allOff" id="trafficlight_allOff"></block>
    <block type="trafficlight_cycle" id="trafficlight_cycle">${num('RED', 3)}${num('YELLOW', 1)}${num('GREEN', 3)}
    </block>
    <block type="trafficlight_blink" id="trafficlight_blink">
        <field name="LIGHT">1</field>${num('TIMES', 3, 'math_whole_number')}
    </block>
</category>`;
}

module.exports = addToolbox;

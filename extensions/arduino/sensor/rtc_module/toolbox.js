/* eslint-disable func-style */
/* eslint-disable require-jsdoc */

function num (name, value) {
    return `
        <value name="${name}">
            <shadow type="math_whole_number">
                <field name="NUM">${value}</field>
            </shadow>
        </value>`;
}

function addToolbox () {
    return `
<category name="%{BKY_RTCMODULE_CATEGORY}" id="RTCMODULE_CATEGORY" colour="#8D6E63" secondaryColour="#6D4C41">
    <block type="rtcmodule_init" id="rtcmodule_init"></block>
    <block type="rtcmodule_setDateTime" id="rtcmodule_setDateTime">${num('YEAR', 2026)}${num('MONTH', 1)}${num('DATE', 1)}${num('HOUR', 10)}${num('MINUTE', 30)}${num('SECOND', 0)}
    </block>
    <block type="rtcmodule_get" id="rtcmodule_get">
        <field name="FIELD">HOUR</field>
    </block>
    <block type="rtcmodule_timeText" id="rtcmodule_timeText"></block>
    <block type="rtcmodule_dateText" id="rtcmodule_dateText"></block>
</category>`;
}

module.exports = addToolbox;

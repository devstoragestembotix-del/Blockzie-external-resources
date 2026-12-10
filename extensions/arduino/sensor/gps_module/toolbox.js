/* eslint-disable func-style */
/* eslint-disable require-jsdoc */

function addToolbox () {
    return `
<category name="%{BKY_GPSMODULE_CATEGORY}" id="GPSMODULE_CATEGORY" colour="#43A047" secondaryColour="#2E7D32">
    <block type="gpsmodule_init" id="gpsmodule_init"></block>
    <block type="gpsmodule_update" id="gpsmodule_update"></block>
    <block type="gpsmodule_isUpdated" id="gpsmodule_isUpdated"></block>
    <block type="gpsmodule_location" id="gpsmodule_location">
        <field name="AXIS">LAT</field>
    </block>
    <block type="gpsmodule_info" id="gpsmodule_info">
        <field name="INFO">SAT</field>
    </block>
    <block type="gpsmodule_mapsLink" id="gpsmodule_mapsLink"></block>
</category>`;
}

module.exports = addToolbox;

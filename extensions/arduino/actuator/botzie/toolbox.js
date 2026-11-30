/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */

// Zappie servo / LED matrix blocks are shown only when the Zappie device is selected.
function botzieToolboxIsZappie () {
    try {
        if (typeof window === 'undefined') return false;
        const B = window.Blockly;
        if (B && typeof B.botzieMotorKitKey === 'function' && B.botzieMotorKitKey() === 'zappie') {
            return true;
        }
        if (typeof document !== 'undefined') {
            // The selected device name is shown in the menu bar (e.g. "Zappie").
            const els = document.querySelectorAll('button, span, div, p, label, a');
            for (let i = 0; i < els.length; i++) {
                const el = els[i];
                if (el.children && el.children.length > 4) continue;
                const text = (el.textContent || '').trim();
                if (/^zappie(\s+kit)?$/i.test(text)) return true;
            }
        }
        const ids = [];
        const w = window;
        if (w.Blockzie) ids.push(w.Blockzie.deviceId, w.Blockzie.deviceType);
        if (w.openBlock) ids.push(w.openBlock.deviceId, w.openBlock.deviceType);
        if (w.vm && w.vm.runtime) ids.push(w.vm.runtime.deviceId, w.vm.runtime.deviceType, w.vm.runtime._deviceId);
        if (w.store && typeof w.store.getState === 'function') {
            const st = w.store.getState();
            const dev = st && (st.device || (st.scratchGui && st.scratchGui.device));
            if (dev) ids.push(dev.deviceId, dev.id, dev.type);
        }
        return ids.filter(Boolean).some((v) => /zappie/i.test(String(v)));
    } catch (e) {
        return false;
    }
}

function addToolbox () {
    // ----- Zappie Attachments category (only for Zappie) -----
    const zNum = (name, v) => `
    <value name="${name}"><shadow type="math_number"><field name="NUM">${v}</field></shadow></value>`;
    const zCmd = (v) => `
    <value name="CMD"><shadow type="text"><field name="TEXT">${v}</field></shadow></value>`;
    const zLabel = (text) => `
  <label text="${text}"></label>`;
    const zAngle = (pin, angle, cmd) => `
  <block type="botzie_za_servo_angle">
    <field name="PIN">${pin}</field>${zNum('ANGLE', angle)}${zCmd(cmd)}
  </block>`;
    const zStep = (change, cmd) => `
  <block type="botzie_za_servo_step">
    <field name="PIN">12</field>${zNum('START', 90)}${zNum('CHANGE', change)}${zNum('MIN', 0)}${zNum('MAX', 90)}${zCmd(cmd)}
  </block>`;
    const zSpin = (dir, cmd) => `
  <block type="botzie_za_servo_360">
    <field name="PIN">12</field>
    <field name="DIR">${dir}</field>${zNum('SPEED', 20)}${zNum('TIME', 150)}${zCmd(cmd)}
  </block>`;
    const zPattern = (pattern, secs, cmd) => `
  <block type="botzie_za_matrix_pattern">
    <field name="PATTERN">${pattern}</field>${zNum('TIME', secs)}${zCmd(cmd)}
  </block>`;
    const heart = '011011011111111111111011111000111000001000';

    // One block of each kind. The heading tells which attachment uses it.
    const zappieCategory = `
<category name="%{BKY_BOTZIE_ZAPPIE_CATEGORY}" id="BOTZIE_ZAPPIE_CATEGORY" colour="#FF6F00" secondaryColour="#1565C0">${
    zLabel('Gripper - servo goes to an angle')}${
    zAngle(12, 90, 'a')}${
    zLabel('Dozzer - servo up / down in steps')}${
    zStep(10, 'a')}${
    zLabel('Forklift - 360 servo up / down')}${
    zSpin('UP', 'b')}${
    zLabel('LED Matrix / Soccer goal light')}${
    zPattern(heart, 3, 'b')}
</category>`;

    // ESP32: native WiFi. AI & IoT / Nano: ESP-01 on D13/D2 (same as iotWifi).
    const wifiBlock = `
  <block type="botzie_connect_wifi" id="botzie_connect_wifi">
    <field name="MODE">AP</field>
    <value name="SSID">
      <shadow type="text">
        <field name="TEXT">Botzie</field>
      </shadow>
    </value>
    <value name="PASSWORD">
      <shadow type="text">
        <field name="TEXT">12345678</field>
      </shadow>
    </value>
  </block>`;

    return `
<category name="%{BKY_BOTZIE_CATEGORY}" id="BOTZIE_CATEGORY" colour="#FF6F00" secondaryColour="#1565C0">
  <block type="botzie_setup" id="botzie_setup"></block>
  <block type="botzie_motor_setup" id="botzie_motor_setup"></block>
  <block type="botzie_connect_bluetooth" id="botzie_connect_bluetooth">
    <field name="MODE">BLE</field>
    <value name="NAME">
      <shadow type="text">
        <field name="TEXT">Botzie</field>
      </shadow>
    </value>
  </block>${wifiBlock}
  <block type="botzie_action_command" id="botzie_action_command">
    <field name="ACTION">forward</field>
    <value name="CMD">
      <shadow type="text">
        <field name="TEXT">u</field>
      </shadow>
    </value>
  </block>
</category>${botzieToolboxIsZappie() ? zappieCategory : ''}`;
}

module.exports = addToolbox;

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

// Robotics servo / vision blocks are shown for the AI & Robotics board and the plain ESP32 device (same board).
function botzieToolboxIsRobotics () {
    try {
        if (typeof window === 'undefined') return false;
        if (botzieToolboxIsZappie()) return false;
        const B = window.Blockly;
        if (B && typeof B.botzieMotorKitKey === 'function') {
            const key = B.botzieMotorKitKey();
            if (key === 'intermediatekit' || key === 'esp32') return true;
            if (key === 'nano' || key === 'zappie') return false;
        }
        if (typeof document !== 'undefined') {
            const els = document.querySelectorAll('button, span, div, p, label, a');
            let sawEsp32 = false;
            let sawOtherKit = false;
            for (let i = 0; i < els.length; i++) {
                const el = els[i];
                if (el.children && el.children.length > 4) continue;
                const text = (el.textContent || '').trim();
                if (/^ai\s*&\s*robotics(\s+kit)?$/i.test(text)) return true;
                if (/^ai\s*&\s*iot(\s+kit)?$/i.test(text)) sawOtherKit = true;
                // The plain ESP32 device is the same AI & Robotics board.
                if (/^esp32$/i.test(text)) sawEsp32 = true;
            }
            if (sawEsp32 && !sawOtherKit) return true;
        }
        const ids = [];
        const w = window;
        if (w.Blockzie) ids.push(w.Blockzie.deviceId, w.Blockzie.deviceType);
        if (w.openBlock) ids.push(w.openBlock.deviceId, w.openBlock.deviceType);
        if (w.vm && w.vm.runtime) ids.push(w.vm.runtime.deviceId, w.vm.runtime.deviceType, w.vm.runtime._deviceId);
        return ids.filter(Boolean).some((v) => /intermediatekit|arduinoesp32|esp32/i.test(String(v)));
    } catch (e) {
        return false;
    }
}

function addToolbox () {
    const roboticsServoCategory = `
<category name="%{BKY_BOTZIE_ROBOTICS_SERVO_CATEGORY}" id="BOTZIE_ROBOTICS_SERVO_CATEGORY" colour="#FF6F00" secondaryColour="#1565C0">
  <label text="Gripper / Dozzer / Soccer - servo up / down in steps"></label>
  <block type="botzie_servo_step">
    <field name="PIN">14</field>
    <value name="START"><shadow type="math_number"><field name="NUM">90</field></shadow></value>
    <value name="CHANGE"><shadow type="math_number"><field name="NUM">10</field></shadow></value>
    <value name="MIN"><shadow type="math_number"><field name="NUM">0</field></shadow></value>
    <value name="MAX"><shadow type="math_number"><field name="NUM">90</field></shadow></value>
    <value name="UP_CMD"><shadow type="text"><field name="TEXT">a</field></shadow></value>
    <value name="DOWN_CMD"><shadow type="text"><field name="TEXT">b</field></shadow></value>
  </block>
</category>`;
    // botzie_servo_command / botzie_set_servo (jump to angle) are kept in blocks.js + generator.js
    // only so old projects still load; they are no longer shown in the toolbox.

    // ----- Zappie Attachments category (only for Zappie) -----
    const zNum = (name, v) => `
    <value name="${name}"><shadow type="math_number"><field name="NUM">${v}</field></shadow></value>`;
    const zCmd = (v) => `
    <value name="CMD"><shadow type="text"><field name="TEXT">${v}</field></shadow></value>`;
    const zLabel = (text) => `
  <label text="${text}"></label>`;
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
    zLabel('Gripper / Dozzer - servo up / down in steps')}${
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

    // ----- Botzie Vision category (AI & Robotics only) -----
    // Each heading says when to use the block and which board to upload it to.
    const visionCategory = `
<category name="%{BKY_BOTZIE_VISION_CATEGORY}" id="BOTZIE_VISION_CATEGORY" colour="#FF6F00" secondaryColour="#1565C0">
  <label text="1. Phone camera (Robotics Vision) - upload to the car"></label>
  <block type="botzie_connect_vision" id="botzie_connect_vision">
    <value name="SSID">
      <shadow type="text">
        <field name="TEXT"></field>
      </shadow>
    </value>
    <value name="PASSWORD">
      <shadow type="text">
        <field name="TEXT"></field>
      </shadow>
    </value>
  </block>
  <label text="2. ESP32-CAM (Vision Lite) - upload to the car"></label>
  <block type="botzie_connect_camera" id="botzie_connect_camera"></block>
  <label text="3. ESP32-CAM (Vision Lite) - upload to the camera, use this block alone"></label>
  <block type="botzie_camera_firmware" id="botzie_camera_firmware">
    <value name="SSID">
      <shadow type="text">
        <field name="TEXT"></field>
      </shadow>
    </value>
    <value name="PASSWORD">
      <shadow type="text">
        <field name="TEXT"></field>
      </shadow>
    </value>
  </block>
</category>`;

    return `
<category name="%{BKY_BOTZIE_CATEGORY}" id="BOTZIE_CATEGORY" colour="#FF6F00" secondaryColour="#1565C0">
  <label text="Setup"></label>
  <block type="botzie_setup" id="botzie_setup"></block>
  <block type="botzie_motor_setup" id="botzie_motor_setup"></block>
  <label text="Connect to the Botzie app (choose one)"></label>
  <block type="botzie_connect_bluetooth" id="botzie_connect_bluetooth">
    <field name="MODE">BLE</field>
    <value name="NAME">
      <shadow type="text">
        <field name="TEXT">Botzie</field>
      </shadow>
    </value>
  </block>${wifiBlock}
  <label text="App button command"></label>
  <block type="botzie_action_command" id="botzie_action_command">
    <field name="ACTION">forward</field>
    <value name="CMD">
      <shadow type="text">
        <field name="TEXT">u</field>
      </shadow>
    </value>
  </block>
</category>${botzieToolboxIsRobotics() ? visionCategory : ''}${botzieToolboxIsZappie() ? zappieCategory : ''}${botzieToolboxIsRobotics() ? roboticsServoCategory : ''}`;
}

module.exports = addToolbox;

/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */

const ZAPPIE_KIT_IDS = ['zappie', 'zappiekit_arduinosp32', 'zappiekit'];
const ESP32_KIT_IDS = ['zappie', 'arduinoesp32', 'intermediatekit', 'esp32'];
const NANO_KIT_IDS = ['arduinonano', 'iotaikit', 'iotaikitnew', 'arduinonano_arduinouno'];

// MX1508 DC motors — Zappie / AI & Robotics (INA1=27, INB1=25, INA2=26, INB2=32)
const MX1508_ESP32_PROFILE = {
    LEFT_A: 27,
    LEFT_B: 25,
    RIGHT_A: 26,
    RIGHT_B: 32,
    TRIG: 17,
    ECHO: 16,
    LINE_LEFT: 35,
    LINE_RIGHT: 34,
    BUZZER: 4,
    OBSTACLE_CM: 20
};

const ROBOTICS_4WD_ESP32_PROFILE = {
    // Front = M4/M3. Forward = M4:13, M3:12, M1:23, M2:27 HIGH
    // DriveSide(A, B, forward) -> B pin HIGH, so B = forward pin
    FL1: 2,
    FL2: 13,
    FR1: 18,
    FR2: 12,
    BL1: 15,
    BL2: 23,
    BR1: 19,
    BR2: 27,
    LEFT_A: 15,
    LEFT_B: 23,
    RIGHT_A: 19,
    RIGHT_B: 27,
    TRIG: 17,
    ECHO: 16,
    LINE_LEFT: 35,
    LINE_RIGHT: 34,
    BUZZER: 4,
    OBSTACLE_CM: 20
};

const BOTZIE_ESP32_PROFILES = {
    zappie: Object.assign({}, MX1508_ESP32_PROFILE),
    intermediatekit: Object.assign({}, ROBOTICS_4WD_ESP32_PROFILE),
    esp32: Object.assign({}, ROBOTICS_4WD_ESP32_PROFILE),
    default: {
        LEFT_A: 15,
        LEFT_B: 23,
        RIGHT_A: 19,
        RIGHT_B: 27,
        TRIG: 16,
        ECHO: 17,
        LINE_LEFT: 32,
        LINE_RIGHT: 33,
        BUZZER: 25,
        OBSTACLE_CM: 20
    }
};

const BOTZIE_NANO_PROFILES = {
    iotaikit: {
        FL_A: 'A0',
        FL_B: 3,
        FR_A: 'A1',
        FR_B: 5,
        BL_A: 'A2',
        BL_B: 6,
        BR_A: 'A3',
        BR_B: 9,
        LEFT_IN1: 'A0',
        LEFT_IN2: 3,
        LEFT_EN: 3,
        RIGHT_IN1: 'A1',
        RIGHT_IN2: 5,
        RIGHT_EN: 5,
        BT_RX: 2,
        BT_TX: 13,
        ESP_RX: 13,
        ESP_TX: 2,
        TRIG: 12,
        ECHO: 8,
        LINE_LEFT: 'A6',
        LINE_RIGHT: 'A7',
        BUZZER: 4,
        OBSTACLE_CM: 20
    },
    default: {
        FL_A: 'A0',
        FL_B: 3,
        FR_A: 'A1',
        FR_B: 5,
        BL_A: 'A2',
        BL_B: 6,
        BR_A: 'A3',
        BR_B: 9,
        LEFT_IN1: 'A0',
        LEFT_IN2: 3,
        LEFT_EN: 3,
        RIGHT_IN1: 'A1',
        RIGHT_IN2: 5,
        RIGHT_EN: 5,
        BT_RX: 2,
        BT_TX: 13,
        ESP_RX: 13,
        ESP_TX: 2,
        TRIG: 12,
        ECHO: 8,
        LINE_LEFT: 'A6',
        LINE_RIGHT: 'A7',
        BUZZER: 4,
        OBSTACLE_CM: 20
    }
};


// Motor Setup block: M1..M4 -> pin pair per kit.
// pins[0] = default forward pin, pins[1] = default backward pin.
// User can swap them in the block to reverse a wheel.
const BOTZIE_MOTOR_SETUP_MAP = {
    zappie: {
        M1: { pins: ['27', '25'], fwd: ['BOTZIE_LEFT_A'], bwd: ['BOTZIE_LEFT_B'] },
        M2: { pins: ['26', '32'], fwd: ['BOTZIE_RIGHT_A'], bwd: ['BOTZIE_RIGHT_B'] }
    },
    // ESP32 = same AI & Robotics board: same 4 motors as intermediatekit.
    esp32: {
        M1: { pins: ['23', '15'], fwd: ['BOTZIE_MOTOR_BL2', 'BOTZIE_LEFT_B'], bwd: ['BOTZIE_MOTOR_BL1', 'BOTZIE_LEFT_A'] },
        M2: { pins: ['27', '19'], fwd: ['BOTZIE_MOTOR_BR2', 'BOTZIE_RIGHT_B'], bwd: ['BOTZIE_MOTOR_BR1', 'BOTZIE_RIGHT_A'] },
        M3: { pins: ['12', '18'], fwd: ['BOTZIE_MOTOR_FR2'], bwd: ['BOTZIE_MOTOR_FR1'] },
        M4: { pins: ['13', '2'], fwd: ['BOTZIE_MOTOR_FL2'], bwd: ['BOTZIE_MOTOR_FL1'] }
    },
    intermediatekit: {
        M1: { pins: ['23', '15'], fwd: ['BOTZIE_MOTOR_BL2', 'BOTZIE_LEFT_B'], bwd: ['BOTZIE_MOTOR_BL1', 'BOTZIE_LEFT_A'] },
        M2: { pins: ['27', '19'], fwd: ['BOTZIE_MOTOR_BR2', 'BOTZIE_RIGHT_B'], bwd: ['BOTZIE_MOTOR_BR1', 'BOTZIE_RIGHT_A'] },
        M3: { pins: ['12', '18'], fwd: ['BOTZIE_MOTOR_FR2'], bwd: ['BOTZIE_MOTOR_FR1'] },
        M4: { pins: ['13', '2'], fwd: ['BOTZIE_MOTOR_FL2'], bwd: ['BOTZIE_MOTOR_FL1'] }
    },
    nano: {
        M1: { pins: ['6', 'A2'], fwd: ['BOTZIE_BL_B'], bwd: ['BOTZIE_BL_A'] },
        M2: { pins: ['9', 'A3'], fwd: ['BOTZIE_BR_B'], bwd: ['BOTZIE_BR_A'] },
        M3: { pins: ['5', 'A1'], fwd: ['BOTZIE_FR_B'], bwd: ['BOTZIE_FR_A'] },
        M4: { pins: ['3', 'A0'], fwd: ['BOTZIE_FL_B'], bwd: ['BOTZIE_FL_A'] }
    }
};

function botzieDeviceIdMatchesList (deviceId, ids) {
    const id = String(deviceId || '').toLowerCase();
    if (!id) {
        return false;
    }
    return ids.some((kitId) => id === kitId || id.includes(kitId));
}

function botzieGetDeviceIdFromGlobals () {
    const parts = [];
    try {
        if (typeof window === 'undefined') {
            return '';
        }
        const w = window;
        if (w.Blockzie) {
            parts.push(w.Blockzie.deviceId, w.Blockzie.deviceType);
            if (w.Blockzie.device) {
                parts.push(w.Blockzie.device.deviceId, w.Blockzie.device.id, w.Blockzie.device.type);
            }
        }
        if (w.openBlock) {
            parts.push(w.openBlock.deviceId, w.openBlock.deviceType);
        }
        if (w.vm && w.vm.runtime) {
            const rt = w.vm.runtime;
            parts.push(rt.deviceId, rt.deviceType, rt._deviceId);
            if (rt.device) {
                parts.push(rt.device.deviceId, rt.device.id, rt.device.type);
            }
        }
        if (w.store && typeof w.store.getState === 'function') {
            const state = w.store.getState();
            const device = (state && (state.device ||
                (state.gui && state.gui.device) ||
                (state.scratchGui && state.scratchGui.device))) || null;
            if (device) {
                parts.push(device.deviceId, device.id, device.type, device.name);
            }
        }
    } catch (e) {
        // ignore
    }
    return parts.filter(Boolean).map((v) => String(v).toLowerCase()).join(' ');
}

function botzieGetUIDeviceLabel () {
    if (typeof document === 'undefined') {
        return '';
    }
    try {
        const els = document.querySelectorAll('button, span, div, p, label, a');
        let sawEsp32 = false;
        let sawNano = false;
        for (let i = 0; i < els.length; i++) {
            const el = els[i];
            if (el.children && el.children.length > 4) {
                continue;
            }
            const text = (el.textContent || '').trim();
            if (/^zappie(\s+kit)?$/i.test(text)) {
                return 'zappie';
            }
            if (/^ai\s*&\s*robotics(\s+kit)?$/i.test(text)) {
                return 'intermediatekit';
            }
            if (/^ai\s*&\s*iot(\s+kit)?$/i.test(text)) {
                return 'iotaikit';
            }
            if (/^esp32$/i.test(text)) {
                sawEsp32 = true;
            }
            if (/^(arduino\s*)?nano$/i.test(text)) {
                sawNano = true;
            }
        }
        // Plain "ESP32" device in the menu bar (checked last so a kit name wins).
        if (sawEsp32) {
            return 'esp32';
        }
        // Plain "Arduino Nano" device = the same AI & IoT board.
        if (sawNano) {
            return 'nano';
        }
    } catch (e) {
        // ignore
    }
    return '';
}

function botzieGetWorkspaceDeviceId (Blockly) {
    try {
        const ws = Blockly.getMainWorkspace && Blockly.getMainWorkspace();
        if (ws) {
            const fromWs = String(
                ws.deviceId || ws.deviceType ||
                (typeof ws.getDeviceId === 'function' ? ws.getDeviceId() : '') ||
                (ws.options && (ws.options.deviceId || ws.options.deviceType)) ||
                (ws.device && (ws.device.deviceId || ws.device.id || ws.device.type)) ||
                (ws.target && (ws.target.deviceId || ws.target.id)) ||
                ''
            ).toLowerCase();
            if (fromWs) {
                return fromWs;
            }
        }
        if (typeof Blockly !== 'undefined') {
            const fromBlockly = String(
                (Blockly.Device && (Blockly.Device.deviceId || Blockly.Device.id)) ||
                Blockly.deviceId ||
                ''
            ).toLowerCase();
            if (fromBlockly) {
                return fromBlockly;
            }
        }
        const fromGlobals = botzieGetDeviceIdFromGlobals();
        if (fromGlobals) {
            return fromGlobals;
        }
    } catch (e) {
        return '';
    }
    return '';
}

function botzieIsZappieKit (Blockly) {
    const uiLabel = botzieGetUIDeviceLabel();
    if (uiLabel === 'intermediatekit' || uiLabel === 'iotaikit' || uiLabel === 'nano' || uiLabel === 'esp32') {
        return false;
    }
    if (uiLabel === 'zappie') {
        return true;
    }
    const deviceId = botzieGetWorkspaceDeviceId(Blockly);
    if (deviceId) {
        if (deviceId.includes('zappiekit') ||
            botzieDeviceIdMatchesList(deviceId, ZAPPIE_KIT_IDS)) {
            return true;
        }
        if (/\bzappie\b/.test(deviceId)) {
            return true;
        }
    }
    return false;
}

function botzieIsIntermediateKit (Blockly) {
    const uiLabel = botzieGetUIDeviceLabel();
    if (uiLabel === 'intermediatekit' || uiLabel === 'esp32') {
        return true;
    }
    if (uiLabel === 'zappie' || uiLabel === 'iotaikit' || uiLabel === 'nano') {
        return false;
    }
    const deviceId = botzieGetWorkspaceDeviceId(Blockly);
    if (deviceId.includes('zappie') || botzieDeviceIdMatchesList(deviceId, NANO_KIT_IDS)) {
        return false;
    }
    // The plain ESP32 device is the same AI & Robotics board: same blocks and pins.
    return deviceId.includes('intermediatekit') || deviceId.includes('intermediate') ||
        deviceId.includes('esp32');
}

function botzieIsIotAiKit (Blockly) {
    const uiLabel = botzieGetUIDeviceLabel();
    if (uiLabel === 'iotaikit' || uiLabel === 'nano') {
        return true;
    }
    if (uiLabel === 'zappie' || uiLabel === 'intermediatekit' || uiLabel === 'esp32') {
        return false;
    }
    // The plain Arduino Nano device is the same AI & IoT board: same blocks and pins.
    const deviceId = botzieGetWorkspaceDeviceId(Blockly);
    return deviceId.includes('iotaikit') || botzieDeviceIdMatchesList(deviceId, NANO_KIT_IDS);
}

function isEsp32Kit (Blockly) {
    if (botzieIsZappieKit(Blockly) || botzieIsIntermediateKit(Blockly)) {
        return true;
    }
    const deviceId = botzieGetWorkspaceDeviceId(Blockly);
    if (botzieDeviceIdMatchesList(deviceId, ESP32_KIT_IDS)) {
        return true;
    }
    if (botzieDeviceIdMatchesList(deviceId, NANO_KIT_IDS) || botzieIsIotAiKit(Blockly)) {
        return false;
    }
    return true;
}

function getKitProfileKey (Blockly) {
    if (botzieIsZappieKit(Blockly)) {
        return 'zappie';
    }
    if (botzieIsIntermediateKit(Blockly)) {
        return 'intermediatekit';
    }
    if (botzieIsIotAiKit(Blockly)) {
        return 'iotaikit';
    }
    const deviceId = botzieGetWorkspaceDeviceId(Blockly);
    if (botzieDeviceIdMatchesList(deviceId, ['zappie'])) {
        return 'zappie';
    }
    if (botzieDeviceIdMatchesList(deviceId, ['intermediatekit', 'arduinoesp32', 'esp32'])) {
        return 'intermediatekit';
    }
    if (botzieDeviceIdMatchesList(deviceId, NANO_KIT_IDS)) {
        return 'iotaikit';
    }
    return 'default';
}

function resolveBotzieProfile (Blockly) {
    const profiles = isEsp32Kit(Blockly) ? BOTZIE_ESP32_PROFILES : BOTZIE_NANO_PROFILES;
    const key = getKitProfileKey(Blockly);
    return profiles[key] || profiles.default;
}

function botzieMotorKitKey (Blockly) {
    if (!isEsp32Kit(Blockly)) {
        return 'nano';
    }
    const key = getKitProfileKey(Blockly);
    if (key === 'zappie' || key === 'intermediatekit') {
        return key;
    }
    return 'esp32';
}

function kitFlagDefines (Blockly) {
    if (botzieIsIotAiKit(Blockly)) {
        return '#define BOTZIE_KIT_IOT 1\n';
    }
    if (botzieIsIntermediateKit(Blockly)) {
        return '#define BOTZIE_KIT_ROBOTICS 1\n';
    }
    if (botzieIsZappieKit(Blockly)) {
        return '#define BOTZIE_KIT_ZAPPIE 1\n';
    }
    return '';
}

function buildEsp32PinDefines (profile, Blockly) {
    const flags = kitFlagDefines(Blockly);
    const roboticsPins = profile.FL1 != null ? `
#define BOTZIE_MOTOR_FL1 ${profile.FL1}
#define BOTZIE_MOTOR_FL2 ${profile.FL2}
#define BOTZIE_MOTOR_FR1 ${profile.FR1}
#define BOTZIE_MOTOR_FR2 ${profile.FR2}
#define BOTZIE_MOTOR_BL1 ${profile.BL1}
#define BOTZIE_MOTOR_BL2 ${profile.BL2}
#define BOTZIE_MOTOR_BR1 ${profile.BR1}
#define BOTZIE_MOTOR_BR2 ${profile.BR2}
` : '';
    return `${flags}${roboticsPins}
#define BOTZIE_LEFT_A ${profile.LEFT_A}
#define BOTZIE_LEFT_B ${profile.LEFT_B}
#define BOTZIE_RIGHT_A ${profile.RIGHT_A}
#define BOTZIE_RIGHT_B ${profile.RIGHT_B}
#define BOTZIE_TRIG_PIN ${profile.TRIG}
#define BOTZIE_ECHO_PIN ${profile.ECHO}
#define BOTZIE_LINE_LEFT_PIN ${profile.LINE_LEFT}
#define BOTZIE_LINE_RIGHT_PIN ${profile.LINE_RIGHT}
#define BOTZIE_BUZZER_PIN ${profile.BUZZER}
#define BOTZIE_OBSTACLE_CM ${profile.OBSTACLE_CM}
#define BOTZIE_FRAME_START "$$$$"
#define BOTZIE_FRAME_END "####"
`;
}

function buildNanoPinDefines (profile, Blockly) {
    const flags = kitFlagDefines(Blockly);
    const iotPins = botzieIsIotAiKit(Blockly) ? `
#define BOTZIE_DHT_PIN 4
#define BOTZIE_IOT_LED_D10 10
#define BOTZIE_IOT_LED_D7 7
#define BOTZIE_IOT_LED_D5 8
#define BOTZIE_IOT_LED_D6 12
#define BOTZIE_IOT_LED_D11 11
` : '';
    const flA = profile.FL_A != null ? profile.FL_A : profile.LEFT_IN1;
    const flB = profile.FL_B != null ? profile.FL_B : profile.LEFT_IN2;
    const frA = profile.FR_A != null ? profile.FR_A : profile.RIGHT_IN1;
    const frB = profile.FR_B != null ? profile.FR_B : profile.RIGHT_IN2;
    const blA = profile.BL_A != null ? profile.BL_A : flA;
    const blB = profile.BL_B != null ? profile.BL_B : flB;
    const brA = profile.BR_A != null ? profile.BR_A : frA;
    const brB = profile.BR_B != null ? profile.BR_B : frB;
    return `${flags}${iotPins}
#define BOTZIE_FL_A ${flA}
#define BOTZIE_FL_B ${flB}
#define BOTZIE_FR_A ${frA}
#define BOTZIE_FR_B ${frB}
#define BOTZIE_BL_A ${blA}
#define BOTZIE_BL_B ${blB}
#define BOTZIE_BR_A ${brA}
#define BOTZIE_BR_B ${brB}
#define BOTZIE_LEFT_IN1 ${profile.LEFT_IN1}
#define BOTZIE_LEFT_IN2 ${profile.LEFT_IN2}
#define BOTZIE_LEFT_EN ${profile.LEFT_EN}
#define BOTZIE_RIGHT_IN1 ${profile.RIGHT_IN1}
#define BOTZIE_RIGHT_IN2 ${profile.RIGHT_IN2}
#define BOTZIE_RIGHT_EN ${profile.RIGHT_EN}
#define BOTZIE_BT_RX ${profile.BT_RX}
#define BOTZIE_BT_TX ${profile.BT_TX}
#define BOTZIE_ESP_RX_PIN ${profile.ESP_RX}
#define BOTZIE_ESP_TX_PIN ${profile.ESP_TX}
#define BOTZIE_TRIG_PIN ${profile.TRIG}
#define BOTZIE_ECHO_PIN ${profile.ECHO}
#define BOTZIE_LINE_LEFT_PIN ${profile.LINE_LEFT}
#define BOTZIE_LINE_RIGHT_PIN ${profile.LINE_RIGHT}
#define BOTZIE_BUZZER_PIN ${profile.BUZZER}
#define BOTZIE_OBSTACLE_CM ${profile.OBSTACLE_CM}
#define BOTZIE_FRAME_START "$$$$"
#define BOTZIE_FRAME_END "####"
`;
}

const BOTZIE_BLE_SERVICE_UUID = 'd804b643-6ce7-4e81-9f8a-ce0f699085eb';
const BOTZIE_BLE_COMMAND_UUID = 'c8659211-af91-4ad3-a995-a58d6fd26145';
const BOTZIE_BLE_HW_VERSION_UUID = 'c8659212-af91-4ad3-a995-a58d6fd26145';

// Vision Lite camera firmware for the ESP32-CAM (AI Thinker). Same as esp32webcamlatest.ino,
// ported to the ESP32 1.0.6 core Blockzie uses (old camera driver: no grab_mode /
// fb_location, jpg2rgb565 built on esp_jpg_decode). Made by the "Vision Lite camera
// firmware" block, which must be used alone and uploaded to the ESP32-CAM.
const BOTZIE_VISION_LITE_FIRMWARE = "/*\n * webcam.ino â€” ESP32-CAM (AI Thinker) universal AP firmware\n *\n *   - Port 80  = control / color / ping / jpg\n *   - Port 81  = MJPEG stream (dedicated FreeRTOS task)\n *   - Color Tracking: /color?c=red|green|blue&run=1\n *       → cam pan/tilt chases the blob; car steers that direction\n *   - Line Follower: /line?run=1 -> AICORE logic (Otsu + 3 scanlines -> $$$$ BL,e1,e2,e3 ####)\n *   - UART2 @ 115200 on GPIO3/1 â†’ motor board\n *     V+pwm+move | D,left,right | P,panPin,pan,tiltPin,tilt | $$$$ BL,e1,e2,e3 #### | <STOP>\n *\n * SoftAP: change AP_SSID / AP_PASSWORD freely. App uses IP only.\n * Default IP 192.168.4.1\n *\n * Pair with roboticscar.ino on the motor ESP32.\n */\n\n #include \"esp_camera.h\"\n #include \"img_converters.h\"\n #include <WiFi.h>\n #include <WebServer.h>\n #include <string.h>\n #include <math.h>\n \n // Arduino auto-prototypes need these types BEFORE any function bodies.\n enum ColorTarget : uint8_t { COLOR_NONE = 0, COLOR_RED = 1, COLOR_GREEN = 2, COLOR_BLUE = 3 };\n enum LineVisionState : uint8_t {\n   LINE_VISION_IDLE = 0,\n   LINE_VISION_TRACKING,\n   LINE_VISION_SEARCHING,\n   LINE_VISION_NO_LINE_AHEAD,\n   LINE_VISION_CAMERA_BUSY,\n   LINE_VISION_CAPTURE_FAILED,\n   LINE_VISION_DECODE_FAILED\n };\n\n // Must sit above every function. The IDE prototypes aicoreScanRow() before\n // the first function body, and that prototype needs this type already.\n struct AicoreScan {\n   int error;      // 999 unless this row is a stripe of the selected colour\n   bool opposite;  // the other colour is the stripe\n };\n#if !defined(ESP_ARDUINO_VERSION_MAJOR)\n// ---- ESP32 core 1.0.x: jpg2rgb565() is missing, so decode with esp_jpg_decode ----\n#include \"esp_jpg_decode.h\"\nstruct CamRgb565Dec { const uint8_t* in; size_t len; uint8_t* out; uint16_t w; uint16_t h; };\nstatic size_t camJpgRead(void* arg, size_t index, uint8_t* buf, size_t len) {\n  CamRgb565Dec* d = (CamRgb565Dec*)arg;\n  if (index >= d->len) return 0;\n  if (index + len > d->len) len = d->len - index;\n  if (buf) memcpy(buf, d->in + index, len);\n  return len;\n}\nstatic bool camJpgWrite(void* arg, uint16_t x, uint16_t y, uint16_t w, uint16_t h, uint8_t* data) {\n  CamRgb565Dec* d = (CamRgb565Dec*)arg;\n  if (!data) {                       // start (x = y = 0: w / h = output size) or end\n    if (x == 0 && y == 0) { d->w = w; d->h = h; }\n    return true;\n  }\n  for (uint16_t iy = 0; iy < h; iy++) {\n    for (uint16_t ix = 0; ix < w; ix++) {\n      uint16_t ox = x + ix, oy = y + iy;\n      uint8_t r = data[0], g = data[1], b = data[2];\n      data += 3;\n      if (ox >= d->w || oy >= d->h) continue;\n      uint16_t px = ((r & 0xF8) << 8) | ((g & 0xFC) << 3) | (b >> 3);\n      size_t i = ((size_t)oy * d->w + ox) * 2;\n      d->out[i] = px & 0xFF;\n      d->out[i + 1] = px >> 8;\n    }\n  }\n  return true;\n}\nstatic bool jpg2rgb565(const uint8_t* src, size_t len, uint8_t* out, jpg_scale_t scale) {\n  CamRgb565Dec d = { src, len, out, 0, 0 };\n  return esp_jpg_decode(len, scale, camJpgRead, camJpgWrite, &d) == ESP_OK;\n}\n#endif\n \n // ---- AICORE line follower (ported from V1_AICORE_LF / LineFollowerModule) ----\n// Camera = GRAYSCALE QQVGA 160x120. Otsu and the three scanlines use only the\n// lower-centre window, so the horizon and the sides of the frame are ignored.\n// Each scanline reports (average x of line pixels - 80), or 999 when that row\n// has no line pixels. The car does the PD steering.\n#define CL_IMAGE_W          160\n#define CL_IMAGE_H          120\n#define CL_CENTER_X         80\n#define CL_MAX_ERROR        50      // half window; only scales the 0-100 % value shown in the app\n#define CL_PROCESS_MS       20\n#define AICORE_SCANLINE_1   78\n#define AICORE_SCANLINE_2   96\n#define AICORE_SCANLINE_3   112\n#define AICORE_X_MIN        30\n#define AICORE_X_MAX        130     // exclusive — centre band only (+-50 px around x=80)\n#define AICORE_OTSU_Y0      70\n#define AICORE_OTSU_Y1      120\n\n// Difference between the mean of the bright class and the dark class at the Otsu split.\n// Small = the window is one flat surface, i.e. no line in view (Otsu would just split noise).\nvolatile int lastLineContrast = 0;\n\nint aicoreOtsuThreshold(const uint8_t* buf, int width, int height) {\n  int hist[256] = {0};\n  int total = 0;\n  int y0 = AICORE_OTSU_Y0;\n  int y1 = AICORE_OTSU_Y1;\n  if (y1 > height) y1 = height;\n  for (int y = y0; y < y1; y++) {\n    const uint8_t* row = buf + y * width;\n    for (int x = AICORE_X_MIN; x < AICORE_X_MAX; x++) {\n      hist[row[x]]++;\n      total++;\n    }\n  }\n  lastLineContrast = 0;\n  if (total < 16) return 80;\n\n   float sum = 0;\n   for (int i = 0; i < 256; i++) sum += (float)i * hist[i];\n\n   float sumB = 0, wB = 0, wF = 0, maxVar = 0;\n   float bestSep = 0;\n   int bestT = 80;\n   for (int t = 0; t < 256; t++) {\n     wB += hist[t];\n     if (wB == 0) continue;\n     wF = total - wB;\n     if (wF == 0) break;\n     sumB += (float)t * hist[t];\n     float mB = sumB / wB;\n     float mF = (sum - sumB) / wF;\n     float var = wB * wF * (mB - mF) * (mB - mF);\n     if (var > maxVar) { maxVar = var; bestT = t; bestSep = mF - mB; }\n   }\n   lastLineContrast = (int)bestSep;\n   return bestT;\n }\n\n // A tape is a stripe. If the selected colour fills the row, that colour is the\n // background: a white chart must not drive black mode, and the reverse.\n static const int AICORE_LINE_MIN_PX = 3;     // shortest run that counts as tape (far row is thin)\n static const int AICORE_LINE_MAX_PCT = 45;   // longer run = not a straight tape\n static const int AICORE_BG_MIN_PCT = 70;     // selected colour fills the row = it is the background\n static const int AICORE_MIN_CONTRAST = 25;   // below this the window is flat: no line in view\n\n // ---- Track lock: follow THE line, ignore everything else dark/bright in the window ----\n // Each scanline remembers where the line was (and how wide) in the previous frames.\n // A new frame only accepts the run closest to that remembered spot, so a logo, a\n // shadow, the opposite side of the oval or a glare patch cannot steal the lock.\n // If the line is not seen for TRACK_MEMORY frames the lock is released and the run\n // nearest the image centre is taken (the car is placed on the line at start).\n static const int AICORE_TRACK_GATE   = 40;   // max px the line may jump between frames\n static const int AICORE_TRACK_MEMORY = 6;    // frames a lock survives without the line\n static const int AICORE_MAX_RUNS     = 10;\n static int   trkErr[3]   = { 0, 0, 0 };\n static int   trkLen[3]   = { 0, 0, 0 };\n static int   trkAge[3]   = { 999, 999, 999 };\n static bool  trkValid[3] = { false, false, false };\n\n void aicoreResetTracks() {\n   for (int i = 0; i < 3; i++) { trkValid[i] = false; trkAge[i] = 999; trkLen[i] = 0; trkErr[i] = 0; }\n }\n void aicoreTrackMissAll() {\n   for (int i = 0; i < 3; i++) { if (trkAge[i] < 999) trkAge[i]++; }\n }\n\n // Error of one row = centre of the run of line-coloured pixels that matches the\n // tracked line (position + width). A run that is too long but touches only one\n // edge of the window is the line turning sideways (90 degree bend): report full\n // deflection toward that edge so the car turns instead of losing the line.\n AicoreScan aicoreScanRow(const uint8_t* buf, int width, int row, int thresh, bool whiteLine, int idx) {\n   AicoreScan out = { 999, false };\n   int selected = 0;\n   int rs[AICORE_MAX_RUNS], rl[AICORE_MAX_RUNS];\n   int nRuns = 0, curStart = 0, curLen = 0;\n   int bestStart = 0, bestLen = 0;\n   const int span = AICORE_X_MAX - AICORE_X_MIN;\n   for (int x = AICORE_X_MIN; x <= AICORE_X_MAX; x++) {\n     bool isSelected = false;\n     if (x < AICORE_X_MAX) {\n       int v = buf[row * width + x];\n       isSelected = whiteLine ? (v > thresh) : (v < thresh);\n     }\n     if (isSelected) {\n       selected++;\n       if (curLen == 0) curStart = x;\n       curLen++;\n     } else if (curLen > 0) {\n       if (curLen > bestLen) { bestLen = curLen; bestStart = curStart; }\n       if (nRuns < AICORE_MAX_RUNS) { rs[nRuns] = curStart; rl[nRuns] = curLen; nRuns++; }\n       curLen = 0;\n     }\n   }\n   const int other = span - selected;\n   const int lineMax = (span * AICORE_LINE_MAX_PCT) / 100;\n   const int bgMin = (span * AICORE_BG_MIN_PCT) / 100;\n\n   const bool locked = trkValid[idx] && trkAge[idx] <= AICORE_TRACK_MEMORY;\n   const int expected = locked ? trkErr[idx] : 0;\n\n   // Candidate runs: tape-sized. Pick the one that best matches the tracked line.\n   int pick = -1, pickScore = 1 << 30;\n   for (int i = 0; i < nRuns; i++) {\n     if (rl[i] < AICORE_LINE_MIN_PX || rl[i] > lineMax) continue;\n     int err = rs[i] + (rl[i] - 1) / 2 - width / 2;\n     int dpos = abs(err - expected);\n     int dw = (trkLen[idx] > 0) ? abs(rl[i] - trkLen[idx]) : 0;\n     int score = dpos + (dw * 7) / 10;\n     if (score < pickScore) { pickScore = score; pick = i; }\n   }\n   if (pick >= 0) {\n     int err = rs[pick] + (rl[pick] - 1) / 2 - width / 2;\n     if (!locked || abs(err - expected) <= AICORE_TRACK_GATE) {\n       out.error = err;\n       trkErr[idx] = err;\n       trkLen[idx] = (trkLen[idx] > 0) ? (trkLen[idx] * 7 + rl[pick] * 3) / 10 : rl[pick];\n       trkValid[idx] = true;\n       trkAge[idx] = 0;\n       return out;\n     }\n     // A tape-sized run exists but far from where the line was: not our line.\n     if (trkAge[idx] < 999) trkAge[idx]++;\n     return out;\n   }\n\n   if (bestLen > lineMax && selected < bgMin) {\n     bool touchesLeft = (bestStart == AICORE_X_MIN);\n     bool touchesRight = (bestStart + bestLen == AICORE_X_MAX);\n     if (touchesLeft != touchesRight) {\n       // Line leaves the window sideways: full turn, and release the lock so the\n       // line is re-acquired wherever it comes back.\n       out.error = touchesLeft ? -(span / 2) : (span / 2);\n       trkValid[idx] = false;\n       trkLen[idx] = 0;\n       return out;\n     }\n     if (!touchesLeft && !touchesRight) {\n       // Wide tape right under the camera: still one blob, use its centre.\n       out.error = bestStart + (bestLen - 1) / 2 - width / 2;\n       trkErr[idx] = out.error;\n       trkValid[idx] = true;\n       trkAge[idx] = 0;\n       return out;\n     }\n   }\n   if (selected >= bgMin && other >= AICORE_LINE_MIN_PX && other < selected) {\n     out.opposite = true;\n   }\n   if (trkAge[idx] < 999) trkAge[idx]++;\n   return out;\n }\n // ---- end AICORE detect ----\n \n static const char* AP_SSID = \"Vision Lite\";\n static const char* AP_PASSWORD = \"12345678\";\n static const IPAddress AP_IP(192, 168, 4, 1);\n static const IPAddress AP_GW(192, 168, 4, 1);\n static const IPAddress AP_SN(255, 255, 255, 0);\n static const int AP_CHANNEL = 1;\n static const int AP_MAX_CLIENTS = 4;\n \n WebServer controlServer(80);\n WiFiServer streamServer(81);\n // UART2 on GPIO3 (RX) / GPIO1 (TX) — same pins as USB Serial.\n // Working BlackLineCAM / WhiteLineCAM never call Serial.begin() on these pins.\n HardwareSerial motorSerial(2);\n SemaphoreHandle_t camMutex = NULL;\n SemaphoreHandle_t motorMutex = NULL;\n SemaphoreHandle_t previewMutex = NULL;\n /** Drop the first gray frames after the JPEG→line camera switch. */\n volatile int lineWarmupFrames = 0;\n /** Latest line-follow frame as JPEG, so the live feed keeps moving. */\n static const size_t LINE_PREVIEW_MAX = 24 * 1024;\n uint8_t* linePreviewJpg = nullptr;\n size_t linePreviewLen = 0;\n volatile bool linePreviewReady = false;\n \n #define PWDN_GPIO_NUM 32\n #define RESET_GPIO_NUM -1\n #define XCLK_GPIO_NUM 0\n #define SIOD_GPIO_NUM 26\n #define SIOC_GPIO_NUM 27\n #define Y9_GPIO_NUM 35\n #define Y8_GPIO_NUM 34\n #define Y7_GPIO_NUM 39\n #define Y6_GPIO_NUM 36\n #define Y5_GPIO_NUM 21\n #define Y4_GPIO_NUM 19\n #define Y3_GPIO_NUM 18\n #define Y2_GPIO_NUM 5\n #define VSYNC_GPIO_NUM 25\n #define HREF_GPIO_NUM 23\n #define PCLK_GPIO_NUM 22\n \n volatile bool colorTrackEnabled = false;\n volatile ColorTarget colorTarget = COLOR_NONE;\n volatile bool lineFollowEnabled = false;\n volatile bool whiteLineFollowEnabled = false;\n /** SoftAP MJPEG pace. HD + high FPS queues frames → lag; 12–15 is the sweet spot. */\n volatile int streamFps = 15;\n volatile char lastAutoMove = 'S';\n volatile int lastColorHits = 0;\n volatile int lastColorNxPct = 50;\n volatile int lastColorNyPct = 50;\n /** Last pan/tilt pose — updated by /pantilt and by colour chase. */\n volatile int camPanPin = 14;\n volatile int camTiltPin = 33;\n volatile int camPanAngle = 90;\n volatile int camTiltAngle = 95;\n /** Smoothed blob centre (0..1) for soft cam + car follow. */\n float colorNxSmooth = 0.5f;\n float colorNySmooth = 0.5f;\n float colorPanF = 90.0f;\n float colorTiltF = 90.0f;\n float colorLastErrX = 0.0f;\n bool colorSmoothValid = false;\n volatile unsigned long lastColorSeenAt = 0;\n volatile uint8_t colorLastLeftPwm = 0;\n volatile uint8_t colorLastRightPwm = 0;\n static const float COLOR_SMOOTH_A = 0.55f;\n static const float COLOR_CAM_DEAD = 0.02f;\n static const float COLOR_CAM_GAIN = 28.0f;\n static const float COLOR_CAM_MAX_STEP = 9.0f;\n /** Full travel — soft mid-limits made the head look \"stuck\". */\n static const float COLOR_SERVO_MIN = 0.0f;\n static const float COLOR_SERVO_MAX = 180.0f;\n /** Keep chasing through brief detect gaps (lighting / stream steal). */\n static const unsigned long COLOR_LOST_HOLD_MS = 1800;\n /** One missed frame must not swing the head. Search starts after this. */\n static const unsigned long COLOR_SEARCH_AFTER_MS = 450;\n static const unsigned long COLOR_SEARCH_STEP_MS = 400;\n static const int COLOR_SEARCH_STEP_DEG = 15;\n static const int COLOR_SEARCH_PAN_MIN = 30;\n static const int COLOR_SEARCH_PAN_MAX = 150;\n static const int COLOR_SEARCH_TILT_MIN = 60;\n static const int COLOR_SEARCH_TILT_MAX = 120;\n int colorSearchPanDir = 1;\n int colorSearchTiltDir = 1;\n unsigned long colorSearchStepAt = 0;\n unsigned long colorLostSince = 0;\n bool colorHeadSearching = false;\n /** Feed is hmirror'd — flip horizontal chase so cam moves toward the blob. */\n static const float COLOR_MIRROR_X = -1.0f;\n\n volatile int lastLineHits = 0;\n volatile int lastLineNxPct = 50;\n volatile int lastLineErrPct = 0;\n volatile uint8_t lastLineLeftPwm = 0;\n volatile uint8_t lastLineRightPwm = 0;\n volatile int lastLineThreshold = 80;\n volatile LineVisionState lastLineVisionState = LINE_VISION_IDLE;\n volatile unsigned long lastLineFrameAt = 0;\n volatile unsigned long lastLineSeenAt = 0;\n volatile int lastLineE1 = 999;\n volatile int lastLineE2 = 999;\n volatile int lastLineE3 = 999;\n volatile int8_t lastLineTurnDirection = 0;\n float lineNxSmooth = 0.5f;\n float lineTargetX = 0.5f;\n volatile uint8_t motorPwm = 153;\n /** Last app slider percent. Firmware maps it onto a PWM band the motors can actually turn. */\n volatile int lastSpeedPct = 90;\n static const uint8_t COLOR_FOLLOW_PWM = 102;\n static const uint8_t COLOR_TURN_MIN_PWM = 55;\n static const uint8_t COLOR_TURN_MAX_DELTA = 47;\n \n volatile bool camLineGrayActive = false;\n volatile int lastBlackErrorSent = 999;\n \n uint8_t speedPctToPwm(int pct) {\n   if (pct <= 0) return 0;\n   if (pct >= 100) return 255;\n   // A requested percent must map to that actual PWM percent. Autonomous\n   // modes use their own safe floors where needed.\n   return (uint8_t)((pct * 255) / 100);\n }\n\n // 10% is the slowest speed that still rolls (PWM 70). Above that the\n // slider spreads up to 160, so 10, 30 and 70 are different speeds.\n int speedPctToLineMax(int pct) {\n   if (pct < 10) pct = 10;\n   if (pct > 100) pct = 100;\n   return 70 + (pct - 10);\n }\n \n void motorLock() {\n   if (motorMutex) xSemaphoreTake(motorMutex, portMAX_DELAY);\n }\n \n void motorUnlock() {\n   if (motorMutex) xSemaphoreGive(motorMutex);\n }\n \n void motorWrite(char c) {\n   motorLock();\n   motorSerial.write('V');\n   motorSerial.write((uint8_t)motorPwm);\n   motorSerial.write((uint8_t)c);\n   motorSerial.flush();\n   motorUnlock();\n }\n \n void motorWriteAtSpeed(char c, uint8_t pwm) {\n   motorLock();\n   motorSerial.write('V');\n   motorSerial.write(pwm);\n   motorSerial.write((uint8_t)c);\n   motorSerial.flush();\n   motorUnlock();\n }\n \n // Colour / differential drive for motor board.\n void motorWriteDifferential(uint8_t leftPwm, uint8_t rightPwm) {\n   motorLock();\n   motorSerial.print(\"D,\");\n   motorSerial.print(leftPwm);\n   motorSerial.print(',');\n   motorSerial.print(rightPwm);\n   motorSerial.print('\\n');\n   motorSerial.flush();\n   motorUnlock();\n }\n \n // White-line legacy: three scanline offsets.\n void motorWriteLineErrors(int e1, int e2, int e3) {\n   motorLock();\n   motorSerial.print(\"E,\");\n   motorSerial.print(e1);\n   motorSerial.print(',');\n   motorSerial.print(e2);\n   motorSerial.print(',');\n   motorSerial.print(e3);\n   motorSerial.print('\\n');\n   motorSerial.flush();\n   motorUnlock();\n }\n \n // <error,pwm> — exact app slider PWM (25% → ~64). No boost remap.\n void motorWriteBlackLineErrorAt(int error, uint8_t pwm) {\n   motorLock();\n   motorSerial.print('<');\n   motorSerial.print(error);\n   if (error != 999) {\n     motorSerial.print(',');\n     motorSerial.print((int)pwm);\n   }\n   motorSerial.print(\">\\n\");\n   motorSerial.flush();\n   motorUnlock();\n }\n\n void motorWriteBlackLineError(int error) {\n   motorWriteBlackLineErrorAt(error, motorPwm);\n }\n \n // P,panPin,panAngle,tiltPin,tiltAngle — camera servos on the motor board.\n void motorWritePanTilt(int panPin, int panAngle, int tiltPin, int tiltAngle, uint32_t requestId = 0) {\n   motorLock();\n   motorSerial.print(\"P,\");\n   motorSerial.print(panPin);\n   motorSerial.print(',');\n   motorSerial.print(panAngle);\n   motorSerial.print(',');\n   motorSerial.print(tiltPin);\n   motorSerial.print(',');\n   motorSerial.print(tiltAngle);\n   if (requestId != 0) {\n     motorSerial.print(',');\n     motorSerial.print((unsigned long)requestId);\n   }\n   motorSerial.print('\\n');\n   motorSerial.flush();\n   motorUnlock();\n }\n\n int camArgPin(const String& key) {\n   if (!controlServer.hasArg(key)) return -1;\n   String raw = controlServer.arg(key);\n   raw.trim();\n   raw.toUpperCase();\n   if (raw.startsWith(\"D\")) raw = raw.substring(1);\n   return raw.toInt();\n }\n\n bool isLineServoPin(int pin) {\n   return pin == 5 || pin == 14 || pin == 32 || pin == 33;\n }\n\n void handlePanTilt() {\n   sendCors();\n   // Line follower owns the head while running — ignore phone/app gyro pantilt\n   // so it cannot fight eyes-search and jerk the servos.\n   if (lineFollowEnabled || whiteLineFollowEnabled || colorTrackEnabled) {\n     controlServer.send(204, \"\", \"\");\n     return;\n   }\n   int panPin = camArgPin(\"panPin\");\n   int tiltPin = camArgPin(\"tiltPin\");\n   int pan = controlServer.hasArg(\"pan\") ? controlServer.arg(\"pan\").toInt() : 90;\n   int tilt = controlServer.hasArg(\"tilt\") ? controlServer.arg(\"tilt\").toInt() : 90;\n   if (pan < 0) pan = 0;\n   if (pan > 180) pan = 180;\n   if (tilt < 0) tilt = 0;\n   if (tilt > 180) tilt = 180;\n   if (panPin > 0 && tiltPin > 0) {\n     camPanPin = panPin;\n     camTiltPin = tiltPin;\n     camPanAngle = pan;\n     camTiltAngle = tilt;\n     motorWritePanTilt(panPin, pan, tiltPin, tilt);\n   }\n   controlServer.send(204, \"\", \"\");\n }\n\n // \"$$$$ BL,e1,e2,e3 ####\" (white line: WL) — AICORE UART frame for the car.\n void motorWriteAicoreLine(bool whiteLine, int e1, int e2, int e3) {\n   motorLock();\n   motorSerial.printf(\"$$$$ %s,%d,%d,%d ####\\r\\n\", whiteLine ? \"WL\" : \"BL\", e1, e2, e3);\n   motorSerial.flush();\n   motorUnlock();\n }\n\n void motorWriteBlackLineStop() {\n   motorLock();\n   motorSerial.print(\"<STOP>\\n\");\n   motorSerial.flush();\n   motorUnlock();\n }\n\n// $$$$ MS,<cruise> #### — updates roboticscar mobileMaxSpeed without restarting the line.\nvoid motorWriteLineMaxSpeed(int cruise) {\n  motorLock();\n  motorSerial.printf(\"$$$$ MS,%d ####\\r\\n\", cruise);\n  motorSerial.flush();\n  motorUnlock();\n}\n\n// $$$$ PD,<kp>,<kd> #### — live steering gains. No reflash to retune.\nvoid motorWriteLineGains(float kp, float kd, uint32_t requestId = 0) {\n  motorLock();\n  motorSerial.printf(\"$$$$ PD,%.2f,%.2f\", kp, kd);\n  if (requestId != 0) motorSerial.printf(\",%lu\", (unsigned long)requestId);\n  motorSerial.print(\" ####\\r\\n\");\n  motorSerial.flush();\n  motorUnlock();\n}\n\nfloat lineKp = 1.70f;\nfloat lineKd = 1.00f;\nint lineCamTilt = 90;\nuint32_t lineTuneRequestId = 0;\nuint32_t motorAckPdSeq = 0;\nuint32_t motorAckTiltSeq = 0;\nfloat motorAckKp = 0.0f;\nfloat motorAckKd = 0.0f;\nint motorAckPanPin = -1;\nint motorAckPan = -1;\nint motorAckTiltPin = -1;\nint motorAckTilt = -1;\n\nvoid applyLineHead(uint32_t requestId = 0) {\n  camPanAngle = 90;\n  camTiltAngle = lineCamTilt;\n  if (camPanPin > 0 && camTiltPin > 0) {\n    motorWritePanTilt(camPanPin, 90, camTiltPin, lineCamTilt, requestId);\n  }\n}\n\nvoid applyLineTuneArgs() {\n  bool gains = false;\n  bool tilt = false;\n  if (controlServer.hasArg(\"seq\")) {\n    lineTuneRequestId = (uint32_t)controlServer.arg(\"seq\").toInt();\n  }\n  if (controlServer.hasArg(\"kp\")) {\n    float v = controlServer.arg(\"kp\").toFloat();\n    if (v >= 0.1f && v <= 8.0f) { lineKp = v; gains = true; }\n  }\n  if (controlServer.hasArg(\"kd\")) {\n    float v = controlServer.arg(\"kd\").toFloat();\n    if (v >= 0.0f && v <= 8.0f) { lineKd = v; gains = true; }\n  }\n  if (controlServer.hasArg(\"tilt\")) {\n    int v = controlServer.arg(\"tilt\").toInt();\n    if (v < 0) v = 0;\n    if (v > 180) v = 180;\n    lineCamTilt = v;\n    tilt = true;\n  }\n  int requestedPanPin = camArgPin(\"panPin\");\n  int requestedTiltPin = camArgPin(\"tiltPin\");\n  if (isLineServoPin(requestedPanPin) && isLineServoPin(requestedTiltPin) &&\n      requestedPanPin != requestedTiltPin) {\n    if (requestedPanPin != camPanPin || requestedTiltPin != camTiltPin) tilt = true;\n    camPanPin = requestedPanPin;\n    camTiltPin = requestedTiltPin;\n  }\n  if (gains) motorWriteLineGains(lineKp, lineKd, lineTuneRequestId);\n  if (tilt) applyLineHead(lineTuneRequestId);\n}\n\nvoid processMotorAck(String line) {\n  line.trim();\n  if (line.startsWith(\"ACK,PD,\")) {\n    String values = line.substring(7);\n    int c1 = values.indexOf(',');\n    int c2 = c1 < 0 ? -1 : values.indexOf(',', c1 + 1);\n    if (c1 < 0 || c2 < 0) return;\n    motorAckPdSeq = (uint32_t)values.substring(0, c1).toInt();\n    motorAckKp = values.substring(c1 + 1, c2).toFloat();\n    motorAckKd = values.substring(c2 + 1).toFloat();\n    return;\n  }\n  if (line.startsWith(\"ACK,PT,\")) {\n    String values = line.substring(7);\n    int c[5];\n    int from = 0;\n    for (int i = 0; i < 5; i++) {\n      c[i] = values.indexOf(',', from);\n      if (i < 4 && c[i] < 0) return;\n      if (c[i] >= 0) from = c[i] + 1;\n    }\n    if (c[3] < 0) return;\n    motorAckTiltSeq = (uint32_t)values.substring(0, c[0]).toInt();\n    motorAckPanPin = values.substring(c[0] + 1, c[1]).toInt();\n    motorAckPan = values.substring(c[1] + 1, c[2]).toInt();\n    motorAckTiltPin = values.substring(c[2] + 1, c[3]).toInt();\n    motorAckTilt = values.substring(c[3] + 1).toInt();\n  }\n}\n\nvoid readMotorAcks() {\n  static char ackLine[96];\n  static size_t ackLength = 0;\n  while (motorSerial.available()) {\n    char c = (char)motorSerial.read();\n    if (c == '\\n') {\n      ackLine[ackLength] = '\\0';\n      processMotorAck(String(ackLine));\n      ackLength = 0;\n    } else if (c != '\\r') {\n      if (ackLength < sizeof(ackLine) - 1) ackLine[ackLength++] = c;\n      else ackLength = 0;\n    }\n  }\n}\n \n bool camLock(TickType_t wait = pdMS_TO_TICKS(80)) {\n   if (!camMutex) return true;\n   return xSemaphoreTake(camMutex, wait) == pdTRUE;\n }\n \n void camUnlock() {\n   if (camMutex) xSemaphoreGive(camMutex);\n }\n\n// ---- Camera health (needed without PSRAM: one frame buffer, old driver) ----\n// Every grab goes through camGrab(). If the camera is in use but gives no frame\n// for 3 s, camHealthCheck() restarts it, so the video / detection never stays frozen.\nvolatile unsigned long camLastGoodMs = 0;\nvolatile unsigned long camLastTryMs = 0;\n\ncamera_fb_t* camGrab() {\n  camLastTryMs = millis();\n  camera_fb_t* fb = esp_camera_fb_get();\n  if (fb) camLastGoodMs = millis();\n  return fb;\n}\n\nvoid camHealthCheck() {\n  unsigned long now = millis();\n  if (camLastTryMs == 0 || now - camLastTryMs > 1000) return;   // nobody is using the camera\n  if (camLastGoodMs == 0) { camLastGoodMs = now; return; }\n  if (now - camLastGoodMs < 3000) return;                       // frames are coming\n  if (!camLock(pdMS_TO_TICKS(1000))) return;\n  bool gray = camLineGrayActive;\n  esp_camera_deinit();\n  delay(80);\n  if (gray) initCameraGrayLine();\n  else initCameraJpegColor();\n  camUnlock();\n  camLastGoodMs = millis();\n}\n \n void sendCors() {\n   controlServer.sendHeader(\"Access-Control-Allow-Origin\", \"*\");\n   controlServer.sendHeader(\"Access-Control-Allow-Methods\", \"GET, OPTIONS\");\n   controlServer.sendHeader(\"Access-Control-Allow-Headers\", \"*\");\n }\n \n void handleOptions() {\n   sendCors();\n   controlServer.send(204);\n }\n \n void handleRoot() {\n   controlServer.send(200, \"text/plain\", \"BOTzie CAM OK\");\n }\n \n void applySpeedArg() {\n   if (!controlServer.hasArg(\"speed\") && !controlServer.hasArg(\"v\")) return;\n   String raw = controlServer.hasArg(\"speed\") ? controlServer.arg(\"speed\") : controlServer.arg(\"v\");\n   int pct = raw.toInt();\n   if (pct < 0) pct = 0;\n   if (pct > 100) pct = 100;\n   lastSpeedPct = pct;\n   motorPwm = speedPctToPwm(pct);\n }\n \n void handleControl() {\n   applySpeedArg();\n   String move = controlServer.arg(\"move\");\n   move.trim();\n   move.toUpperCase();\n   if (move.length() > 0) {\n     char c = move.charAt(0);\n     if (c == 'F' || c == 'B' || c == 'L' || c == 'R' || c == 'S') {\n       motorWrite(c);\n       lastAutoMove = c;\n     }\n   }\n   sendCors();\n   controlServer.send(204, \"\", \"\");\n }\n \n void handleSpeed() {\n   applySpeedArg();\n   // Line follower reads this cruise on the motor board. Send it even while\n   // BL/WL is already running so the slider changes speed without a restart.\n   motorWriteLineMaxSpeed(speedPctToLineMax(lastSpeedPct));\n   if (!(lineFollowEnabled || whiteLineFollowEnabled) && !colorTrackEnabled &&\n       (lastAutoMove == 'F' || lastAutoMove == 'B' || lastAutoMove == 'L' || lastAutoMove == 'R')) {\n     // QR / manual: push the new slider PWM on the move already in progress.\n     motorWrite(lastAutoMove);\n   }\n   sendCors();\n   controlServer.send(204, \"\", \"\");\n }\n \n void applyStreamFpsArg() {\n   if (!controlServer.hasArg(\"fps\") && !controlServer.hasArg(\"v\")) return;\n   String raw = controlServer.hasArg(\"fps\") ? controlServer.arg(\"fps\") : controlServer.arg(\"v\");\n   int fps = raw.toInt();\n   if (fps < 7) fps = 7;\n   if (fps > 35) fps = 35;\n   streamFps = fps;\n }\n \n void handleStreamFps() {\n   applyStreamFpsArg();\n   sendCors();\n   controlServer.sendHeader(\"Cache-Control\", \"no-store\");\n   controlServer.send(200, \"text/plain\", String(streamFps));\n }\n \n void handlePing() {\n   sendCors();\n   controlServer.sendHeader(\"Access-Control-Expose-Headers\", \"X-BOTzie-CAM, X-BOTzie-CAPS\");\n   controlServer.sendHeader(\"X-BOTzie-CAM\", \"1\");\n   controlServer.sendHeader(\"X-BOTzie-CAPS\", \"color,line,white_line,speed,stream,fps\");\n   controlServer.sendHeader(\"Cache-Control\", \"no-store\");\n   controlServer.send(200, \"text/plain\", \"OK\");\n }\n \n void handleCapture() {\n   // Line follower owns the gray sensor. A JPEG grab here steals the frame.\n   if (lineFollowEnabled || whiteLineFollowEnabled) {\n     sendCors();\n     controlServer.send(503, \"text/plain\", \"line follower owns camera\");\n     return;\n   }\n   // Stream / color tasks hold the cam often — wait+retry instead of instant 503\n   for (int attempt = 0; attempt < 10; attempt++) {\n     if (!camLock(pdMS_TO_TICKS(150))) {\n       delay(30);\n       continue;\n     }\n     camera_fb_t* fb = camGrab();\n     if (!fb) {\n       camUnlock();\n       delay(20);\n       continue;\n     }\n     sendCors();\n     controlServer.sendHeader(\"Cache-Control\", \"no-store\");\n     if (fb->format == PIXFORMAT_GRAYSCALE) {\n       uint8_t* jpg = nullptr;\n       size_t jpgLen = 0;\n       if (frame2jpg(fb, 80, &jpg, &jpgLen) && jpg) {\n         controlServer.send_P(200, \"image/jpeg\", (const char*)jpg, jpgLen);\n         free(jpg);\n       } else {\n         controlServer.send(503, \"text/plain\", \"jpg encode failed\");\n       }\n     } else {\n       controlServer.send_P(200, \"image/jpeg\", (const char*)fb->buf, fb->len);\n     }\n     esp_camera_fb_return(fb);\n     camUnlock();\n     return;\n   }\n   sendCors();\n   controlServer.send(503, \"text/plain\", \"busy\");\n }\n \n ColorTarget parseColorArg(String c) {\n   c.trim();\n   c.toLowerCase();\n   if (c == \"red\" || c == \"r\") return COLOR_RED;\n   if (c == \"green\" || c == \"g\") return COLOR_GREEN;\n   if (c == \"blue\" || c == \"b\") return COLOR_BLUE;\n   return COLOR_NONE;\n }\n \n const char* colorName(ColorTarget t) {\n   if (t == COLOR_RED) return \"red\";\n   if (t == COLOR_GREEN) return \"green\";\n   if (t == COLOR_BLUE) return \"blue\";\n   return \"none\";\n }\n \n void handleColor() {\n   sendCors();\n   if (controlServer.hasArg(\"c\") || controlServer.hasArg(\"color\")) {\n     String raw = controlServer.hasArg(\"c\") ? controlServer.arg(\"c\") : controlServer.arg(\"color\");\n     ColorTarget t = parseColorArg(raw);\n     if (t != COLOR_NONE) colorTarget = t;\n   }\n \n   bool wasRunning = colorTrackEnabled;\n   bool run = colorTrackEnabled;\n   bool hasRunCommand = false;\n   if (controlServer.hasArg(\"run\")) {\n     hasRunCommand = true;\n     String r = controlServer.arg(\"run\");\n     r.trim();\n     r.toLowerCase();\n     run = (r == \"1\" || r == \"true\" || r == \"on\" || r == \"start\");\n   } else if (controlServer.hasArg(\"start\")) {\n     hasRunCommand = true;\n     run = true;\n   } else if (controlServer.hasArg(\"stop\")) {\n     hasRunCommand = true;\n     run = false;\n   }\n \n   int reqPanPin = camArgPin(\"panPin\");\n   int reqTiltPin = camArgPin(\"tiltPin\");\n   if (reqPanPin > 0) camPanPin = reqPanPin;\n   if (reqTiltPin > 0) camTiltPin = reqTiltPin;\n\n   // Only apply start/stop on an explicit run command — never reset mid-chase.\n   if (hasRunCommand) {\n     colorTrackEnabled = run && colorTarget != COLOR_NONE;\n     if (colorTrackEnabled && !wasRunning) {\n       lineFollowEnabled = false;\n       whiteLineFollowEnabled = false;\n       lineNxSmooth = 0.5f;\n       exitLineGrayCamera();\n       motorWriteBlackLineStop();\n       colorNxSmooth = 0.5f;\n       colorNySmooth = 0.5f;\n       colorLastErrX = 0.0f;\n       colorLastLeftPwm = 0;\n       colorLastRightPwm = 0;\n       colorSmoothValid = false;\n       lastColorSeenAt = 0;\n       lastColorHits = 0;\n       lastColorNxPct = 50;\n       lastColorNyPct = 50;\n       colorLostSince = 0;\n       colorHeadSearching = false;\n       colorSearchPanDir = 1;\n       colorSearchTiltDir = 1;\n       colorSearchStepAt = 0;\n       camPanAngle = 90;\n       camTiltAngle = 90;\n       if (camPanPin > 0 && camTiltPin > 0) {\n         motorWritePanTilt(camPanPin, camPanAngle, camTiltPin, camTiltAngle);\n       }\n     }\n     if (!colorTrackEnabled && wasRunning) {\n       motorWrite('S');\n       lastAutoMove = 'S';\n       colorSmoothValid = false;\n       colorLastLeftPwm = 0;\n       colorLastRightPwm = 0;\n       colorLostSince = 0;\n       colorHeadSearching = false;\n     }\n   } else if (colorTrackEnabled && colorTarget == COLOR_NONE) {\n     colorTrackEnabled = false;\n   }\n \n   String body = \"{\";\n   body += \"\\\"ok\\\":1\";\n   body += \",\\\"run\\\":\";\n   body += (colorTrackEnabled ? \"1\" : \"0\");\n   body += \",\\\"color\\\":\\\"\";\n   body += colorName((ColorTarget)colorTarget);\n   body += \"\\\"\";\n   body += \",\\\"hits\\\":\";\n   body += String(lastColorHits);\n   body += \",\\\"nx\\\":\";\n   body += String(lastColorNxPct);\n   body += \",\\\"ny\\\":\";\n   body += String(lastColorNyPct);\n   body += \",\\\"pan\\\":\";\n   body += String(camPanAngle);\n   body += \",\\\"tilt\\\":\";\n   body += String(camTiltAngle);\n   body += \",\\\"move\\\":\\\"\";\n   body += String(lastAutoMove);\n   body += \"\\\"\";\n   body += \",\\\"searching\\\":\";\n   body += (colorHeadSearching ? \"1\" : \"0\");\n   body += \"}\";\n   controlServer.send(200, \"application/json\", body);\n }\n\n // Color left the frame: stop is already sent. Sweep pan, then step tilt.\n void colorSearchStep() {\n   unsigned long now = millis();\n   if (colorSearchStepAt != 0 && (now - colorSearchStepAt) < COLOR_SEARCH_STEP_MS) return;\n   if (camPanPin <= 0 || camTiltPin <= 0) return;\n   colorSearchStepAt = now;\n\n   int pan = camPanAngle + (COLOR_SEARCH_STEP_DEG * colorSearchPanDir);\n   if (pan > COLOR_SEARCH_PAN_MAX || pan < COLOR_SEARCH_PAN_MIN) {\n     colorSearchPanDir = -colorSearchPanDir;\n     pan = constrain(camPanAngle, COLOR_SEARCH_PAN_MIN, COLOR_SEARCH_PAN_MAX);\n     int tilt = camTiltAngle + (COLOR_SEARCH_STEP_DEG * colorSearchTiltDir);\n     if (tilt > COLOR_SEARCH_TILT_MAX || tilt < COLOR_SEARCH_TILT_MIN) {\n       colorSearchTiltDir = -colorSearchTiltDir;\n       tilt = constrain(camTiltAngle, COLOR_SEARCH_TILT_MIN, COLOR_SEARCH_TILT_MAX);\n     }\n     camTiltAngle = tilt;\n   }\n   camPanAngle = constrain(pan, COLOR_SEARCH_PAN_MIN, COLOR_SEARCH_PAN_MAX);\n   motorWritePanTilt(camPanPin, camPanAngle, camTiltPin, camTiltAngle);\n }\n \n bool pixelMatches(ColorTarget target, int r, int g, int b) {\n   // Require a saturated primary color so orange/pink/cyan/yellow are rejected.\n   if (target == COLOR_RED) {\n     if (r < 90 || r < g || r < b) return false;\n     int low = (g < b) ? g : b;\n     int channelGap = (g > b) ? (g - b) : (b - g);\n     return low * 2 <= r && channelGap * 4 <= r - low;\n   }\n   if (target == COLOR_GREEN) return (g >= 90 && g * 2 > r * 3 && g * 2 > b * 3);\n   if (target == COLOR_BLUE) return (b >= 90 && b * 2 > r * 3 && b * 2 > g * 3);\n   return false;\n }\n \n void rgb565To888(uint16_t px, int& r, int& g, int& b) {\n   r = ((px >> 11) & 0x1F) * 255 / 31;\n   g = ((px >> 5) & 0x3F) * 255 / 63;\n   b = (px & 0x1F) * 255 / 31;\n }\n \n // Keep the last movement command alive briefly while MJPEG owns the camera.\n void colorDriveHeartbeat() {\n   if (!colorTrackEnabled || motorPwm == 0 || !colorSmoothValid) return;\n   unsigned long ago = lastColorSeenAt ? (millis() - lastColorSeenAt) : 99999UL;\n   if (ago <= COLOR_LOST_HOLD_MS && lastAutoMove != 'S') {\n     motorWrite(lastAutoMove);\n   }\n }\n\n // Decode JPEG at 1/8 scale. Color in frame: steer the car, head stays put.\n // Color missing: after a short confirm, pan/tilt searches until it returns.\n void runColorFollowOnce() {\n   if (!colorTrackEnabled || colorTarget == COLOR_NONE) return;\n   if (!camLock(pdMS_TO_TICKS(280))) {\n     colorDriveHeartbeat();\n     return;\n   }\n\n   camera_fb_t* fb = camGrab();\n   if (!fb) {\n     camUnlock();\n     colorDriveHeartbeat();\n     return;\n   }\n\n   const int outW = (fb->width + 7) / 8;\n   const int outH = (fb->height + 7) / 8;\n   size_t outLen = (size_t)outW * (size_t)outH * 2;\n   uint8_t* rgb = (uint8_t*)heap_caps_malloc(outLen, MALLOC_CAP_8BIT);\n   if (!rgb) {\n     esp_camera_fb_return(fb);\n     camUnlock();\n     colorDriveHeartbeat();\n     return;\n   }\n\n   bool ok = jpg2rgb565(fb->buf, fb->len, rgb, JPG_SCALE_8X);\n   esp_camera_fb_return(fb);\n   camUnlock();\n   if (!ok) {\n     free(rgb);\n     colorDriveHeartbeat();\n     return;\n   }\n\n   int regionHits[3] = {0, 0, 0}; // left, center, right\n   long sumX = 0;\n   long sumY = 0;\n   int hits = 0;\n\n   for (int y = 0; y < outH; y++) {\n     for (int x = 0; x < outW; x++) {\n       int idx = (y * outW + x) * 2;\n       uint16_t px = ((uint16_t)rgb[idx + 1] << 8) | rgb[idx];\n       int r, g, b;\n       rgb565To888(px, r, g, b);\n       if (!pixelMatches((ColorTarget)colorTarget, r, g, b)) continue;\n\n       sumX += x;\n       sumY += y;\n       hits++;\n       if (x < outW / 3) regionHits[0]++;\n       else if (x < (outW * 2) / 3) regionHits[1]++;\n       else regionHits[2]++;\n     }\n   }\n   free(rgb);\n   lastColorHits = hits;\n\n   // No reliable color: stop the car. Pan/tilt looks for it after a short gap.\n   if (hits < 4 || motorPwm == 0) {\n     colorSmoothValid = false;\n     colorLastLeftPwm = 0;\n     colorLastRightPwm = 0;\n     lastColorNxPct = 50;\n     lastColorNyPct = 50;\n     lastAutoMove = 'S';\n     motorWrite('S');\n     if (motorPwm == 0) {\n       colorLostSince = 0;\n       colorHeadSearching = false;\n       return;\n     }\n     if (colorLostSince == 0) colorLostSince = millis();\n     if ((millis() - colorLostSince) >= COLOR_SEARCH_AFTER_MS) {\n       colorHeadSearching = true;\n       colorSearchStep();\n     }\n     return;\n   }\n\n   colorLostSince = 0;\n   colorHeadSearching = false;\n\n   float nx = (float)sumX / (float)hits / (float)max(outW - 1, 1);\n   float ny = (float)sumY / (float)hits / (float)max(outH - 1, 1);\n   lastColorSeenAt = millis();\n   colorNxSmooth = nx;\n   colorNySmooth = ny;\n   colorSmoothValid = true;\n   lastColorNxPct = (int)(nx * 100.0f);\n   lastColorNyPct = (int)(ny * 100.0f);\n\n   // Select the region with the most matching pixels. Ties prefer center,\n   // then left, to avoid unnecessary turning when the target spans regions.\n   int strongest = 1;\n   if (regionHits[0] > regionHits[strongest]) strongest = 0;\n   if (regionHits[2] > regionHits[strongest]) strongest = 2;\n\n   char move = (strongest == 0) ? 'L' : ((strongest == 2) ? 'R' : 'F');\n   lastAutoMove = move;\n   motorWrite(move);\n }\n\n bool isBlackLinePixel(int r, int g, int b) {\n   int lum = (r * 299 + g * 587 + b * 114) / 1000;\n   int high = max(r, max(g, b));\n   int low = min(r, min(g, b));\n   return lum < 140 && high < 165 && (high - low) < 48;\n }\n \n const char* lineVisionStateName(LineVisionState state) {\n   switch (state) {\n     case LINE_VISION_TRACKING: return \"tracking\";\n     case LINE_VISION_SEARCHING: return \"searching\";\n     case LINE_VISION_NO_LINE_AHEAD: return \"no_line_ahead\";\n     case LINE_VISION_CAMERA_BUSY: return \"camera_busy\";\n     case LINE_VISION_CAPTURE_FAILED: return \"capture_failed\";\n     case LINE_VISION_DECODE_FAILED: return \"decode_failed\";\n     default: return \"idle\";\n   }\n }\n \n void applyCamSensorOrientation() {\n   sensor_t* s = esp_camera_sensor_get();\n   if (!s) return;\n   s->set_vflip(s, 0);\n   // Sensor view is left-right swapped. Mirror so left in the room is left in the feed.\n   s->set_hmirror(s, 1);\n }\n \n // Same sensor tuning as the live stream camera — used by BOTH the JPEG stream\n // and the grayscale line-follow camera so the picture looks identical.\n void applyStreamSensorTuning() {\n   sensor_t* s = esp_camera_sensor_get();\n   if (!s) return;\n   s->set_brightness(s, 0);\n   s->set_contrast(s, 1);\n   s->set_saturation(s, 1);\n   s->set_sharpness(s, 2);\n   s->set_quality(s, 8);\n }\n\n // Try one JPEG size; jpeg_quality lower = sharper (0–63).\n bool tryInitJpegAt(framesize_t size, int jpegQ, int fbCount) {\n   camera_config_t config = {};\n   config.ledc_channel = LEDC_CHANNEL_0;\n   config.ledc_timer = LEDC_TIMER_0;\n   config.pin_d0 = Y2_GPIO_NUM;\n   config.pin_d1 = Y3_GPIO_NUM;\n   config.pin_d2 = Y4_GPIO_NUM;\n   config.pin_d3 = Y5_GPIO_NUM;\n   config.pin_d4 = Y6_GPIO_NUM;\n   config.pin_d5 = Y7_GPIO_NUM;\n   config.pin_d6 = Y8_GPIO_NUM;\n   config.pin_d7 = Y9_GPIO_NUM;\n   config.pin_xclk = XCLK_GPIO_NUM;\n   config.pin_pclk = PCLK_GPIO_NUM;\n   config.pin_vsync = VSYNC_GPIO_NUM;\n   config.pin_href = HREF_GPIO_NUM;\n   config.pin_sscb_sda = SIOD_GPIO_NUM;\n   config.pin_sscb_scl = SIOC_GPIO_NUM;\n   config.pin_pwdn = PWDN_GPIO_NUM;\n   config.pin_reset = RESET_GPIO_NUM;\n   config.xclk_freq_hz = psramFound() ? 20000000 : 10000000;  // slower clock without PSRAM: no buffer overflow\n   config.pixel_format = PIXFORMAT_JPEG;\n   config.frame_size = size;\n   config.jpeg_quality = jpegQ;\n   config.fb_count = fbCount;\n#if defined(ESP_ARDUINO_VERSION_MAJOR)  // new ESP32 core (2.x / 3.x) only\n   config.grab_mode = (fbCount > 1) ? CAMERA_GRAB_LATEST : CAMERA_GRAB_WHEN_EMPTY;\n   if (fbCount <= 1 && !psramFound()) {\n     config.fb_location = CAMERA_FB_IN_DRAM;\n   }\n#endif\n   if (esp_camera_init(&config) == ESP_OK) return true;\n   esp_camera_deinit();\n   delay(40);\n   return false;\n }\n\n // JPEG color camera for stream / color / QR — HD clarity, same no-delay stream loop.\n bool initCameraJpegColor() {\n   bool ok = false;\n   if (psramFound()) {\n     // Prefer 1280×720 HD, then step down if this board cannot hold it.\n     ok = tryInitJpegAt(FRAMESIZE_HD, 8, 2) ||\n          tryInitJpegAt(FRAMESIZE_SVGA, 8, 2) ||\n          tryInitJpegAt(FRAMESIZE_VGA, 8, 2) ||\n          tryInitJpegAt(FRAMESIZE_CIF, 10, 2);\n   } else {\n     ok = tryInitJpegAt(FRAMESIZE_QVGA, 12, 1);   // smaller JPEG fits the single DRAM buffer\n   }\n   if (!ok) return false;\n\n   applyCamSensorOrientation();\n   applyStreamSensorTuning();\n   camLineGrayActive = false;\n   return true;\n }\n \n // Downloads BlackLineCAM / WhiteLineCAM grayscale QQVGA.\n // Config is zeroed first — an uninitialized grab_mode/fb_location returns\n // garbage frames, so the car steers at a fake line.\n bool initCameraGrayLine() {\n   camera_config_t config = {};\n   config.ledc_channel = LEDC_CHANNEL_0;\n   config.ledc_timer = LEDC_TIMER_0;\n   config.pin_d0 = Y2_GPIO_NUM;\n   config.pin_d1 = Y3_GPIO_NUM;\n   config.pin_d2 = Y4_GPIO_NUM;\n   config.pin_d3 = Y5_GPIO_NUM;\n   config.pin_d4 = Y6_GPIO_NUM;\n   config.pin_d5 = Y7_GPIO_NUM;\n   config.pin_d6 = Y8_GPIO_NUM;\n   config.pin_d7 = Y9_GPIO_NUM;\n   config.pin_xclk = XCLK_GPIO_NUM;\n   config.pin_pclk = PCLK_GPIO_NUM;\n   config.pin_vsync = VSYNC_GPIO_NUM;\n   config.pin_href = HREF_GPIO_NUM;\n   config.pin_sscb_sda = SIOD_GPIO_NUM;\n   config.pin_sscb_scl = SIOC_GPIO_NUM;\n   config.pin_pwdn = PWDN_GPIO_NUM;\n   config.pin_reset = RESET_GPIO_NUM;\n   // Stream camera settings copied here. Only format + size differ, because\n   // the line detector reads raw 160x120 gray pixels (CL_IMAGE_W x CL_IMAGE_H).\n   config.xclk_freq_hz = psramFound() ? 20000000 : 10000000;  // slower clock without PSRAM: no buffer overflow\n   config.pixel_format = PIXFORMAT_GRAYSCALE;    // must stay gray for detector\n   config.frame_size = FRAMESIZE_QQVGA;          // must stay 160x120 for detector\n   config.jpeg_quality = 8;                      // same as stream\n   config.fb_count = psramFound() ? 2 : 1;       // stream: 2 buffers with PSRAM\n#if defined(ESP_ARDUINO_VERSION_MAJOR)  // new ESP32 core (2.x / 3.x) only\n   config.grab_mode = (config.fb_count > 1) ? CAMERA_GRAB_LATEST\n                                            : CAMERA_GRAB_WHEN_EMPTY;  // newest frame, less lag\n   config.fb_location = psramFound() ? CAMERA_FB_IN_PSRAM : CAMERA_FB_IN_DRAM;\n#endif\n   if (esp_camera_init(&config) != ESP_OK) {\n     esp_camera_deinit();\n     delay(50);\n     config.fb_count = 1;\n#if defined(ESP_ARDUINO_VERSION_MAJOR)  // new ESP32 core (2.x / 3.x) only\n     config.grab_mode = CAMERA_GRAB_WHEN_EMPTY;\n     config.fb_location = CAMERA_FB_IN_DRAM;\n#endif\n     if (esp_camera_init(&config) != ESP_OK) return false;\n   }\n   applyCamSensorOrientation();   // same vflip 0 / hmirror 1 as stream\n   applyStreamSensorTuning();     // same brightness/contrast/saturation/sharpness/quality\n   camLineGrayActive = true;\n   lineWarmupFrames = 3;\n   aicoreResetTracks();   // new run: lock onto whatever line is under the camera now\n   return true;\n }\n \n bool enterLineGrayCamera() {\n   if (camLineGrayActive) return true;\n   if (!camLock(pdMS_TO_TICKS(2500))) return false;\n   esp_camera_deinit();\n   delay(80);\n   bool ok = initCameraGrayLine();\n   camUnlock();\n   return ok;\n }\n \n bool exitLineGrayCamera() {\n   if (!camLineGrayActive) return true;\n   if (!camLock(pdMS_TO_TICKS(2500))) return false;\n   esp_camera_deinit();\n   delay(80);\n   bool ok = initCameraJpegColor();\n   camUnlock();\n   return ok;\n }\n \n void publishLinePreview(camera_fb_t* fb) {\n   uint8_t* jpg = nullptr;\n   size_t len = 0;\n   if (!frame2jpg(fb, 70, &jpg, &len) || !jpg || len == 0 || len > LINE_PREVIEW_MAX) {\n     if (jpg) free(jpg);\n     return;\n   }\n   if (previewMutex) xSemaphoreTake(previewMutex, portMAX_DELAY);\n   if (!linePreviewJpg) linePreviewJpg = (uint8_t*)malloc(LINE_PREVIEW_MAX);\n   if (linePreviewJpg) {\n     memcpy(linePreviewJpg, jpg, len);\n     linePreviewLen = len;\n     linePreviewReady = true;\n   }\n   if (previewMutex) xSemaphoreGive(previewMutex);\n   free(jpg);\n }\n \n void stopLineNoDetect(LineVisionState st) {\n   lastLineVisionState = st;\n   lastLineHits = 0;\n   lastLineErrPct = 0;\n   lastLineNxPct = 50;\n   lastAutoMove = 'S';\n   lastBlackErrorSent = 999;\n   motorWriteBlackLineError(999);\n }\n\nunsigned long lineFollowStartedAt = 0;\n\n/** AICORE line follower: grab frame -> centre-window Otsu -> 3 scanline errors -> UART.\n *  A fully lost line is reported as 999. The car coasts 0.2 s, then spins slowly toward\n *  the side where the line was last seen, and stops after 4.5 s. */\n void runCombineLineFollowOnce(bool whiteLine) {\n   if (whiteLine) {\n     if (!whiteLineFollowEnabled) return;\n   } else {\n     if (!lineFollowEnabled) return;\n   }\n   if (!camLineGrayActive) return;\n\n   if (!camLock(pdMS_TO_TICKS(200))) {\n     lastLineVisionState = LINE_VISION_CAMERA_BUSY;\n     return;\n   }\n\n   camera_fb_t* fb = camGrab();\n   if (!fb) {\n     camUnlock();\n     lastLineVisionState = LINE_VISION_CAPTURE_FAILED;\n     return;\n   }\n\n   if (fb->format != PIXFORMAT_GRAYSCALE || fb->width != CL_IMAGE_W ||\n       fb->height != CL_IMAGE_H || fb->len < (size_t)CL_IMAGE_W * CL_IMAGE_H) {\n     esp_camera_fb_return(fb);\n     camUnlock();\n     stopLineNoDetect(LINE_VISION_DECODE_FAILED);\n     return;\n   }\n\n   // Feed shows this frame. Stream must not grab the sensor itself.\n   publishLinePreview(fb);\n\n   // First frames after the JPEG->gray switch are not a real picture yet.\n   if (lineWarmupFrames > 0) {\n     lineWarmupFrames--;\n     esp_camera_fb_return(fb);\n     camUnlock();\n     lastLineVisionState = LINE_VISION_IDLE;\n     return;\n   }\n\n   const uint8_t* img = fb->buf;\n   int threshold = aicoreOtsuThreshold(img, CL_IMAGE_W, CL_IMAGE_H);\n   const bool contrastOk = lastLineContrast >= AICORE_MIN_CONTRAST;\n   AicoreScan none = { 999, false };\n   if (!contrastOk) aicoreTrackMissAll();\n   AicoreScan s1 = contrastOk ? aicoreScanRow(img, CL_IMAGE_W, AICORE_SCANLINE_1, threshold, whiteLine, 0) : none;\n   AicoreScan s2 = contrastOk ? aicoreScanRow(img, CL_IMAGE_W, AICORE_SCANLINE_2, threshold, whiteLine, 1) : none;\n   AicoreScan s3 = contrastOk ? aicoreScanRow(img, CL_IMAGE_W, AICORE_SCANLINE_3, threshold, whiteLine, 2) : none;\n   esp_camera_fb_return(fb);\n   camUnlock();\n\n   int e1 = s1.error;\n   int e2 = s2.error;\n   int e3 = s3.error;\n   lastLineFrameAt = millis();\n   lastLineThreshold = threshold;\n   lastLineE1 = e1;\n   lastLineE2 = e2;\n   lastLineE3 = e3;\n   int rowsFound = (e1 != 999) + (e2 != 999) + (e3 != 999);\n   int oppositeRows = (s1.opposite ? 1 : 0) + (s2.opposite ? 1 : 0) + (s3.opposite ? 1 : 0);\n   lastLineHits = rowsFound;\n\n   // White chart while Black is selected (or the reverse): hold still.\n   // Do not send 999 — the car would treat that as a lost line and spin.\n   // Debounced: a single glare / chart-edge frame must not stop the car.\n   // Only if the wrong-colour chart fills the view for >1 s in a row.\n   static unsigned long oppositeSince = 0;\n   if (rowsFound == 0 && oppositeRows >= 2) {\n     if (oppositeSince == 0) oppositeSince = millis();\n     if (millis() - oppositeSince > 1000) {\n       lastLineVisionState = LINE_VISION_NO_LINE_AHEAD;\n       lastAutoMove = 'S';\n       lastLineErrPct = 0;\n       lastLineNxPct = 50;\n       lastBlackErrorSent = 999;\n       motorWriteBlackLineStop();\n       return;\n     }\n   } else {\n     oppositeSince = 0;\n   }\n\n  if (rowsFound == 0) {\n    // Line lost: tell the car (e1=e2=e3=999). The car coasts, then searches slowly.\n     lastLineVisionState = LINE_VISION_SEARCHING;\n     lastAutoMove = 'S';\n     lastLineErrPct = 0;\n     lastLineNxPct = 50;\n     lastBlackErrorSent = 999;\n   } else {\n     int ref = (e2 != 999) ? e2 : ((e1 != 999) ? e1 : e3);   // value shown in the app\n     int error = constrain(ref, -CL_MAX_ERROR, CL_MAX_ERROR);\n     lastLineVisionState = LINE_VISION_TRACKING;\n     lastLineSeenAt = millis();\n     lastLineErrPct = error;\n     lastLineNxPct = constrain(50 + error * 50 / CL_MAX_ERROR, 0, 100);\n     if (error > 5) lastLineTurnDirection = 1;\n     else if (error < -5) lastLineTurnDirection = -1;\n     lastAutoMove = error < -4 ? 'L' : (error > 4 ? 'R' : 'F');\n     lastBlackErrorSent = ref;\n   }\n   motorWriteAicoreLine(whiteLine, e1, e2, e3);\n }\n\n void runLineFollowOnce(bool followWhite) {\n   runCombineLineFollowOnce(followWhite);\n }\n \nvoid handleLineMode(bool followWhite) {\n  sendCors();\n  applyLineTuneArgs();\n  bool run = followWhite ? whiteLineFollowEnabled : lineFollowEnabled;\n   bool hasRunCommand = false;\n   if (controlServer.hasArg(\"run\")) {\n     hasRunCommand = true;\n     String r = controlServer.arg(\"run\");\n     r.trim();\n     r.toLowerCase();\n     run = (r == \"1\" || r == \"true\" || r == \"on\" || r == \"start\");\n   } else if (controlServer.hasArg(\"start\")) {\n     hasRunCommand = true;\n     run = true;\n   } else if (controlServer.hasArg(\"stop\")) {\n     hasRunCommand = true;\n     run = false;\n   }\n \n   // A plain GET is status polling from the app. It must never reset the\n   // follower state: resetting here every poll caused intermittent stops.\n   if (hasRunCommand) {\n     if (run) {\n       // Only one line mode at a time.\n       lineFollowEnabled = !followWhite;\n       whiteLineFollowEnabled = followWhite;\n       colorTrackEnabled = false;\n       colorTarget = COLOR_NONE;\n       lastLineVisionState = LINE_VISION_IDLE;\n       lastLineSeenAt = 0;\n       lineFollowStartedAt = millis();\n       lineTargetX = 0.5f;\n       if (!enterLineGrayCamera()) {\n         lineFollowEnabled = false;\n         whiteLineFollowEnabled = false;\n         run = false;\n         lastLineVisionState = LINE_VISION_CAPTURE_FAILED;\n       } else {\n        lastBlackErrorSent = 999;\n        lastLineTurnDirection = 0;\n        motorWriteBlackLineError(999);\n        motorWriteLineMaxSpeed(speedPctToLineMax(lastSpeedPct));\n        motorWriteLineGains(lineKp, lineKd, lineTuneRequestId);\n        applyLineHead(lineTuneRequestId);\n       }\n     } else {\n       lineFollowEnabled = false;\n       whiteLineFollowEnabled = false;\n       lastBlackErrorSent = 999;\n       lastLineTurnDirection = 0;\n       motorWriteBlackLineStop();\n       lastAutoMove = 'S';\n       lineNxSmooth = 0.5f;\n       lineTargetX = 0.5f;\n       lastLineVisionState = LINE_VISION_IDLE;\n       lastLineSeenAt = 0;\n       lineFollowStartedAt = 0;\n       // Stop: leave head where it is.\n       exitLineGrayCamera();\n     }\n   } else {\n     run = followWhite ? whiteLineFollowEnabled : lineFollowEnabled;\n   }\n \n   String body = \"{\";\n   body += \"\\\"ok\\\":1\";\n   body += \",\\\"run\\\":\";\n   body += (run ? \"1\" : \"0\");\n   body += \",\\\"mode\\\":\\\"\";\n   body += (followWhite ? \"white\" : \"black\");\n   body += \"\\\"\";\n   body += \",\\\"hits\\\":\";\n   body += String(lastLineHits);\n   body += \",\\\"nx\\\":\";\n   body += String(lastLineNxPct);\n   body += \",\\\"err\\\":\";\n   body += String(lastLineErrPct);\n   body += \",\\\"state\\\":\\\"\";\n   body += lineVisionStateName(lastLineVisionState);\n   body += \"\\\"\";\n   body += \",\\\"frameAge\\\":\";\n   body += String((unsigned long)(millis() - lastLineFrameAt));\n   body += \",\\\"errors\\\":[\";\n   body += String(lastLineE1) + \",\" + String(lastLineE2) + \",\" + String(lastLineE3);\n   body += \"],\\\"thr\\\":\";\n   body += String(lastLineThreshold);\n   body += \",\\\"contrast\\\":\";\n   body += String(lastLineContrast);\n   body += \",\\\"leftPwm\\\":\";\n   body += String(lastLineLeftPwm);\n   body += \",\\\"rightPwm\\\":\";\n   body += String(lastLineRightPwm);\n   body += \",\\\"move\\\":\\\"\";\n   body += String(lastAutoMove);\n   body += \"\\\",\\\"motorTuneAck\\\":{\";\n   body += \"\\\"pdSeq\\\":\";\n   body += String((unsigned long)motorAckPdSeq);\n   body += \",\\\"kp\\\":\";\n   body += String(motorAckKp, 2);\n   body += \",\\\"kd\\\":\";\n   body += String(motorAckKd, 2);\n   body += \",\\\"tiltSeq\\\":\";\n   body += String((unsigned long)motorAckTiltSeq);\n   body += \",\\\"panPin\\\":\";\n   body += String(motorAckPanPin);\n   body += \",\\\"pan\\\":\";\n   body += String(motorAckPan);\n   body += \",\\\"tiltPin\\\":\";\n   body += String(motorAckTiltPin);\n   body += \",\\\"tilt\\\":\";\n   body += String(motorAckTilt);\n   body += \"}\";\n   body += \"}\";\n   controlServer.send(200, \"application/json\", body);\n }\n \n void handleLine() { handleLineMode(false); }\n void handleWhiteLine() { handleLineMode(true); }\n \n void visionTask(void* /*pv*/) {\n   while (true) {\n     camHealthCheck();   // restart a frozen camera (no frame for 3 s while in use)\n     if (lineFollowEnabled || whiteLineFollowEnabled) {\n       runCombineLineFollowOnce(whiteLineFollowEnabled);\n       vTaskDelay(pdMS_TO_TICKS(CL_PROCESS_MS));\n     } else if (colorTrackEnabled) {\n       runColorFollowOnce();\n       vTaskDelay(pdMS_TO_TICKS(55));\n     } else {\n       vTaskDelay(pdMS_TO_TICKS(400));\n     }\n   }\n }\n \n void startCamera() {\n   if (!initCameraJpegColor()) {\n     while (true) delay(1000);\n   }\n }\n \n void streamVideo() {\n   WiFiClient client = streamServer.available();\n   if (!client) return;\n \n   client.println(\"HTTP/1.1 200 OK\");\n   client.println(\"Content-Type: multipart/x-mixed-replace; boundary=frame\");\n   client.println(\"Access-Control-Allow-Origin: *\");\n   client.println(\"Cache-Control: no-store\");\n   client.println();\n \n   while (client.connected()) {\n     // Stop grabbing as soon as line follow is requested, before the\n     // camera is switched to gray. Otherwise this task deinits underfoot\n     // and the detector steers from a torn frame.\n     const bool lineMode = lineFollowEnabled || whiteLineFollowEnabled;\n     if (lineMode) {\n       // One buffer for the whole run (no malloc / free per frame: that split the\n       // small DRAM into pieces without PSRAM).\n       static uint8_t* sendBuf = nullptr;\n       if (!sendBuf) sendBuf = (uint8_t*)malloc(LINE_PREVIEW_MAX);\n       size_t sendLen = 0;\n       if (previewMutex) xSemaphoreTake(previewMutex, portMAX_DELAY);\n       if (sendBuf && linePreviewReady && linePreviewJpg && linePreviewLen > 0 &&\n           linePreviewLen <= LINE_PREVIEW_MAX) {\n         memcpy(sendBuf, linePreviewJpg, linePreviewLen);\n         sendLen = linePreviewLen;\n       }\n       if (previewMutex) xSemaphoreGive(previewMutex);\n       if (sendLen > 0) {\n         client.printf(\n             \"--frame\\r\\nContent-Type: image/jpeg\\r\\nContent-Length: %u\\r\\n\\r\\n\",\n             (unsigned)sendLen);\n         client.write(sendBuf, sendLen);\n         client.println();\n       } else {\n         delay(30);\n       }\n       continue;\n     }\n\n     // Colour chase needs the sensor. Stream yields so vision can grab frames.\n     const bool colorMode = colorTrackEnabled;\n     if (!camLock(pdMS_TO_TICKS(colorMode ? 20 : 60))) {\n       delay(colorMode ? 40 : 10);\n       continue;\n     }\n     camera_fb_t* fb = camGrab();\n     if (!fb) {\n       camUnlock();\n       delay(5);\n       continue;\n     }\n\n     if (!psramFound()) {\n       // No PSRAM = one frame buffer. Copy the frame and give the camera back at\n       // once, so a slow phone / WiFi never holds the buffer (that froze the camera\n       // and starved the line / colour detection after 1-2 s).\n       static uint8_t* camCopy = nullptr;\n       static const size_t CAM_COPY_MAX = 32 * 1024;\n       if (!camCopy) camCopy = (uint8_t*)malloc(CAM_COPY_MAX);\n       size_t n = fb->len;\n       bool fits = camCopy && n <= CAM_COPY_MAX;\n       if (fits) memcpy(camCopy, fb->buf, n);\n       esp_camera_fb_return(fb);\n       camUnlock();\n       if (fits) {\n         client.printf(\n             \"--frame\\r\\nContent-Type: image/jpeg\\r\\nContent-Length: %u\\r\\n\\r\\n\",\n             (unsigned)n);\n         client.write(camCopy, n);\n         client.println();\n       }\n     } else {\n       client.printf(\n           \"--frame\\r\\nContent-Type: image/jpeg\\r\\nContent-Length: %u\\r\\n\\r\\n\",\n           fb->len);\n       client.write(fb->buf, fb->len);\n       client.println();\n\n       esp_camera_fb_return(fb);\n       camUnlock();\n     }\n\n     // Colour chase needs long yield; else pace to Settings FPS so SoftAP\n     // does not backlog HD JPEGs (that backlog is the \"minor delay\").\n     if (colorMode) {\n       delay(140);\n     } else {\n       int fps = streamFps;\n       if (fps < 7) fps = 7;\n       if (fps > 35) fps = 35;\n       unsigned long frameMs = 1000UL / (unsigned long)fps;\n       // Grab+send already used some time — only sleep the remainder.\n       static unsigned long lastFrameAt = 0;\n       unsigned long now = millis();\n       unsigned long elapsed = (lastFrameAt == 0) ? frameMs : (now - lastFrameAt);\n       if (elapsed < frameMs) delay(frameMs - elapsed);\n       lastFrameAt = millis();\n     }\n   }\n }\n \n void streamTask(void* /*pv*/) {\n   while (true) {\n     streamVideo();\n     vTaskDelay(1);\n   }\n }\n \n void setup() {\n   // GPIO1 and GPIO3 are the car link. Serial.begin() drives those same\n   // pins, and the motor board then reads the log bytes as V/L/R pivots.\n   delay(200);\n \n   camMutex = xSemaphoreCreateMutex();\n   motorMutex = xSemaphoreCreateMutex();\n   previewMutex = xSemaphoreCreateMutex();\n \n   motorSerial.begin(115200, SERIAL_8N1, 3, 1);\n   delay(50);\n   motorWriteBlackLineStop();\n \n   // Camera before Wi-Fi, same order as the working Downloads CAM sketches.\n   startCamera();\n \n   WiFi.mode(WIFI_AP);\n   WiFi.setSleep(false);\n   WiFi.softAPConfig(AP_IP, AP_GW, AP_SN);\n   WiFi.softAP(AP_SSID, AP_PASSWORD, AP_CHANNEL, 0, AP_MAX_CLIENTS);\n \n   controlServer.on(\"/\", handleRoot);\n   controlServer.on(\"/control\", HTTP_GET, handleControl);\n   controlServer.on(\"/control\", HTTP_OPTIONS, handleOptions);\n   controlServer.on(\"/speed\", HTTP_GET, handleSpeed);\n   controlServer.on(\"/speed\", HTTP_OPTIONS, handleOptions);\n   controlServer.on(\"/fps\", HTTP_GET, handleStreamFps);\n   controlServer.on(\"/fps\", HTTP_OPTIONS, handleOptions);\n   controlServer.on(\"/ping\", HTTP_GET, handlePing);\n   controlServer.on(\"/ping\", HTTP_OPTIONS, handleOptions);\n   controlServer.on(\"/capture\", HTTP_GET, handleCapture);\n   controlServer.on(\"/capture\", HTTP_OPTIONS, handleOptions);\n   controlServer.on(\"/jpg\", HTTP_GET, handleCapture);\n   controlServer.on(\"/jpg\", HTTP_OPTIONS, handleOptions);\n   controlServer.on(\"/color\", HTTP_GET, handleColor);\n   controlServer.on(\"/color\", HTTP_OPTIONS, handleOptions);\n   controlServer.on(\"/line\", HTTP_GET, handleLine);\n   controlServer.on(\"/line\", HTTP_OPTIONS, handleOptions);\n   controlServer.on(\"/white-line\", HTTP_GET, handleWhiteLine);\n   controlServer.on(\"/white-line\", HTTP_OPTIONS, handleOptions);\n   controlServer.on(\"/pantilt\", HTTP_GET, handlePanTilt);\n   controlServer.on(\"/pantilt\", HTTP_OPTIONS, handleOptions);\n   controlServer.begin();\n   streamServer.begin();\n \n   xTaskCreatePinnedToCore(streamTask, \"streamTask\", 8192, NULL, 1, NULL, 0);\n   xTaskCreatePinnedToCore(visionTask, \"visionTask\", 12288, NULL, 1, NULL, 1);\n }\n \n void loop() {\n   readMotorAcks();\n   controlServer.handleClient();\n   readMotorAcks();\n }\n";

function buildBotzieLedServoLib () {
    return `
void botzieReply(const String &msg);
void botzieSendStream(const String &msg);

#define BOTZIE_MAX_LEDS 8
#define BOTZIE_MAX_SERVO_COUNT 6
#if defined(ARDUINO_ARCH_ESP32)
#define BOTZIE_SERVO_MIN_US 500
#else
#define BOTZIE_SERVO_MIN_US 544
#define BOTZIE_SW_PWM_STEPS 20
#define BOTZIE_SW_PWM_TICK_US 500
#endif
#define BOTZIE_SERVO_MAX_US 2400
#define BOTZIE_SERVO_STOP_US 1500
#define BOTZIE_RADAR_MIN_ANGLE 0
#define BOTZIE_RADAR_MAX_ANGLE 180
#define BOTZIE_RADAR_STEP 2
#define BOTZIE_RADAR_MAX_CM 200

struct BotzieLedEntry {
  uint8_t pin;
  bool state;
  uint8_t brightness;
  bool hasHardwarePwm;
};

struct BotzieServoEntry {
  uint8_t pin;
  int angle;
  uint16_t maxAngle;
  bool attached;
};

BotzieLedEntry botzieLeds[BOTZIE_MAX_LEDS];
uint8_t botzieLedCount = 0;
Servo botzieServoPwm[BOTZIE_MAX_SERVO_COUNT];
BotzieServoEntry botzieServoReg[BOTZIE_MAX_SERVO_COUNT];
uint8_t botzieServoCount = 0;
Servo botzieRadarServo;
bool botzieRadarServoAttached = false;
int botzieRadarServoAttachedPin = -1;
String botzieLastReply = "";
#if defined(BOTZIE_CAM_ENABLED)
// D16 / D17 carry the ESP32-CAM UART: the ultrasonic sensor is off in camera mode.
int botzieTrigPin = -1;
int botzieEchoPin = -1;
#else
int botzieTrigPin = BOTZIE_TRIG_PIN;
int botzieEchoPin = BOTZIE_ECHO_PIN;
#endif
int botzieRadarServoPin = -1;
bool botzieRadarOn = false;
int botzieRadarAngle = BOTZIE_RADAR_MIN_ANGLE;
bool botzieRadarForward = true;
int botzieRadarBeepCm = 25;
unsigned long botzieRadarLastMs = 0;
#if !defined(ARDUINO_ARCH_ESP32)
uint8_t botzieSwPwmPhase = 0;
uint32_t botzieSwPwmLastUs = 0;
#endif

int botzieParsePinNumber(String pinText) {
  pinText.trim();
  pinText.toUpperCase();
  if (pinText.length() == 0) return -1;
  if (pinText.startsWith("A")) {
    return A0 + pinText.substring(1).toInt();
  }
  if (pinText.startsWith("D")) pinText = pinText.substring(1);
  if (pinText.length() == 0) return -1;
  for (unsigned int i = 0; i < pinText.length(); i++) {
    if (!isDigit(pinText[i])) return -1;
  }
  return pinText.toInt();
}

bool botzieIsMotorPin(int pin) {
#if defined(BOTZIE_KIT_IOT)
  (void)pin;
  return false;
#elif defined(BOTZIE_KIT_ROBOTICS)
  return pin == BOTZIE_MOTOR_FL1 || pin == BOTZIE_MOTOR_FL2 ||
         pin == BOTZIE_MOTOR_FR1 || pin == BOTZIE_MOTOR_FR2 ||
         pin == BOTZIE_MOTOR_BL1 || pin == BOTZIE_MOTOR_BL2 ||
         pin == BOTZIE_MOTOR_BR1 || pin == BOTZIE_MOTOR_BR2;
#elif defined(ARDUINO_ARCH_ESP32)
  return pin == BOTZIE_LEFT_A || pin == BOTZIE_LEFT_B ||
         pin == BOTZIE_RIGHT_A || pin == BOTZIE_RIGHT_B;
#else
  return pin == BOTZIE_LEFT_IN1 || pin == BOTZIE_LEFT_IN2 || pin == BOTZIE_LEFT_EN ||
         pin == BOTZIE_RIGHT_IN1 || pin == BOTZIE_RIGHT_IN2 || pin == BOTZIE_RIGHT_EN;
#endif
}

bool botzieIsEsp32OutputPin(int pin) {
  switch (pin) {
    case 4: case 5:
    case 13: case 14: case 16: case 17: case 18: case 19:
    case 21: case 22: case 23:
    case 25: case 26: case 27:
    case 32: case 33:
      return true;
    default:
      return false;
  }
}

bool botzieCamPinBlocked(int pin) {
#if defined(BOTZIE_CAM_ENABLED)
  return pin == 16 || pin == 17;
#else
  (void)pin;
  return false;
#endif
}

bool botzieIsLedPinOk(int pin) {
  if (pin < 0 || botzieIsMotorPin(pin) || botzieCamPinBlocked(pin)) return false;
#if defined(ARDUINO_ARCH_ESP32)
  return botzieIsEsp32OutputPin(pin);
#else
  return pin <= 19 && pin != BOTZIE_BT_RX && pin != BOTZIE_BT_TX;
#endif
}

bool botzieIsServoPinOk(int pin) {
  return botzieIsLedPinOk(pin);
}

#if !defined(ARDUINO_ARCH_ESP32)
bool botzieIsHwPwmPin(uint8_t pin) {
  switch (pin) {
    case 3: case 5: case 6: case 9: case 10: case 11: return true;
    default: return false;
  }
}
#endif

int botziePercentToDuty(int percent) {
  int clamped = constrain(percent, 0, 100);
  if (clamped <= 0) return 0;
  float t = clamped / 100.0f;
  int duty = (int)(255.0f * t * t + 0.5f);
  if (duty < 28) duty = 28;
  return constrain(duty, 0, 255);
}

#if defined(ARDUINO_ARCH_ESP32)
void botzieEsp32LedWrite(uint8_t index, uint8_t pin, uint32_t duty) {
  uint8_t ch = 4 + (index % 4);
  static bool attached[BOTZIE_MAX_LEDS] = {false};
  static uint8_t attachedPin[BOTZIE_MAX_LEDS] = {0};
#if defined(ESP_ARDUINO_VERSION_MAJOR) && (ESP_ARDUINO_VERSION_MAJOR >= 3)
  if (!attached[index] || attachedPin[index] != pin) {
    if (attached[index]) ledcDetach(attachedPin[index]);
    ledcAttach(pin, 5000, 8);
    attached[index] = true;
    attachedPin[index] = pin;
  }
  ledcWrite(pin, duty);
#else
  if (!attached[index] || attachedPin[index] != pin) {
    if (attached[index]) ledcDetachPin(attachedPin[index]);
    ledcSetup(ch, 5000, 8);
    ledcAttachPin(pin, ch);
    attached[index] = true;
    attachedPin[index] = pin;
  }
  ledcWrite(ch, duty);
#endif
}
#endif

void botzieApplyLed(uint8_t index) {
  if (index >= botzieLedCount) return;
  BotzieLedEntry& led = botzieLeds[index];
  int duty = led.state ? botziePercentToDuty(led.brightness) : 0;
#if defined(ARDUINO_ARCH_ESP32)
  botzieEsp32LedWrite(index, led.pin, (uint32_t)duty);
#else
  if (led.hasHardwarePwm) analogWrite(led.pin, duty);
  else if (!led.state || led.brightness == 0) digitalWrite(led.pin, LOW);
#endif
}

int botzieLedIndexForPin(int pin) {
  if (!botzieIsLedPinOk(pin)) return -1;
  for (uint8_t i = 0; i < botzieLedCount; i++) {
    if (botzieLeds[i].pin == (uint8_t)pin) return i;
  }
  if (botzieLedCount >= BOTZIE_MAX_LEDS) return -1;
  uint8_t index = botzieLedCount++;
  botzieLeds[index].pin = (uint8_t)pin;
  botzieLeds[index].state = false;
  botzieLeds[index].brightness = 60;
  pinMode(pin, OUTPUT);
  digitalWrite(pin, LOW);
#if defined(ARDUINO_ARCH_ESP32)
  botzieLeds[index].hasHardwarePwm = true;
  botzieEsp32LedWrite(index, (uint8_t)pin, 0);
#else
  botzieLeds[index].hasHardwarePwm = botzieIsHwPwmPin((uint8_t)pin);
  analogWrite(pin, 0);
#endif
  return index;
}

void botzieSetLedBrightness(uint8_t index, int nextBrightness) {
  if (index >= botzieLedCount) return;
  int pct = constrain(nextBrightness, 0, 100);
  botzieLeds[index].brightness = pct;
  botzieLeds[index].state = pct > 0;
  botzieApplyLed(index);
  botzieLastReply = "brightness:D" + String(botzieLeds[index].pin) + ":" + String(botzieLeds[index].brightness);
  botzieReply(botzieLastReply);
}

void botzieSetLedState(uint8_t index, bool nextState) {
  if (index >= botzieLedCount) return;
  botzieLeds[index].state = nextState;
  botzieApplyLed(index);
  botzieLastReply = "led:D" + String(botzieLeds[index].pin) + ":" + String(nextState ? 1 : 0);
  botzieReply(botzieLastReply);
}

void botzieAllLedsOff() {
  for (uint8_t i = 0; i < botzieLedCount; i++) {
    botzieLeds[i].state = false;
    botzieApplyLed(i);
  }
}

bool botzieHandleLedCommand(const String &incoming) {
  String low = incoming;
  low.trim();
  low.toLowerCase();
  if (low == "list") {
    String out = "leds:" + String(botzieLedCount);
    for (uint8_t i = 0; i < botzieLedCount; i++) {
      out += ";D" + String(botzieLeds[i].pin) + "=" + String(botzieLeds[i].state ? 1 : 0) +
             "@" + String(botzieLeds[i].brightness);
    }
    botzieLastReply = out;
    botzieReply(out);
    return true;
  }
  if (!low.startsWith("led:")) return false;
  String payload = low.substring(4);
  int firstSep = payload.indexOf(':');
  if (firstSep < 0) return true;
  int index = botzieLedIndexForPin(botzieParsePinNumber(payload.substring(0, firstSep)));
  if (index < 0) {
    botzieLastReply = String("err:pin:") + payload.substring(0, firstSep);
    botzieReply(botzieLastReply);
    return true;
  }
  String stateText = payload.substring(firstSep + 1);
  if (stateText.startsWith("brightness:")) {
    botzieSetLedBrightness((uint8_t)index, stateText.substring(11).toInt());
    return true;
  }
  bool nextState = stateText == "on" || stateText == "1" || stateText == "true";
  botzieSetLedState((uint8_t)index, nextState);
  return true;
}

int botzieAngleToMicros(int angle, uint16_t maxAngle) {
  if (maxAngle >= 360) {
    if (angle <= 0) return BOTZIE_SERVO_STOP_US;
    if (angle <= 180) return (int)map((long)angle, 0, 180, (long)BOTZIE_SERVO_STOP_US, (long)BOTZIE_SERVO_MIN_US);
    return (int)map((long)angle, 180, 360, (long)BOTZIE_SERVO_STOP_US, (long)BOTZIE_SERVO_MAX_US);
  }
  return (int)map((long)angle, 0, (long)maxAngle, (long)BOTZIE_SERVO_MIN_US, (long)BOTZIE_SERVO_MAX_US);
}

void botzieWriteServoAngle(uint8_t index, int angle) {
  BotzieServoEntry& entry = botzieServoReg[index];
#if defined(ARDUINO_ARCH_ESP32)
  botzieServoPwm[index].writeMicroseconds(botzieAngleToMicros(angle, entry.maxAngle));
#else
  if (entry.maxAngle >= 360) {
    botzieServoPwm[index].writeMicroseconds(botzieAngleToMicros(angle, entry.maxAngle));
  } else {
    botzieServoPwm[index].write(constrain(angle, 0, 180));
  }
#endif
}

#if defined(ARDUINO_ARCH_ESP32)
bool botzieServoTimersReady = false;
void botzieEnsureServoTimers() {
  if (botzieServoTimersReady) return;
  ESP32PWM::allocateTimer(2);
  ESP32PWM::allocateTimer(3);
  botzieServoTimersReady = true;
}
#endif

void botzieEnsureServoAttached(uint8_t index) {
  if (index >= botzieServoCount) return;
  BotzieServoEntry& entry = botzieServoReg[index];
  if (entry.attached) return;
#if defined(ARDUINO_ARCH_ESP32)
  botzieEnsureServoTimers();
  botzieServoPwm[index].setPeriodHertz(50);
#endif
  botzieServoPwm[index].attach(entry.pin, BOTZIE_SERVO_MIN_US, BOTZIE_SERVO_MAX_US);
  entry.attached = true;
}

void botzieStopContinuousServo(uint8_t index) {
  botzieEnsureServoAttached(index);
  botzieServoPwm[index].writeMicroseconds(BOTZIE_SERVO_STOP_US);
  delay(30);
  botzieServoPwm[index].detach();
  botzieServoReg[index].attached = false;
  botzieServoReg[index].angle = 0;
}

int botzieServoIndexForPin(int pin) {
  if (!botzieIsServoPinOk(pin)) return -1;
  for (uint8_t i = 0; i < botzieServoCount; i++) {
    if (botzieServoReg[i].pin == (uint8_t)pin) return i;
  }
  if (botzieServoCount >= BOTZIE_MAX_SERVO_COUNT) return -1;
  uint8_t index = botzieServoCount++;
  botzieServoReg[index].pin = (uint8_t)pin;
  botzieServoReg[index].angle = 90;
  botzieServoReg[index].maxAngle = 180;
  botzieServoReg[index].attached = false;
  botzieEnsureServoAttached(index);
  botzieWriteServoAngle(index, 90);
  delay(30);
  return index;
}

void botzieSetServoRange(uint8_t index, int requestedMax) {
  if (index >= botzieServoCount) return;
  uint16_t normalized = (requestedMax >= 360) ? 360 : 180;
  BotzieServoEntry& entry = botzieServoReg[index];
  entry.maxAngle = normalized;
  entry.angle = constrain(entry.angle, 0, (int)normalized);
  if (normalized >= 360 && entry.angle <= 0) {
    botzieStopContinuousServo(index);
  } else {
    botzieEnsureServoAttached(index);
    botzieWriteServoAngle(index, entry.angle);
  }
  botzieLastReply = "range:D" + String(entry.pin) + ":" + String(normalized);
  botzieReply(botzieLastReply);
}

void botzieMoveServo(uint8_t index, int angle) {
  if (index >= botzieServoCount) return;
  BotzieServoEntry& entry = botzieServoReg[index];
  angle = constrain(angle, 0, (int)entry.maxAngle);
  if (entry.maxAngle >= 360 && angle <= 0) {
    botzieStopContinuousServo(index);
    botzieLastReply = "ok:servo:D" + String(entry.pin) + ":0";
    botzieReply(botzieLastReply);
    return;
  }
  botzieEnsureServoAttached(index);
#if defined(ARDUINO_ARCH_ESP32)
  botzieWriteServoAngle(index, angle);
  entry.angle = angle;
  botzieLastReply = "servo:D" + String(entry.pin) + ":" + String(angle);
  botzieReply(botzieLastReply);
#else
  if (entry.maxAngle >= 360) {
    botzieWriteServoAngle(index, angle);
    entry.angle = angle;
    delay(80);
    botzieLastReply = "ok:servo:D" + String(entry.pin) + ":" + String(angle);
    botzieReply(botzieLastReply);
    return;
  }
  int from = entry.angle;
  int dir = (angle > from) ? 1 : -1;
  if (from == angle) {
    botzieWriteServoAngle(index, angle);
  } else {
    for (int a = from; a != angle; ) {
      int next = a + dir;
      if ((dir > 0 && next > angle) || (dir < 0 && next < angle)) next = angle;
      botzieWriteServoAngle(index, next);
      a = next;
      delay(12);
    }
  }
  entry.angle = angle;
  delay(80);
  botzieLastReply = "ok:servo:D" + String(entry.pin) + ":" + String(angle);
  botzieReply(botzieLastReply);
#endif
}

#if defined(BOTZIE_ZA_ENABLED)
bool botzieZaSetPinAngle(int pin, int angle);
#endif

bool botzieHandleServoCommand(const String &incoming) {
  String low = incoming;
  low.trim();
  low.toLowerCase();
  if (!low.startsWith("servo:")) return false;
  String payload = low.substring(6);
  int sep = payload.indexOf(':');
#if defined(BOTZIE_ZA_ENABLED)
  // A pin used by a Servo Step block is driven by the step engine (one Servo per pin).
  if (sep >= 0) {
    String zaRest = payload.substring(sep + 1);
    if (!zaRest.startsWith("range:") && zaRest != "stop" &&
        botzieZaSetPinAngle(botzieParsePinNumber(payload.substring(0, sep)), zaRest.toInt())) {
      return true;
    }
  }
#endif
  if (sep < 0) {
    if (botzieServoCount == 0) {
      botzieLastReply = "err:need pin";
      botzieReply(botzieLastReply);
      return true;
    }
    botzieMoveServo(0, payload.toInt());
    return true;
  }
  int pin = botzieParsePinNumber(payload.substring(0, sep));
  String rest = payload.substring(sep + 1);
  int index = botzieServoIndexForPin(pin);
  if (index < 0) {
    botzieLastReply = "err:pin:" + payload.substring(0, sep);
    botzieReply(botzieLastReply);
    return true;
  }
  if (rest.startsWith("range:")) {
    botzieSetServoRange((uint8_t)index, rest.substring(6).toInt());
    return true;
  }
  if (rest == "stop") {
    botzieMoveServo((uint8_t)index, 0);
    return true;
  }
  botzieMoveServo((uint8_t)index, rest.toInt());
  return true;
}

void botzieBuzzerBeep(int ms) {
#if defined(BOTZIE_KIT_IOT)
  (void)ms;
  return;
#endif
  if (botzieRadarServoPin == BOTZIE_BUZZER_PIN) return;
#if defined(BOTZIE_ZA_MATRIX_PIN)
  if (BOTZIE_ZA_MATRIX_PIN == BOTZIE_BUZZER_PIN) return;
#endif
  ms = constrain(ms, 8, 120);
  pinMode(BOTZIE_BUZZER_PIN, OUTPUT);
  digitalWrite(BOTZIE_BUZZER_PIN, HIGH);
  delay((unsigned long)ms);
  digitalWrite(BOTZIE_BUZZER_PIN, LOW);
}

void botzieDetachRadarServo() {
  if (!botzieRadarServoAttached) return;
  botzieRadarServo.detach();
  botzieRadarServoAttached = false;
  botzieRadarServoAttachedPin = -1;
}

void botzieAttachRadarServo() {
  if (botzieRadarServoPin < 0) return;
  if (botzieRadarServoAttached && botzieRadarServoAttachedPin == botzieRadarServoPin) return;
  botzieDetachRadarServo();
  for (uint8_t i = 0; i < botzieServoCount; i++) {
    if (botzieServoReg[i].pin == (uint8_t)botzieRadarServoPin && botzieServoReg[i].attached) {
      botzieServoPwm[i].detach();
      botzieServoReg[i].attached = false;
    }
  }
#if defined(ARDUINO_ARCH_ESP32)
  botzieEnsureServoTimers();
  botzieRadarServo.setPeriodHertz(50);
#endif
  botzieRadarServo.attach((uint8_t)botzieRadarServoPin, BOTZIE_SERVO_MIN_US, BOTZIE_SERVO_MAX_US);
  botzieRadarServo.write(botzieRadarAngle);
  botzieRadarServoAttached = true;
  botzieRadarServoAttachedPin = botzieRadarServoPin;
}

void botzieApplyUltrasonicPins() {
  if (botzieTrigPin < 0 || botzieEchoPin < 0) return;
  pinMode((uint8_t)botzieTrigPin, OUTPUT);
  pinMode((uint8_t)botzieEchoPin, INPUT);
  digitalWrite((uint8_t)botzieTrigPin, LOW);
}

long botzieReadDistanceCm() {
  if (botzieTrigPin < 0 || botzieEchoPin < 0) return -1;
  digitalWrite((uint8_t)botzieTrigPin, LOW);
  delayMicroseconds(2);
  digitalWrite((uint8_t)botzieTrigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite((uint8_t)botzieTrigPin, LOW);
  long duration = pulseIn((uint8_t)botzieEchoPin, HIGH, 30000UL);
  if (duration <= 0) return -1;
  long cm = (long)(duration * 0.0343 / 2);
  if (cm <= 0 || cm > BOTZIE_RADAR_MAX_CM) return BOTZIE_RADAR_MAX_CM;
  return cm;
}

bool botzieRadarPinsReady() {
  return botzieTrigPin >= 0 && botzieEchoPin >= 0 && botzieRadarServoPin >= 0;
}

void botzieSetRadarServoPin(int pin) {
  if (!botzieIsServoPinOk(pin)) return;
  if (pin == botzieRadarServoPin && botzieRadarServoAttached) return;
  botzieDetachRadarServo();
  botzieRadarServoPin = pin;
  botzieRadarAngle = BOTZIE_RADAR_MIN_ANGLE;
  botzieRadarForward = true;
  if (botzieRadarOn) botzieAttachRadarServo();
}

bool botzieHandleRadarCommand(const String &incoming) {
  String low = incoming;
  low.trim();
  low.toLowerCase();
  if (low == "start") low = "radar:on";
  if (!low.startsWith("radar:")) return false;
  String payload = low.substring(6);
  if (payload == "on" || payload == "start" || payload == "1") {
    botzieRadarOn = true;
    botzieRadarLastMs = 0;
    botzieAttachRadarServo();
    botzieLastReply = "radar:on";
    botzieReply(botzieLastReply);
    return true;
  }
  if (payload == "off" || payload == "0") {
    botzieRadarOn = false;
    digitalWrite(BOTZIE_BUZZER_PIN, LOW);
    botzieLastReply = "radar:off";
    botzieReply(botzieLastReply);
    return true;
  }
  if (payload.startsWith("beep:")) {
    botzieRadarBeepCm = constrain(payload.substring(5).toInt(), 5, 100);
    botzieLastReply = "radar:beep:" + String(botzieRadarBeepCm);
    botzieReply(botzieLastReply);
    return true;
  }
  if (payload.startsWith("trig:")) {
    int pin = botzieParsePinNumber(payload.substring(5));
    if (pin >= 0 && !botzieCamPinBlocked(pin)) {
      botzieTrigPin = pin;
      botzieApplyUltrasonicPins();
      botzieLastReply = String("radar:trig:D") + String(botzieTrigPin);
      botzieReply(botzieLastReply);
    }
    return true;
  }
  if (payload.startsWith("echo:")) {
    int pin = botzieParsePinNumber(payload.substring(5));
    if (pin >= 0 && !botzieCamPinBlocked(pin)) {
      botzieEchoPin = pin;
      botzieApplyUltrasonicPins();
      botzieLastReply = String("radar:echo:D") + String(botzieEchoPin);
      botzieReply(botzieLastReply);
    }
    return true;
  }
  if (payload.startsWith("servo:") || payload.startsWith("pin:")) {
    int skip = payload.startsWith("servo:") ? 6 : 4;
    int pin = botzieParsePinNumber(payload.substring(skip));
    botzieSetRadarServoPin(pin);
    botzieLastReply = String("radar:servo:D") + String(botzieRadarServoPin);
    botzieReply(botzieLastReply);
    return true;
  }
  return true;
}

void botzieRadarTick() {
  if (!botzieRadarOn || !botzieRadarPinsReady()) return;
  unsigned long now = millis();
  if (now - botzieRadarLastMs < 15) return;
  botzieRadarLastMs = now;
  botzieAttachRadarServo();
  botzieRadarServo.write(botzieRadarAngle);
  long dist = botzieReadDistanceCm();
  if (dist < 0) dist = BOTZIE_RADAR_MAX_CM;
  String stream = String(botzieRadarAngle) + "," + String(dist) + ";";
  botzieLastReply = stream;
  botzieSendStream(stream);
  if (dist > 0 && dist <= botzieRadarBeepCm) {
    botzieBuzzerBeep(map(constrain((int)dist, 1, 50), 1, 50, 70, 12));
  }
  if (botzieRadarForward) {
    botzieRadarAngle += BOTZIE_RADAR_STEP;
    if (botzieRadarAngle >= BOTZIE_RADAR_MAX_ANGLE) {
      botzieRadarAngle = BOTZIE_RADAR_MAX_ANGLE;
      botzieRadarForward = false;
    }
  } else {
    botzieRadarAngle -= BOTZIE_RADAR_STEP;
    if (botzieRadarAngle <= BOTZIE_RADAR_MIN_ANGLE) {
      botzieRadarAngle = BOTZIE_RADAR_MIN_ANGLE;
      botzieRadarForward = true;
    }
  }
}

#define BOTZIE_MAP_MAX 24
String botzieMapCmd[BOTZIE_MAP_MAX];
uint8_t botzieMapAct[BOTZIE_MAP_MAX];
uint8_t botzieMapCount = 0;

void botzieRegisterCommand(const String &key, uint8_t act) {
  String k = key;
  k.trim();
  k.toLowerCase();
  if (k.length() == 0 || act == 0 || botzieMapCount >= BOTZIE_MAP_MAX) return;
  for (uint8_t i = 0; i < botzieMapCount; i++) {
    if (botzieMapCmd[i] == k) {
      botzieMapAct[i] = act;
      return;
    }
  }
  botzieMapCmd[botzieMapCount] = k;
  botzieMapAct[botzieMapCount] = act;
  botzieMapCount++;
}

uint8_t botzieLookupMapped(const String &low) {
  for (uint8_t i = 0; i < botzieMapCount; i++) {
    if (low == botzieMapCmd[i]) return botzieMapAct[i];
  }
  return 0;
}

#if !defined(ARDUINO_ARCH_ESP32)
void botzieServiceSoftwarePwm() {
  uint32_t now = micros();
  if ((uint32_t)(now - botzieSwPwmLastUs) < BOTZIE_SW_PWM_TICK_US) return;
  botzieSwPwmLastUs = now;
  botzieSwPwmPhase = (botzieSwPwmPhase + 1) % BOTZIE_SW_PWM_STEPS;
  for (uint8_t i = 0; i < botzieLedCount; i++) {
    if (botzieLeds[i].hasHardwarePwm) continue;
    uint8_t steps = (uint16_t)botzieLeds[i].brightness * BOTZIE_SW_PWM_STEPS / 100;
    bool on = botzieLeds[i].state && botzieSwPwmPhase < steps;
    digitalWrite(botzieLeds[i].pin, on ? HIGH : LOW);
  }
}
#endif
`;
}

function addGenerator (Blockly) {
    const order = Blockly.Arduino.ORDER_ATOMIC || 0;

    // Used by the Motor Setup block to show the right motors/pins for the kit.
    Blockly.botzieMotorKitKey = () => botzieMotorKitKey(Blockly);

    function ensureBotzieEsp32 (Blockly) {
        if (Blockly.Arduino.definitions_.botzie_pins) {
            return;
        }
        const profile = resolveBotzieProfile(Blockly);
        Blockly.Arduino.includes_.botzie_ble = '#include <BLEDevice.h>\n#include <BLEServer.h>\n#include <BLEUtils.h>\n#include <esp_gap_ble_api.h>\n#include <ESP32Servo.h>\n#include "driver/dac.h"\n#include <string.h>';
        Blockly.Arduino.definitions_.botzie_pins = buildEsp32PinDefines(profile, Blockly);
        Blockly.Arduino.definitions_.botzie_vars = `
#if defined(BOTZIE_USE_CLASSIC)
BluetoothSerial SerialBT;
#endif
BLEServer* botzieBleServer = nullptr;
BLECharacteristic* botzieBleCommandCharacteristic = nullptr;
#define BOTZIE_CMD_Q 16
#define BOTZIE_CMD_LEN 160
char botzieCmdQ[BOTZIE_CMD_Q][BOTZIE_CMD_LEN];
volatile uint8_t botzieQHead = 0;
volatile uint8_t botzieQTail = 0;
bool botzieBleConnected = false;
bool botzieClassicEnabled = false;
bool botzieBleEnabled = false;
int botzieMotorSpeed = 200;
int botzieLeftSpeed = 200;
int botzieRightSpeed = 200;
String botzieLastCommand = "";
String botzieInputBuffer = "";
unsigned long botzieLastReadMs = 0;
const unsigned long botzieFlushMs = 15;
bool botzieWifiEnabled = false;
bool botzieWifiApMode = false;
char botzieBleName[32] = "Botzie";
char botzieMotionCmd = 'n';
unsigned long botzieLastCmdMs = 0;
unsigned long botzieSteerStartMs = 0;
String botzieWifiDriveCmd = "none";
String botzieLastMovement = "";
bool botzieWifiPaused = false;
unsigned long botzieTelemTickMs = 0;
unsigned long botzieTotalMoveMs = 0;
float botzieTotalDistance = 0.0f;
String botzieTelemMode = "manual";
String botzieTelemDirection = "stop";
String botzieTelemCommand = "stop";
float botzieTelemAngle = 0.0f;
static const float BOTZIE_DISTANCE_SCALE = 0.35f;
`;
        Blockly.Arduino.definitions_.botzie_motor_helpers = `
#if defined(ARDUINO_ARCH_ESP32)
static bool botzieIsBootStrapPin(uint8_t pin) {
#if (defined(BOTZIE_CAM_ENABLED) || defined(BOTZIE_VISION_ENABLED)) && defined(BOTZIE_KIT_ROBOTICS)
  // Camera line follow needs real PWM on the M1 / M2 pins (15 is one of them).
  if (pin == BOTZIE_MOTOR_BL1 || pin == BOTZIE_MOTOR_BL2 ||
      pin == BOTZIE_MOTOR_BR1 || pin == BOTZIE_MOTOR_BR2) return false;
#endif
  return pin == 0 || pin == 2 || pin == 12 || pin == 15;
}
// Motor LEDC channels stay on 0-3 / 8-11 (ESP32Servo timers 0/1).
// ESP32Servo uses timers 2/3 = channels 4-7 / 12-15, so servos never share a motor channel.
static uint8_t botzieRoboticsChannel(uint8_t pin) {
#if defined(BOTZIE_KIT_ROBOTICS)
  if (pin == BOTZIE_MOTOR_FL1) return 0;
  if (pin == BOTZIE_MOTOR_FL2) return 1;
  if (pin == BOTZIE_MOTOR_FR1) return 2;
  if (pin == BOTZIE_MOTOR_FR2) return 3;
  if (pin == BOTZIE_MOTOR_BL1) return 8;
  if (pin == BOTZIE_MOTOR_BL2) return 9;
  if (pin == BOTZIE_MOTOR_BR1) return 10;
  if (pin == BOTZIE_MOTOR_BR2) return 11;
#elif !defined(BOTZIE_KIT_ZAPPIE)
  if (pin == BOTZIE_LEFT_A) return 0;
  if (pin == BOTZIE_LEFT_B) return 1;
  if (pin == BOTZIE_RIGHT_A) return 2;
  if (pin == BOTZIE_RIGHT_B) return 3;
#endif
  return pin % 16;
}
static void botzieEsp32PwmWrite(uint8_t pin, uint32_t val) {
  if (botzieIsBootStrapPin(pin)) {
    digitalWrite(pin, val > 0 ? HIGH : LOW);
    return;
  }
#if defined(ESP_ARDUINO_VERSION_MAJOR) && (ESP_ARDUINO_VERSION_MAJOR >= 3)
  ledcWrite(pin, val);
#else
  ledcWrite(botzieRoboticsChannel(pin), val);
#endif
}
void botzieAttachMotors() {
  dac_output_disable(DAC_CHANNEL_1);
  dac_output_disable(DAC_CHANNEL_2);
  pinMode(0, INPUT_PULLUP);
#if defined(BOTZIE_KIT_ROBOTICS)
  const uint8_t pins[8] = {
    BOTZIE_MOTOR_FL1, BOTZIE_MOTOR_FL2, BOTZIE_MOTOR_FR1, BOTZIE_MOTOR_FR2,
    BOTZIE_MOTOR_BL1, BOTZIE_MOTOR_BL2, BOTZIE_MOTOR_BR1, BOTZIE_MOTOR_BR2
  };
  for (int i = 0; i < 8; i++) {
    uint8_t pin = pins[i];
    pinMode(pin, OUTPUT);
    digitalWrite(pin, LOW);
    if (botzieIsBootStrapPin(pin)) continue;
#if defined(ESP_ARDUINO_VERSION_MAJOR) && (ESP_ARDUINO_VERSION_MAJOR >= 3)
    ledcAttach(pin, 500, 8);
    ledcWrite(pin, 0);
#else
    uint8_t ch = botzieRoboticsChannel(pin);
    ledcSetup(ch, 500, 8);
    ledcAttachPin(pin, ch);
    ledcWrite(ch, 0);
#endif
  }
#else
  const uint8_t pins[4] = {BOTZIE_LEFT_A, BOTZIE_LEFT_B, BOTZIE_RIGHT_A, BOTZIE_RIGHT_B};
  for (int i = 0; i < 4; i++) {
    uint8_t pin = pins[i];
    pinMode(pin, OUTPUT);
    digitalWrite(pin, LOW);
#if defined(ESP_ARDUINO_VERSION_MAJOR) && (ESP_ARDUINO_VERSION_MAJOR >= 3)
    ledcAttach(pin, 5000, 8);
    ledcWrite(pin, 0);
#else
    uint8_t ch = botzieRoboticsChannel(pin);
    ledcSetup(ch, 5000, 8);
    ledcAttachPin(pin, ch);
    ledcWrite(ch, 0);
#endif
  }
#endif
}
static void botzieDriveSide(uint8_t pinIna, uint8_t pinInb, int speed, bool forward) {
  speed = constrain(abs(speed), 0, 255);
  if (speed == 0) {
    botzieEsp32PwmWrite(pinIna, 0);
    botzieEsp32PwmWrite(pinInb, 0);
    return;
  }
  if (forward) {
    botzieEsp32PwmWrite(pinIna, 0);
    botzieEsp32PwmWrite(pinInb, (uint32_t)speed);
  } else {
    botzieEsp32PwmWrite(pinIna, (uint32_t)speed);
    botzieEsp32PwmWrite(pinInb, 0);
  }
}
#endif
`;
        Blockly.Arduino.definitions_.botzie_led_servo = buildBotzieLedServoLib();
        Blockly.Arduino.definitions_.botzie_functions = `
void botzieReply(const String &msg);

String botzieNormalizeCmd(const String &cmdRaw) {
  String cmd;
  for (unsigned int i = 0; i < cmdRaw.length(); i++) {
    char c = cmdRaw.charAt(i);
    if (c == '\\0' || c == '\\r' || c == '\\n') continue;
    if ((unsigned char)c < 32) continue;
    cmd += c;
  }
  cmd.trim();
  return cmd;
}

void botzieTracePrefix() {
  Serial.print(botzieBleName);
  Serial.print(" : ");
}

void botzieLogAppBytes(const char* src, const char* data, size_t len) {
  Serial.print("APP ");
  Serial.print(src);
  Serial.print(": ");
  if (data == NULL || len == 0) {
    Serial.println("(empty)");
    return;
  }
  for (size_t i = 0; i < len; i++) {
    char c = data[i];
    if (c == '\\r') Serial.print("[CR]");
    else if (c == '\\n') Serial.print("[LF]");
    else if ((unsigned char)c >= 32 && (unsigned char)c < 127) Serial.print(c);
    else {
      Serial.print('[');
      Serial.print((unsigned char)c, HEX);
      Serial.print(']');
    }
  }
  Serial.println();
}

void botzieTraceRx(const String &cmdRaw) {
  botzieLogAppBytes("CMD", cmdRaw.c_str(), cmdRaw.length());
}

void botzieTraceTx(const String &msg) {
  if (msg.startsWith("ERR:")) return;
  botzieTracePrefix();
  Serial.println(msg);
}

bool botzieHandleTerminalInput(const String &cmdRaw) {
  String cmd = botzieNormalizeCmd(cmdRaw);
  if (cmd.length() == 0) return false;
  String lower = cmd;
  lower.toLowerCase();
  if (lower.startsWith("log:")) {
    String text = cmd.substring(4);
    text.trim();
    botzieTracePrefix();
    Serial.println(text);
    botzieReply(String("LOG:") + text);
    return true;
  }
  if (lower.startsWith("terminal ") || lower.startsWith("term ")) {
    int sp = cmd.indexOf(' ');
    String text = cmd.substring(sp + 1);
    text.trim();
    botzieTracePrefix();
    Serial.println(text);
    botzieReply(String("LOG:") + text);
    return true;
  }
  if (lower.startsWith("graph,")) {
    botzieTracePrefix();
    Serial.println(cmd);
    botzieReply(cmd);
    return true;
  }
  return false;
}

bool botzieHandleBlockzieBleProtocol(const String &cmdRaw) {
  String cmd = botzieNormalizeCmd(cmdRaw);
  if (cmd.length() == 0) return true;
  if (cmd.equalsIgnoreCase("READY") || cmd.equalsIgnoreCase("PING")) {
    botzieReply("OK");
    return true;
  }
  if (cmd.startsWith("READ_ANALOG")) {
    int pin = 0;
    if (sscanf(cmd.c_str(), "READ_ANALOG %d", &pin) == 1) {
      botzieReply(String("ANALOG_VALUE ") + String(analogRead(pin)));
      return true;
    }
  }
  int pin = 0;
  int val = 0;
  char mode[16];
  if (sscanf(cmd.c_str(), "SET_PIN_MODE %d %15s", &pin, mode) == 2) {
    if (!strcmp(mode, "OUTPUT")) pinMode(pin, OUTPUT);
    else if (!strcmp(mode, "INPUT_PULLUP")) pinMode(pin, INPUT_PULLUP);
    else pinMode(pin, INPUT);
    botzieReply("Command Executed");
    return true;
  }
  if (sscanf(cmd.c_str(), "SET_DIGITAL_OUTPUT %d %d", &pin, &val) == 2) {
    pinMode(pin, OUTPUT);
    digitalWrite(pin, val ? HIGH : LOW);
    botzieReply("Command Executed");
    return true;
  }
  if (sscanf(cmd.c_str(), "SET_PWM_OUTPUT %d %d", &pin, &val) == 2) {
    int index = botzieLedIndexForPin(pin);
    if (index >= 0) botzieSetLedBrightness((uint8_t)index, map(constrain(val, 0, 255), 0, 255, 0, 100));
    botzieReply("Command Executed");
    return true;
  }
  if (sscanf(cmd.c_str(), "SET_SERVO_OUTPUT %d %d", &pin, &val) == 2) {
    int index = botzieServoIndexForPin(pin);
    if (index >= 0) botzieMoveServo((uint8_t)index, val);
    botzieReply("Command Executed");
    return true;
  }
  if (cmd.startsWith("DIGITAL_READ")) {
    if (sscanf(cmd.c_str(), "DIGITAL_READ %d", &pin) == 1) {
      botzieReply(String("DIGITAL_VALUE ") + String(digitalRead(pin)));
    }
    return true;
  }
  if (sscanf(cmd.c_str(), "DIGITAL_WRITE %d %d", &pin, &val) == 2) {
    digitalWrite(pin, val ? HIGH : LOW);
    botzieReply("Command Executed");
    return true;
  }
  if (cmd.startsWith("TM1637_")) {
    botzieReply("Command Executed");
    return true;
  }
  return false;
}

void botzieHandleCommand(const String &cmdRaw);

void botzieEnqueueCommand(const String &cmdRaw) {
  String n = botzieNormalizeCmd(cmdRaw);
  if (n.length() == 0 || n.length() >= BOTZIE_CMD_LEN) return;
  uint8_t next = (uint8_t)((botzieQHead + 1) % BOTZIE_CMD_Q);
  if (next == botzieQTail) botzieQTail = (uint8_t)((botzieQTail + 1) % BOTZIE_CMD_Q);
  n.toCharArray(botzieCmdQ[botzieQHead], BOTZIE_CMD_LEN);
  botzieQHead = next;
}

void botzieDrainCommandQueue() {
  while (botzieQTail != botzieQHead) {
    String c = String(botzieCmdQ[botzieQTail]);
    botzieQTail = (uint8_t)((botzieQTail + 1) % BOTZIE_CMD_Q);
    botzieHandleCommand(c);
  }
}

#if defined(BOTZIE_ZA_ENABLED)
bool botzieZaIsCommand(const String &low);
bool botzieZaHandle(const String &low);
#endif
#if defined(BOTZIE_SERVO_CMD_ENABLED)
bool botzieServoCmdIsCommand(const String &low);
bool botzieServoCmdHandle(const String &low);
#endif

bool botzieLooksLikeCompleteCommand(const String &buf) {
  if (buf.length() == 0 || buf.length() >= 160) return false;
  String peek = buf;
  peek.toLowerCase();
  if (botzieLookupMapped(peek)) return true;
#if defined(BOTZIE_ZA_ENABLED)
  if (botzieZaIsCommand(peek)) return true;
#endif
#if defined(BOTZIE_SERVO_CMD_ENABLED)
  if (botzieServoCmdIsCommand(peek)) return true;
#endif
  return peek.startsWith("led:") || peek.startsWith("servo:") || peek.startsWith("radar:") ||
         peek.startsWith("joy,") || peek.startsWith("set_") || peek.startsWith("speed:") ||
         peek.startsWith("protocol:") ||
         peek == "connect" || peek == "list" || peek == "start" || peek == "stop" ||
         peek == "idle" || peek == "forward" || peek == "backward" || peek == "left" ||
         peek == "right" || peek == "u" || peek == "d" || peek == "l" || peek == "r" ||
         peek == "n" || peek == "c" || peek == "g" || peek == "a" || peek == "f" || peek == "b" ||
         peek == "cmd_f" || peek == "cmd_b" || peek == "resume";
}

void botzieIngestBleBytes(const char* data, size_t len) {
  if (data == NULL || len == 0) return;
  // Ignore notify-echo / app telemetry frames — they disconnect BLE on ESP32.
  if (len >= 4 && data[0] == '$' && data[1] == '$') return;
  botzieLogAppBytes("BLE", data, len);
  for (size_t i = 0; i < len; i++) {
    char ch = data[i];
    if (ch == '\\n' || ch == '\\r') {
      if (botzieInputBuffer.length() > 0) {
        if (!botzieInputBuffer.startsWith("$$$$")) botzieEnqueueCommand(botzieInputBuffer);
        botzieInputBuffer = "";
      }
    } else if ((unsigned char)ch >= 32) {
      botzieInputBuffer += ch;
      if (botzieInputBuffer.length() > 160) botzieInputBuffer = "";
    }
  }
  if (botzieInputBuffer.startsWith("$$$$")) {
    botzieInputBuffer = "";
    return;
  }
  if (botzieLooksLikeCompleteCommand(botzieInputBuffer)) {
    botzieEnqueueCommand(botzieInputBuffer);
    botzieInputBuffer = "";
  }
}

class BotzieBleServerCallbacks : public BLEServerCallbacks {
  void onConnect(BLEServer* pServer) override {
    botzieBleConnected = true;
    botzieAllLedsOff();
    botzieTracePrefix();
    Serial.println("BLE Connected");
  }

  void onDisconnect(BLEServer* pServer) override {
    botzieBleConnected = false;
    botzieTracePrefix();
    Serial.println("BLE Disconnected");
    BLEDevice::startAdvertising();
  }
};

class BotzieBleCommandCallbacks : public BLECharacteristicCallbacks {
  void onWrite(BLECharacteristic* pCharacteristic) override {
#if defined(ESP_ARDUINO_VERSION_MAJOR) && (ESP_ARDUINO_VERSION_MAJOR >= 3)
    String rxData = pCharacteristic->getValue();
    botzieIngestBleBytes(rxData.c_str(), rxData.length());
#else
    std::string rxData = pCharacteristic->getValue();
    botzieIngestBleBytes(rxData.c_str(), rxData.size());
#endif
  }
};

void botzieStartBle(const char* name) {
  if (name && name[0] != '\\0') {
    strncpy(botzieBleName, name, sizeof(botzieBleName) - 1);
  } else {
    strncpy(botzieBleName, "Botzie", sizeof(botzieBleName) - 1);
  }
  botzieBleName[sizeof(botzieBleName) - 1] = '\\0';

  if (botzieBleEnabled) {
    BLEDevice::deinit(true);
    botzieBleServer = nullptr;
    botzieBleCommandCharacteristic = nullptr;
    botzieBleConnected = false;
    botzieBleEnabled = false;
    delay(100);
  }

  BLEDevice::init(botzieBleName);
  esp_ble_gap_set_device_name(botzieBleName);
  botzieBleServer = BLEDevice::createServer();
  botzieBleServer->setCallbacks(new BotzieBleServerCallbacks());
  BLEService *service = botzieBleServer->createService("${BOTZIE_BLE_SERVICE_UUID}");
  botzieBleCommandCharacteristic = service->createCharacteristic(
    "${BOTZIE_BLE_COMMAND_UUID}",
    BLECharacteristic::PROPERTY_READ |
    BLECharacteristic::PROPERTY_WRITE |
    BLECharacteristic::PROPERTY_WRITE_NR
  );
  botzieBleCommandCharacteristic->setCallbacks(new BotzieBleCommandCallbacks());
  botzieBleCommandCharacteristic->setValue("READY");
  BLECharacteristic *versionChar = service->createCharacteristic(
    "${BOTZIE_BLE_HW_VERSION_UUID}",
    BLECharacteristic::PROPERTY_READ
  );
  uint8_t hardwareVersion[3] = {1, 2, 0};
  versionChar->setValue(hardwareVersion, sizeof(hardwareVersion));
  service->start();
  BLEAdvertising *advertising = BLEDevice::getAdvertising();
  BLEAdvertisementData advertisementData;
  advertisementData.setFlags(0x06);
  advertisementData.setName(botzieBleName);
  advertisementData.setCompleteServices(BLEUUID("${BOTZIE_BLE_SERVICE_UUID}"));
  advertising->setAdvertisementData(advertisementData);
  BLEAdvertisementData scanResponseData;
  scanResponseData.setName(botzieBleName);
  advertising->setScanResponseData(scanResponseData);
  advertising->setScanResponse(true);
  advertising->setMinPreferred(0x06);
  advertising->setMaxPreferred(0x12);
  BLEDevice::startAdvertising();
  botzieBleEnabled = true;
  botzieTracePrefix();
  Serial.println("BLE Ready");
}

void botzieSetLeftRightSpeed(int left, int right) {
  botzieLeftSpeed = constrain(left, 0, 255);
  botzieRightSpeed = constrain(right, 0, 255);
}

#if defined(BOTZIE_KIT_ROBOTICS)
static void botzieWritePair(uint8_t a, uint8_t b, int va, int vb) {
  botzieEsp32PwmWrite(a, (uint32_t)constrain(va, 0, 255));
  botzieEsp32PwmWrite(b, (uint32_t)constrain(vb, 0, 255));
}

void botzieApplyRoboticsMotion(char cmd) {
  int s = constrain(botzieMotorSpeed, 0, 255);
  // Same 2-pin format as Zappie: DriveSide(A, B, speed, forward).
  if (cmd == 'n' || s == 0) {
    botzieDriveSide(BOTZIE_MOTOR_FL1, BOTZIE_MOTOR_FL2, 0, true);
    botzieDriveSide(BOTZIE_MOTOR_FR1, BOTZIE_MOTOR_FR2, 0, true);
    botzieDriveSide(BOTZIE_MOTOR_BL1, BOTZIE_MOTOR_BL2, 0, true);
    botzieDriveSide(BOTZIE_MOTOR_BR1, BOTZIE_MOTOR_BR2, 0, true);
    return;
  }
  bool fl = true, fr = true, bl = true, br = true;
  if (cmd == 'd') { fl = fr = bl = br = false; }
  else if (cmd == 'l') { fl = false; bl = false; fr = true; br = true; }
  else if (cmd == 'r') { fl = true; bl = true; fr = false; br = false; }
  else if (cmd == 'c' || cmd == 'W') { fl = true; bl = true; fr = false; br = false; }
  else if (cmd == 'g' || cmd == 'E') { fl = false; bl = false; fr = true; br = true; }
  botzieDriveSide(BOTZIE_MOTOR_FL1, BOTZIE_MOTOR_FL2, s, fl);
  botzieDriveSide(BOTZIE_MOTOR_FR1, BOTZIE_MOTOR_FR2, s, fr);
  botzieDriveSide(BOTZIE_MOTOR_BL1, BOTZIE_MOTOR_BL2, s, bl);
  botzieDriveSide(BOTZIE_MOTOR_BR1, BOTZIE_MOTOR_BR2, s, br);
}

bool botzieIsMovingCmd(char cmd) {
  return cmd == 'u' || cmd == 'd' || cmd == 'l' || cmd == 'r' || cmd == 'c' || cmd == 'g';
}

void botzieUpdateTelemIntegrals(unsigned long nowMs) {
  if (botzieTelemTickMs == 0) {
    botzieTelemTickMs = nowMs;
    return;
  }
  unsigned long deltaMs = nowMs - botzieTelemTickMs;
  botzieTelemTickMs = nowMs;
  // Ignore wrap/glitch spikes (BLE crash used to jump duration to ~2^32 ms).
  if (deltaMs == 0 || deltaMs > 2000) return;
  if (!botzieIsMovingCmd(botzieMotionCmd) || botzieMotorSpeed == 0) return;
  botzieTotalMoveMs += deltaMs;
  botzieTotalDistance += (botzieMotorSpeed / 255.0f) * (deltaMs / 1000.0f) * 100.0f * BOTZIE_DISTANCE_SCALE;
}

String botzieMotionLabel(char cmd) {
  switch (cmd) {
    case 'u': return "forward";
    case 'd': return "backward";
    case 'l': return "left";
    case 'r': return "right";
    case 'c': return "rotateCW";
    case 'g': return "rotateACW";
    default: return "stop";
  }
}

String botzieBuildTelemetryPacket() {
  String packet = BOTZIE_FRAME_START;
  packet += "mode=" + botzieTelemMode;
  packet += ",cmd=" + botzieTelemCommand;
  packet += ",dir=" + botzieTelemDirection;
  packet += ",speed=" + String(botzieMotorSpeed);
  packet += ",angle=" + String(botzieTelemAngle, 1);
  packet += ",distance=" + String(botzieTotalDistance, 1);
  packet += ",duration=" + String(botzieTotalMoveMs / 1000.0f, 1);
  packet += BOTZIE_FRAME_END;
  return packet;
}

void botzieNotifyTelemetry() {
  // Serial-only. BLE notify of this packet echoes into onWrite and crashes the radio.
}

char botzieNormalizeMotionChar(String value) {
  value.trim();
  value.toLowerCase();
  if (value == "u" || value == "forward") return 'u';
  if (value == "d" || value == "backward" || value == "reverse") return 'd';
  if (value == "l" || value == "left") return 'l';
  if (value == "r" || value == "right") return 'r';
  if (value == "c" || value == "rotatecw" || value == "clockwise" || value == "rcw") return 'c';
  if (value == "g" || value == "a" || value == "rotateacw" || value == "rotateccw" ||
      value == "anticlockwise" || value == "racw") return 'g';
  return 'n';
}

void botzieHandleMotionChar(char cmd) {
  unsigned long nowMs = millis();
  botzieUpdateTelemIntegrals(nowMs);
  if (cmd == 'n' || cmd == 's' || cmd == 'i') {
    botzieTelemDirection = "stop";
    botzieTelemAngle = 0.0f;
    botzieMotionCmd = 'n';
    botzieTelemCommand = "stop";
    botzieWifiDriveCmd = "none";
    botzieApplyRoboticsMotion('n');
    botzieLastCmdMs = nowMs;
    return;
  }
  botzieMotionCmd = cmd;
  botzieTelemCommand = botzieMotionLabel(cmd);
  botzieTelemDirection = botzieTelemCommand;
  botzieApplyRoboticsMotion(cmd);
  botzieLastCmdMs = nowMs;
}

void botzieSetSpeedFromLevel(int level) {
  switch (level) {
    case 0: botzieMotorSpeed = 0; break;
    case 1: botzieMotorSpeed = 50; break;
    case 2: botzieMotorSpeed = 100; break;
    case 3: botzieMotorSpeed = 150; break;
    case 4: botzieMotorSpeed = 200; break;
    case 5: botzieMotorSpeed = 250; break;
    default: return;
  }
  botzieLeftSpeed = botzieMotorSpeed;
  botzieRightSpeed = botzieMotorSpeed;
  if (botzieWifiEnabled) {
    if (botzieWifiDriveCmd != "none" && !botzieWifiPaused) {
      botzieApplyRoboticsMotion(botzieNormalizeMotionChar(botzieWifiDriveCmd == "cw" ? String("c") :
        (botzieWifiDriveCmd == "acw" ? String("g") : botzieWifiDriveCmd)));
    }
  } else if (botzieIsMovingCmd(botzieMotionCmd)) {
    botzieApplyRoboticsMotion(botzieMotionCmd);
  }
}

String botzieExtractField(const String &body, const String &key) {
  String needle = key + "=";
  int start = body.indexOf(needle);
  if (start < 0) return "";
  start += needle.length();
  int end = body.indexOf(',', start);
  if (end < 0) end = body.length();
  String value = body.substring(start, end);
  value.trim();
  return value;
}

bool botzieHandleFramedCommand(const String &incoming) {
  if (!incoming.startsWith(BOTZIE_FRAME_START) || !incoming.endsWith(BOTZIE_FRAME_END)) return false;
  // Telemetry echo (distance=/duration=) is not a drive command.
  if (incoming.indexOf("distance=") >= 0 || incoming.indexOf("duration=") >= 0) return true;
  String body = incoming.substring(4, incoming.length() - 4);
  body.trim();
  String cmdField = botzieExtractField(body, "cmd");
  String modeField = botzieExtractField(body, "mode");
  String angleField = botzieExtractField(body, "angle");
  String dirField = botzieExtractField(body, "dir");
  if (modeField.length()) botzieTelemMode = modeField;
  if (angleField.length()) botzieTelemAngle = angleField.toFloat();
  if (dirField.length()) botzieTelemDirection = dirField;
  botzieHandleMotionChar(botzieNormalizeMotionChar(cmdField));
  return true;
}

void botzieApplyWifiDrive() {
  if (botzieWifiPaused || botzieMotorSpeed == 0) {
    botzieApplyRoboticsMotion('n');
    return;
  }
  if (botzieWifiDriveCmd == "forward") botzieApplyRoboticsMotion('u');
  else if (botzieWifiDriveCmd == "backward") botzieApplyRoboticsMotion('d');
  else if (botzieWifiDriveCmd == "cw") botzieApplyRoboticsMotion('c');
  else if (botzieWifiDriveCmd == "acw") botzieApplyRoboticsMotion('g');
  else if (botzieWifiDriveCmd == "left") {
    if (millis() - botzieSteerStartMs < 150) botzieApplyRoboticsMotion('W');
    else botzieApplyRoboticsMotion('u');
  } else if (botzieWifiDriveCmd == "right") {
    if (millis() - botzieSteerStartMs < 150) botzieApplyRoboticsMotion('E');
    else botzieApplyRoboticsMotion('u');
  } else {
    botzieApplyRoboticsMotion('n');
  }
}

void botzieRoboticsTick() {
  unsigned long nowMs = millis();
  botzieUpdateTelemIntegrals(nowMs);
  if (botzieWifiEnabled) {
    if (!botzieWifiPaused && (nowMs - botzieLastCmdMs) < 200) {
      botzieApplyWifiDrive();
    } else {
      botzieApplyRoboticsMotion('n');
    }
  }
}

bool botzieHandleRoboticsAppCommand(String cmd) {
  cmd.trim();
  if (cmd.length() == 0) return true;
  if (botzieHandleFramedCommand(cmd)) return true;
  String low = cmd;
  low.toLowerCase();
  botzieTelemMode = "manual";
  botzieTelemAngle = 0.0f;

  if (low.length() == 1 && low[0] >= '1' && low[0] <= '5') {
    botzieSetSpeedFromLevel(low[0] - '0');
    botzieLastCmdMs = millis();
    return true;
  }
  if (low.startsWith("speed:")) {
    int level = low.substring(6).toInt();
    level = constrain(level, 0, 5);
    if (level == 0) botzieHandleMotionChar('n');
    else {
      botzieSetSpeedFromLevel(level);
      botzieLastCmdMs = millis();
    }
    return true;
  }
  if (low == "forward") low = "u";
  else if (low == "backward" || low == "reverse") low = "d";
  else if (low == "left") low = "l";
  else if (low == "right") low = "r";
  else if (low == "rotatecw" || low == "clockwise" || low == "rcw") low = "c";
  else if (low == "rotateacw" || low == "rotateccw" || low == "anticlockwise" || low == "racw") low = "g";
  else if (low == "resume" || low == "start" || low == "go") {
    if (botzieMotionCmd == 'n') botzieMotionCmd = 'u';
    botzieHandleMotionChar(botzieMotionCmd);
    return true;
  } else if (low == "stop" || low == "idle" || low == "halt" || low == "brake" || low == "n") {
    botzieHandleMotionChar('n');
    return true;
  }
  if (low.length() == 1) {
    char ch = low[0];
    if (ch == 'u' || ch == 'd' || ch == 'l' || ch == 'r' || ch == 'c' || ch == 'g' ||
        ch == 'a' || ch == 'n' || ch == 's' || ch == 'i') {
      if (ch == 'a') ch = 'g';
      botzieHandleMotionChar(ch);
      return true;
    }
  }
  return false;
}

void botzieNoteWifiDrive(const String &cmd) {
  botzieWifiPaused = false;
  botzieWifiDriveCmd = cmd;
  botzieLastMovement = cmd;
  botzieLastCmdMs = millis();
  if (cmd == "left" || cmd == "right") botzieSteerStartMs = millis();
  char motion = 'n';
  if (cmd == "forward") motion = 'u';
  else if (cmd == "backward") motion = 'd';
  else if (cmd == "left") motion = 'l';
  else if (cmd == "right") motion = 'r';
  else if (cmd == "cw") motion = 'c';
  else if (cmd == "acw") motion = 'g';
  botzieMotionCmd = motion;
  botzieTelemCommand = botzieMotionLabel(motion);
  botzieTelemDirection = botzieTelemCommand;
  botzieTelemMode = "manual";
  botzieApplyWifiDrive();
}
#endif

#if defined(BOTZIE_KIT_ZAPPIE) && defined(ARDUINO_ARCH_ESP32)
// Zappie (2 wheel, MX1508) fixed flow:
// Forward 27+26, Backward 25+32, Left 27+32, Right 25+26, Stop all LOW
static void botzieZappieWrite(bool la, bool lb, bool ra, bool rb) {
  int ls = constrain(abs(botzieLeftSpeed), 0, 255);
  int rs = constrain(abs(botzieRightSpeed), 0, 255);
  botzieEsp32PwmWrite(BOTZIE_LEFT_A, la ? (uint32_t)ls : 0);
  botzieEsp32PwmWrite(BOTZIE_LEFT_B, lb ? (uint32_t)ls : 0);
  botzieEsp32PwmWrite(BOTZIE_RIGHT_A, ra ? (uint32_t)rs : 0);
  botzieEsp32PwmWrite(BOTZIE_RIGHT_B, rb ? (uint32_t)rs : 0);
}
#endif

void botzieMoveForward() {
#if defined(BOTZIE_KIT_ROBOTICS)
  botzieHandleMotionChar('u');
#elif defined(BOTZIE_KIT_ZAPPIE) && defined(ARDUINO_ARCH_ESP32)
  botzieZappieWrite(true, false, true, false);   // 27 + 26
#elif defined(ARDUINO_ARCH_ESP32)
  botzieDriveSide(BOTZIE_LEFT_A, BOTZIE_LEFT_B, botzieLeftSpeed, true);
  botzieDriveSide(BOTZIE_RIGHT_A, BOTZIE_RIGHT_B, botzieRightSpeed, true);
#endif
}

void botzieMoveBackward() {
#if defined(BOTZIE_KIT_ROBOTICS)
  botzieHandleMotionChar('d');
#elif defined(BOTZIE_KIT_ZAPPIE) && defined(ARDUINO_ARCH_ESP32)
  botzieZappieWrite(false, true, false, true); // 25 + 32
#elif defined(ARDUINO_ARCH_ESP32)
  botzieDriveSide(BOTZIE_LEFT_A, BOTZIE_LEFT_B, botzieLeftSpeed, false);
  botzieDriveSide(BOTZIE_RIGHT_A, BOTZIE_RIGHT_B, botzieRightSpeed, false);
#endif
}

void botzieTurnLeft() {
#if defined(BOTZIE_KIT_ROBOTICS)
  botzieHandleMotionChar('l');
#elif defined(BOTZIE_KIT_ZAPPIE) && defined(ARDUINO_ARCH_ESP32)
  botzieZappieWrite(true, false, false, true); // 27 + 32
#elif defined(ARDUINO_ARCH_ESP32)
  botzieDriveSide(BOTZIE_LEFT_A, BOTZIE_LEFT_B, botzieLeftSpeed, false);
  botzieDriveSide(BOTZIE_RIGHT_A, BOTZIE_RIGHT_B, botzieRightSpeed, true);
#endif
}

void botzieTurnRight() {
#if defined(BOTZIE_KIT_ROBOTICS)
  botzieHandleMotionChar('r');
#elif defined(BOTZIE_KIT_ZAPPIE) && defined(ARDUINO_ARCH_ESP32)
  botzieZappieWrite(false, true, true, false); // 25 + 26
#elif defined(ARDUINO_ARCH_ESP32)
  botzieDriveSide(BOTZIE_LEFT_A, BOTZIE_LEFT_B, botzieLeftSpeed, true);
  botzieDriveSide(BOTZIE_RIGHT_A, BOTZIE_RIGHT_B, botzieRightSpeed, false);
#endif
}

void botzieStopMotors() {
#if defined(BOTZIE_KIT_ROBOTICS)
  botzieHandleMotionChar('n');
#elif defined(BOTZIE_KIT_ZAPPIE) && defined(ARDUINO_ARCH_ESP32)
  botzieZappieWrite(false, false, false, false); // all LOW
#elif defined(ARDUINO_ARCH_ESP32)
  botzieDriveSide(BOTZIE_LEFT_A, BOTZIE_LEFT_B, 0, true);
  botzieDriveSide(BOTZIE_RIGHT_A, BOTZIE_RIGHT_B, 0, true);
#endif
}

void botzieRotateCW() {
#if defined(BOTZIE_KIT_ROBOTICS)
  botzieHandleMotionChar('c');
#else
  botzieTurnRight();
#endif
}

void botzieRotateCCW() {
#if defined(BOTZIE_KIT_ROBOTICS)
  botzieHandleMotionChar('g');
#else
  botzieTurnLeft();
#endif
}

void botzieSetSpeedPercent(int pct) {
#if defined(BOTZIE_KIT_ROBOTICS)
  int level = constrain((pct + 10) / 20, 0, 5);
  botzieSetSpeedFromLevel(level);
#else
  pct = constrain(pct, 0, 100);
  botzieMotorSpeed = map(pct, 0, 100, 0, 255);
  botzieLeftSpeed = botzieMotorSpeed;
  botzieRightSpeed = botzieMotorSpeed;
#endif
}

bool botzieObstacleDetected() {
  return botzieObstacleWithinCm(BOTZIE_OBSTACLE_CM);
}

bool botzieObstacleWithinCm(int cm) {
  long d = botzieReadDistanceCm();
  return (d > 0 && d < cm);
}

int botzieReadLineLeft() {
  return analogRead(BOTZIE_LINE_LEFT_PIN);
}

int botzieReadLineRight() {
  return analogRead(BOTZIE_LINE_RIGHT_PIN);
}

void botzieReply(const String &msg) {
  if (msg.startsWith("ERR:")) {
    return;
  }
  if (msg.startsWith("$$$$") || msg.indexOf("distance=") >= 0) {
    return;
  }
  botzieTraceTx(msg);
#if defined(ARDUINO_ARCH_ESP32)
#if defined(BOTZIE_USE_CLASSIC)
  if (botzieClassicEnabled && SerialBT.hasClient()) SerialBT.println(msg);
#endif
  // Never BLE-notify on the write characteristic (echo loop / ld_fm assert).
#endif
}

void botzieSendStream(const String &msg) {
#if defined(ARDUINO_ARCH_ESP32)
#if defined(BOTZIE_USE_CLASSIC)
  if (botzieClassicEnabled && SerialBT.hasClient()) SerialBT.print(msg);
#endif
#endif
}

void botzieLog(const String &msg) {
  botzieReply(String("LOG:") + msg);
}

void botzieGraph(const String &label, float value) {
  botzieReply(String("GRAPH,") + label + String(",") + String(value, 2));
}

void botzieApplyMapped(uint8_t act) {
  if (act == 1) botzieMoveForward();
  else if (act == 2) botzieMoveBackward();
  else if (act == 3) botzieTurnLeft();
  else if (act == 4) botzieTurnRight();
  else if (act == 5) botzieStopMotors();
  else if (act == 6) botzieRotateCW();
  else if (act == 7) botzieRotateCCW();
  else if (act == 8) botzieMoveForward();
}

void botzieHandleJoystick(int x, int y) {
  x = constrain(x, -100, 100);
  y = constrain(y, -100, 100);
  int left = map(y + x, -200, 200, -255, 255);
  int right = map(y - x, -200, 200, -255, 255);
  botzieLeftSpeed = abs(left);
  botzieRightSpeed = abs(right);
#if defined(BOTZIE_KIT_ZAPPIE) && defined(ARDUINO_ARCH_ESP32)
  // Zappie: forward = A pins (27/26), reverse = B pins (25/32)
  botzieDriveSide(BOTZIE_LEFT_A, BOTZIE_LEFT_B, botzieLeftSpeed, left < 0);
  botzieDriveSide(BOTZIE_RIGHT_A, BOTZIE_RIGHT_B, botzieRightSpeed, right < 0);
#elif defined(ARDUINO_ARCH_ESP32)
  botzieDriveSide(BOTZIE_LEFT_A, BOTZIE_LEFT_B, botzieLeftSpeed, left >= 0);
  botzieDriveSide(BOTZIE_RIGHT_A, BOTZIE_RIGHT_B, botzieRightSpeed, right >= 0);
#endif
}

void botzieHandleCommand(const String &cmdRaw) {
  botzieTraceRx(cmdRaw);
  if (botzieHandleTerminalInput(cmdRaw)) {
    return;
  }
  if (botzieHandleBlockzieBleProtocol(cmdRaw)) {
    return;
  }

  String cmd = botzieNormalizeCmd(cmdRaw);
  if (cmd.length() == 0) return;
  String cmdLower = cmd;
  cmdLower.toLowerCase();
#if defined(BOTZIE_ZA_ENABLED)
  // Zappie attachment (servo / matrix) commands. "n"/"stop" also stops 360 servos.
  // Every block the user set for this command runs: matrix/servo block, and the
  // "Botzie action" car block too if the same command is set there.
  if (botzieZaHandle(cmdLower)) {
    uint8_t zaCarAct = botzieLookupMapped(cmdLower);
    if (zaCarAct) botzieApplyMapped(zaCarAct);
    return;
  }
#endif
#if defined(BOTZIE_SERVO_CMD_ENABLED)
  // Robotics "Servo Action" commands (gripper / dozzer / soccer kick).
  // A "Botzie action" car block with the same command also runs.
  if (botzieServoCmdHandle(cmdLower)) {
    botzieLastCommand = cmdLower;
    uint8_t scCarAct = botzieLookupMapped(cmdLower);
    if (scCarAct) botzieApplyMapped(scCarAct);
    return;
  }
#endif
  botzieLastCommand = cmdLower;

  if (cmdLower == "connect") {
    botzieAllLedsOff();
    botzieLastReply = String("connected:") + String(botzieBleName);
    botzieReply(botzieLastReply);
    return;
  }
  if (cmdLower == "list" || cmdLower.startsWith("led:")) {
    botzieHandleLedCommand(cmdLower);
    return;
  }
  if (botzieHandleServoCommand(cmdLower)) return;
  if (botzieHandleRadarCommand(cmdLower)) return;

  if (cmdLower.startsWith("joy,")) {
    int c1 = cmdLower.indexOf(',');
    int c2 = cmdLower.indexOf(',', c1 + 1);
    if (c2 > c1) {
      int x = cmdLower.substring(c1 + 1, c2).toInt();
      int y = cmdLower.substring(c2 + 1).toInt();
      botzieHandleJoystick(x, y);
      return;
    }
  }

  uint8_t mapped = botzieLookupMapped(cmdLower);
  if (mapped) {
    botzieApplyMapped(mapped);
    return;
  }

#if defined(BOTZIE_KIT_ROBOTICS)
  if (botzieHandleRoboticsAppCommand(cmd)) return;
#endif

  if (cmdLower == "forward" || cmdLower == "u" || cmdLower == "f" || cmdLower == "cmd_f") botzieMoveForward();
  else if (cmdLower == "backward" || cmdLower == "back" || cmdLower == "d" || cmdLower == "b") botzieMoveBackward();
  else if (cmdLower == "left" || cmdLower == "l") botzieTurnLeft();
  else if (cmdLower == "right" || cmdLower == "r") botzieTurnRight();
  else if (cmdLower == "stop" || cmdLower == "n" || cmdLower == "cmd_b" ||
           cmdLower == "idle" || cmdLower == "halt" || cmdLower == "brake") botzieStopMotors();
  else if (cmdLower == "rotatecw" || cmdLower == "rotate_cw" || cmdLower == "c") botzieRotateCW();
  else if (cmdLower == "rotateccw" || cmdLower == "rotateacw" ||
           cmdLower == "rotate_acw" || cmdLower == "rotate_ccw" || cmdLower == "a" || cmdLower == "g") botzieRotateCCW();
  else if (cmdLower == "resume") botzieMoveForward();
  else if (cmd.equalsIgnoreCase("gear up")) botzieMotorSpeed = min(botzieMotorSpeed + 20, 255);
  else if (cmd.equalsIgnoreCase("gear down")) botzieMotorSpeed = max(botzieMotorSpeed - 20, 50);
  else if (cmdLower == "distance") botzieReply(String(botzieReadDistanceCm()));
}

void botzieDispatchLine(const String &line) {
  botzieHandleCommand(line);
}

#if defined(ARDUINO_ARCH_ESP32)
#if defined(BOTZIE_USE_CLASSIC)
void botzieProcessBluetooth() {
  while (SerialBT.available()) {
    char c = (char)SerialBT.read();
    if (c == '\\n' || c == '\\r') {
      if (botzieInputBuffer.length() > 0) {
        botzieDispatchLine(botzieInputBuffer);
        botzieInputBuffer = "";
      }
    } else {
      botzieInputBuffer += c;
      botzieLastReadMs = millis();
    }
  }
  if (botzieInputBuffer.length() > 0 && millis() - botzieLastReadMs > botzieFlushMs) {
    botzieDispatchLine(botzieInputBuffer);
    botzieInputBuffer = "";
  }
}
#endif
#endif

void botzieProcessWireless() {
#if defined(ARDUINO_ARCH_ESP32)
  botzieDrainCommandQueue();
#if defined(BOTZIE_USE_CLASSIC)
  if (botzieClassicEnabled) {
    botzieProcessBluetooth();
  }
#endif
  botzieRadarTick();
#if defined(BOTZIE_KIT_ROBOTICS)
  botzieRoboticsTick();
#endif
#endif
}

void botzieDisconnect() {
#if defined(ARDUINO_ARCH_ESP32)
#if defined(BOTZIE_USE_CLASSIC)
  if (botzieClassicEnabled) {
    if (SerialBT.hasClient()) SerialBT.disconnect();
    SerialBT.end();
    botzieClassicEnabled = false;
  }
#endif
  if (botzieBleEnabled) {
    if (botzieBleServer != nullptr) {
      botzieBleServer->disconnect(0);
    }
    BLEDevice::deinit(true);
    botzieBleServer = nullptr;
    botzieBleCommandCharacteristic = nullptr;
    botzieBleConnected = false;
    botzieBleEnabled = false;
  }
#endif
  botzieStopMotors();
  botzieLastCommand = "";
  botzieInputBuffer = "";
}
`;
    }

    function ensureBotzieNano (Blockly) {
        if (Blockly.Arduino.definitions_.botzie_pins) {
            return;
        }
        const profile = resolveBotzieProfile(Blockly);
        Blockly.Arduino.includes_.botzie_softserial = `#define _SS_MAX_RX_BUFF 128
#include <SoftwareSerial.h>
#include <Servo.h>
#include <string.h>
#include <stdio.h>${botzieIsIotAiKit(Blockly) ? '\n#include <DHT.h>' : ''}`;
        Blockly.Arduino.definitions_.botzie_pins = buildNanoPinDefines(profile, Blockly);
        Blockly.Arduino.definitions_.botzie_bt_serial = `
#ifndef BOTZIE_USE_ESP01
SoftwareSerial BotzieBT(BOTZIE_BT_RX, BOTZIE_BT_TX);
#else
SoftwareSerial BotzieEsp(BOTZIE_ESP_RX_PIN, BOTZIE_ESP_TX_PIN);
#endif
`;
        Blockly.Arduino.definitions_.botzie_vars = `
int botzieMotorSpeed = 200;
int botzieLeftSpeed = 200;
int botzieRightSpeed = 200;
String botzieLastCommand = "";
String botzieInputBuffer = "";
unsigned long botzieLastReadMs = 0;
const unsigned long botzieFlushMs = 15;
bool botzieWifiEnabled = false;
bool botzieWifiApMode = false;
char botzieBleName[32] = "Botzie";
#if defined(BOTZIE_KIT_IOT)
DHT botzieDht(BOTZIE_DHT_PIN, DHT11);
bool botzieDhtTelem = true;
bool botzieLedTelem = true;
int botzieIotSpeedLevel = 0;
unsigned long botzieIotLastSend = 0;
const unsigned long BOTZIE_IOT_SEND_MS = 2000;
static const uint8_t BOTZIE_BT_CHUNK = 20;
static const uint8_t BOTZIE_BT_CHUNK_DELAY = 8;
#endif
`;
        Blockly.Arduino.definitions_.botzie_led_servo = buildBotzieLedServoLib();
        Blockly.Arduino.definitions_.botzie_functions = `
#if defined(BOTZIE_USE_ESP01)
void botzieEspSendStr(const char* s);
void botzieProcessEsp01();
#endif
void botzieReply(const String &msg);
void botzieSetSpeedPercent(int pct);
bool botzieHandleLedCommand(const String &low);
bool botzieHandleServoCommand(const String &low);

String botzieNormalizeCmd(const String &cmdRaw) {
  String cmd;
  for (unsigned int i = 0; i < cmdRaw.length(); i++) {
    char c = cmdRaw.charAt(i);
    if (c == '\\0' || c == '\\r' || c == '\\n') continue;
    if ((unsigned char)c < 32) continue;
    cmd += c;
  }
  cmd.trim();
  return cmd;
}

void botzieNanoPinWrite(uint8_t pin, uint32_t val) {
  val = constrain(val, 0, 255);
  pinMode(pin, OUTPUT);
  if (pin == 3 || pin == 5 || pin == 6 || pin == 9 || pin == 10 || pin == 11) analogWrite(pin, val);
  else digitalWrite(pin, val > 0 ? HIGH : LOW);
}

void botzieDriveSideNano(uint8_t pinA, uint8_t pinB, int speed, bool forward) {
  speed = constrain(abs(speed), 0, 255);
  if (speed == 0) {
    botzieNanoPinWrite(pinA, 0);
    botzieNanoPinWrite(pinB, 0);
    return;
  }
  if (forward) {
    botzieNanoPinWrite(pinA, 0);
    botzieNanoPinWrite(pinB, speed);
  } else {
    botzieNanoPinWrite(pinA, speed);
    botzieNanoPinWrite(pinB, 0);
  }
}

void botzieDriveFour(uint8_t flA, uint8_t flB, uint8_t frA, uint8_t frB,
                     uint8_t blA, uint8_t blB, uint8_t brA, uint8_t brB,
                     int speed, bool flF, bool frF, bool blF, bool brF) {
  botzieDriveSideNano(flA, flB, speed, flF);
  botzieDriveSideNano(frA, frB, speed, frF);
  botzieDriveSideNano(blA, blB, speed, blF);
  botzieDriveSideNano(brA, brB, speed, brF);
}

void botzieSetLeftRightSpeed(int left, int right) {
  botzieLeftSpeed = constrain(left, 0, 255);
  botzieRightSpeed = constrain(right, 0, 255);
}

void botzieMoveForward() {
  int s = botzieLeftSpeed;
  botzieDriveFour(BOTZIE_FL_A, BOTZIE_FL_B, BOTZIE_FR_A, BOTZIE_FR_B,
                  BOTZIE_BL_A, BOTZIE_BL_B, BOTZIE_BR_A, BOTZIE_BR_B,
                  s, true, true, true, true);
}

void botzieMoveBackward() {
  int s = botzieLeftSpeed;
  botzieDriveFour(BOTZIE_FL_A, BOTZIE_FL_B, BOTZIE_FR_A, BOTZIE_FR_B,
                  BOTZIE_BL_A, BOTZIE_BL_B, BOTZIE_BR_A, BOTZIE_BR_B,
                  s, false, false, false, false);
}

void botzieTurnLeft() {
  int s = botzieLeftSpeed;
  botzieDriveFour(BOTZIE_FL_A, BOTZIE_FL_B, BOTZIE_FR_A, BOTZIE_FR_B,
                  BOTZIE_BL_A, BOTZIE_BL_B, BOTZIE_BR_A, BOTZIE_BR_B,
                  s, false, true, false, true);
}

void botzieTurnRight() {
  int s = botzieLeftSpeed;
  botzieDriveFour(BOTZIE_FL_A, BOTZIE_FL_B, BOTZIE_FR_A, BOTZIE_FR_B,
                  BOTZIE_BL_A, BOTZIE_BL_B, BOTZIE_BR_A, BOTZIE_BR_B,
                  s, true, false, true, false);
}

void botzieStopMotors() {
  botzieDriveFour(BOTZIE_FL_A, BOTZIE_FL_B, BOTZIE_FR_A, BOTZIE_FR_B,
                  BOTZIE_BL_A, BOTZIE_BL_B, BOTZIE_BR_A, BOTZIE_BR_B,
                  0, true, true, true, true);
}

void botzieRotateCW() { botzieTurnRight(); }
void botzieRotateCCW() { botzieTurnLeft(); }

#if defined(BOTZIE_KIT_IOT)
void botzieBtWritePaced(const String& payload) {
  unsigned int len = payload.length();
  for (unsigned int i = 0; i < len; i += BOTZIE_BT_CHUNK) {
    unsigned int end = (i + BOTZIE_BT_CHUNK < len) ? (i + BOTZIE_BT_CHUNK) : len;
    BotzieBT.print(payload.substring(i, end));
    if (end < len) delay(BOTZIE_BT_CHUNK_DELAY);
  }
}

int botzieIotPinForKey(const String& key) {
  if (key == "d10") return BOTZIE_IOT_LED_D10;
  if (key == "d7") return BOTZIE_IOT_LED_D7;
  if (key == "d5") return BOTZIE_IOT_LED_D5;
  if (key == "d6") return BOTZIE_IOT_LED_D6;
  return BOTZIE_IOT_LED_D11;
}

String botzieIotNormalizeLedKey(String cmd) {
  cmd.trim();
  cmd.toLowerCase();
  if (cmd == "u" || cmd.indexOf("d10") >= 0 || cmd.indexOf("forward") >= 0) return "d10";
  if (cmd == "l" || cmd.indexOf("d7") >= 0 || cmd.indexOf("left") >= 0) return "d7";
  if (cmd == "r" || cmd.indexOf("d5") >= 0 || cmd.indexOf("right") >= 0) return "d5";
  if (cmd == "d" || cmd == "b" || cmd.indexOf("d6") >= 0 || cmd.indexOf("backward") >= 0) return "d6";
  if (cmd == "a" || cmd.indexOf("d11") >= 0 || cmd.indexOf("aux") >= 0) return "d11";
  return "";
}

void botzieIotSendProtocolStatus() {
  if (botzieDhtTelem && botzieLedTelem) botzieReply("PROTOCOL:dht_led");
  else if (botzieDhtTelem) botzieReply("PROTOCOL:dht");
  else if (botzieLedTelem) botzieReply("PROTOCOL:led");
  else botzieReply("PROTOCOL:none");
}

String botzieIotTelemetryPacket(float temperature, float humidity) {
  String packet = BOTZIE_FRAME_START;
  bool hasField = false;
  if (botzieDhtTelem) {
    packet += "temp=" + String(temperature, 2);
    packet += ",humidity=" + String(humidity, 2);
    hasField = true;
  }
  if (botzieLedTelem) {
    if (hasField) packet += ",";
    int i10 = botzieLedIndexForPin(BOTZIE_IOT_LED_D10);
    int i7 = botzieLedIndexForPin(BOTZIE_IOT_LED_D7);
    int i5 = botzieLedIndexForPin(BOTZIE_IOT_LED_D5);
    int i6 = botzieLedIndexForPin(BOTZIE_IOT_LED_D6);
    int i11 = botzieLedIndexForPin(BOTZIE_IOT_LED_D11);
    packet += "led_d10=" + String((i10 >= 0 && botzieLeds[i10].state) ? 1 : 0);
    packet += ",led_d7=" + String((i7 >= 0 && botzieLeds[i7].state) ? 1 : 0);
    packet += ",led_d5=" + String((i5 >= 0 && botzieLeds[i5].state) ? 1 : 0);
    packet += ",led_d6=" + String((i6 >= 0 && botzieLeds[i6].state) ? 1 : 0);
    packet += ",led_d11=" + String((i11 >= 0 && botzieLeds[i11].state) ? 1 : 0);
  }
  packet += BOTZIE_FRAME_END;
  return packet;
}

void botzieIotSendTelemetry() {
  if (!botzieDhtTelem && !botzieLedTelem) {
    botzieReply("ERROR:NO_TELEMETRY_ENABLED");
    return;
  }
  float humidity = 0;
  float temperature = 0;
  if (botzieDhtTelem) {
    humidity = botzieDht.readHumidity();
    temperature = botzieDht.readTemperature();
    if (isnan(humidity) || isnan(temperature)) {
      botzieReply("ERROR:DHT");
      if (botzieLedTelem) {
        bool restore = botzieDhtTelem;
        botzieDhtTelem = false;
        botzieReply(botzieIotTelemetryPacket(0, 0));
        botzieDhtTelem = restore;
      }
      return;
    }
  }
  botzieReply(botzieIotTelemetryPacket(temperature, humidity));
}

void botzieIotHandleLed(const String& rawCmd) {
  if (!botzieLedTelem) {
    botzieReply("ERR:LED_DISABLED");
    return;
  }
  String cmd = rawCmd;
  cmd.trim();
  cmd.toLowerCase();
  String key = botzieIotNormalizeLedKey(cmd);
  if (key.length() == 0) {
    botzieReply("ERR:UNKNOWN_CMD");
    return;
  }
  int pin = botzieIotPinForKey(key);
  int index = botzieLedIndexForPin(pin);
  if (index < 0) {
    botzieReply("err:pin");
    return;
  }
  bool nextState = false;
  if (cmd.endsWith("_on")) nextState = true;
  else if (cmd.endsWith("_off")) nextState = false;
  else nextState = !botzieLeds[index].state;
  botzieSetLedState((uint8_t)index, nextState);
}

String botzieIotExtractCommand(String cmd) {
  cmd.trim();
  cmd.toLowerCase();
  if (cmd.startsWith(BOTZIE_FRAME_START)) {
    int startIndex = cmd.indexOf("cmd=");
    if (startIndex >= 0) {
      startIndex += 4;
      int endIndex = cmd.indexOf(',', startIndex);
      int frameEndIndex = cmd.indexOf(BOTZIE_FRAME_END, startIndex);
      if (endIndex < 0 || (frameEndIndex >= 0 && frameEndIndex < endIndex)) endIndex = frameEndIndex;
      if (endIndex < 0) endIndex = cmd.length();
      String extracted = cmd.substring(startIndex, endIndex);
      extracted.trim();
      return extracted;
    }
  }
  int separatorIndex = cmd.indexOf('=');
  if (separatorIndex < 0) separatorIndex = cmd.indexOf(':');
  if (separatorIndex > 0) {
    String key = cmd.substring(0, separatorIndex);
    String value = cmd.substring(separatorIndex + 1);
    key.trim();
    value.trim();
    if (key == "led_d10" || key == "led_d7" || key == "led_d5" || key == "led_d6" || key == "led_d11") {
      if (value == "1" || value == "on" || value == "true") return key + "_on";
      if (value == "0" || value == "off" || value == "false") return key + "_off";
    }
  }
  return cmd;
}

bool botzieHandleIotAppCommand(String cmd) {
  cmd = botzieIotExtractCommand(cmd);
  cmd.trim();
  cmd.toLowerCase();
  if (cmd.length() == 0) return true;
  if (cmd == "protocol?" || cmd == "protocol:status") {
    botzieIotSendProtocolStatus();
    return true;
  }
  if (cmd == "protocol:dht" || cmd == "protocol=dht") {
    botzieDhtTelem = true;
    botzieLedTelem = false;
    botzieIotSendProtocolStatus();
    return true;
  }
  if (cmd == "protocol:led" || cmd == "protocol=led") {
    botzieDhtTelem = false;
    botzieLedTelem = true;
    botzieIotSendProtocolStatus();
    return true;
  }
  if (cmd == "protocol:dht_led" || cmd == "protocol=dht_led" ||
      cmd == "protocol:dht+led" || cmd == "protocol=dht+led") {
    botzieDhtTelem = true;
    botzieLedTelem = true;
    botzieIotSendProtocolStatus();
    return true;
  }
  if (cmd == "forward") cmd = "u";
  else if (cmd == "backward" || cmd == "reverse") cmd = "d";
  else if (cmd == "left") cmd = "l";
  else if (cmd == "right") cmd = "r";
  else if (cmd == "cmd_f") cmd = "u";
  else if (cmd == "cmd_b" || cmd == "stop" || cmd == "idle" || cmd == "halt" || cmd == "brake") cmd = "n";
  if (cmd == "u" || cmd == "f") { botzieMoveForward(); return true; }
  if (cmd == "d" || cmd == "b") { botzieMoveBackward(); return true; }
  if (cmd == "l") { botzieTurnLeft(); return true; }
  if (cmd == "r") { botzieTurnRight(); return true; }
  if (cmd == "n" || cmd == "s") { botzieStopMotors(); return true; }
  if (cmd == "c" || cmd == "rotatecw" || cmd == "clockwise") { botzieRotateCW(); return true; }
  if (cmd == "g" || cmd == "a" || cmd == "rotateacw" || cmd == "anticlockwise") { botzieRotateCCW(); return true; }
  if (cmd == "resume" || cmd == "start") { botzieMoveForward(); return true; }
  if (cmd.startsWith("speed:")) {
    int level = cmd.substring(6).toInt();
    botzieIotSpeedLevel = constrain(level, 0, 5);
    botzieSetSpeedPercent(botzieIotSpeedLevel * 20);
    return true;
  }
  if (botzieIotNormalizeLedKey(cmd).length() == 0) return false;
  botzieIotHandleLed(cmd);
  return true;
}

void botzieIotBegin() {
  botzieLedIndexForPin(BOTZIE_IOT_LED_D10);
  botzieLedIndexForPin(BOTZIE_IOT_LED_D7);
  botzieLedIndexForPin(BOTZIE_IOT_LED_D5);
  botzieLedIndexForPin(BOTZIE_IOT_LED_D6);
  botzieLedIndexForPin(BOTZIE_IOT_LED_D11);
  if (botzieDhtTelem) botzieDht.begin();
  Serial.println("Botzie IoT ready");
}

void botzieIotTick() {
}
#endif

void botzieSetSpeedPercent(int pct) {
  pct = constrain(pct, 0, 100);
  botzieMotorSpeed = map(pct, 0, 100, 0, 255);
  botzieLeftSpeed = botzieMotorSpeed;
  botzieRightSpeed = botzieMotorSpeed;
}

bool botzieObstacleDetected() {
  return botzieObstacleWithinCm(BOTZIE_OBSTACLE_CM);
}

bool botzieObstacleWithinCm(int cm) {
  long d = botzieReadDistanceCm();
  return (d > 0 && d < cm);
}

int botzieReadLineLeft() { return analogRead(BOTZIE_LINE_LEFT_PIN); }
int botzieReadLineRight() { return analogRead(BOTZIE_LINE_RIGHT_PIN); }

void botzieReply(const String &msg) {
  if (msg.startsWith("$$$$") || msg.indexOf("distance=") >= 0) {
    return;
  }
  Serial.println(msg);
#if !defined(BOTZIE_USE_ESP01)
#if defined(BOTZIE_KIT_IOT)
  botzieBtWritePaced(msg);
  botzieBtWritePaced("\\n");
#else
  BotzieBT.println(msg);
#endif
#endif
}

void botzieSendStream(const String &msg) {
  Serial.print(msg);
#if !defined(BOTZIE_USE_ESP01)
#if defined(BOTZIE_KIT_IOT)
  botzieBtWritePaced(msg);
#else
  BotzieBT.print(msg);
#endif
#endif
}

void botzieLog(const String &msg) {
  botzieReply(String("LOG:") + msg);
}

void botzieGraph(const String &label, float value) {
  botzieReply(String("GRAPH,") + label + String(",") + String(value, 2));
}

void botzieApplyMapped(uint8_t act) {
  if (act == 1) botzieMoveForward();
  else if (act == 2) botzieMoveBackward();
  else if (act == 3) botzieTurnLeft();
  else if (act == 4) botzieTurnRight();
  else if (act == 5) botzieStopMotors();
  else if (act == 6) botzieRotateCW();
  else if (act == 7) botzieRotateCCW();
  else if (act == 8) botzieMoveForward();
}

void botzieHandleJoystick(int x, int y) {
  x = constrain(x, -100, 100);
  y = constrain(y, -100, 100);
  int left = map(y + x, -200, 200, -255, 255);
  int right = map(y - x, -200, 200, -255, 255);
  botzieLeftSpeed = abs(left);
  botzieRightSpeed = abs(right);
  botzieDriveSideNano(BOTZIE_FL_A, BOTZIE_FL_B, botzieLeftSpeed, left >= 0);
  botzieDriveSideNano(BOTZIE_BL_A, BOTZIE_BL_B, botzieLeftSpeed, left >= 0);
  botzieDriveSideNano(BOTZIE_FR_A, BOTZIE_FR_B, botzieRightSpeed, right >= 0);
  botzieDriveSideNano(BOTZIE_BR_A, BOTZIE_BR_B, botzieRightSpeed, right >= 0);
}

void botzieHandleCommand(const String &cmdRaw) {
  String cmd = botzieNormalizeCmd(cmdRaw);
  if (cmd.length() == 0) return;
  Serial.print("APP BT: ");
  Serial.println(cmd);
  String cmdLower = cmd;
  cmdLower.toLowerCase();
  botzieLastCommand = cmdLower;

  if (cmdLower == "connect") {
    botzieAllLedsOff();
    botzieLastReply = String("connected:") + String(botzieBleName);
    botzieReply(botzieLastReply);
    return;
  }
  if (cmdLower == "list" || cmdLower.startsWith("led:")) {
    botzieHandleLedCommand(cmdLower);
    return;
  }
  if (botzieHandleServoCommand(cmdLower)) return;
  if (botzieHandleRadarCommand(cmdLower)) return;
#if defined(BOTZIE_KIT_IOT)
  if (botzieHandleIotAppCommand(cmd)) return;
#endif

  if (cmdLower.startsWith("joy,")) {
    int c1 = cmdLower.indexOf(',');
    int c2 = cmdLower.indexOf(',', c1 + 1);
    if (c2 > c1) {
      int x = cmdLower.substring(c1 + 1, c2).toInt();
      int y = cmdLower.substring(c2 + 1).toInt();
      botzieHandleJoystick(x, y);
      return;
    }
  }

  uint8_t mapped = botzieLookupMapped(cmdLower);
  if (mapped) {
    botzieApplyMapped(mapped);
    return;
  }

  if (cmdLower == "forward" || cmdLower == "u" || cmdLower == "f" || cmdLower == "cmd_f") botzieMoveForward();
  else if (cmdLower == "backward" || cmdLower == "back" || cmdLower == "d" || cmdLower == "b") botzieMoveBackward();
  else if (cmdLower == "left" || cmdLower == "l") botzieTurnLeft();
  else if (cmdLower == "right" || cmdLower == "r") botzieTurnRight();
  else if (cmdLower == "stop" || cmdLower == "n" || cmdLower == "cmd_b" ||
           cmdLower == "idle" || cmdLower == "halt" || cmdLower == "brake") botzieStopMotors();
  else if (cmdLower == "rotatecw" || cmdLower == "rotate_cw" || cmdLower == "c") botzieRotateCW();
  else if (cmdLower == "rotateccw" || cmdLower == "rotateacw" ||
           cmdLower == "rotate_acw" || cmdLower == "rotate_ccw" || cmdLower == "a") botzieRotateCCW();
  else if (cmdLower == "resume") botzieMoveForward();
  else if (cmd.equalsIgnoreCase("gear up")) botzieMotorSpeed = min(botzieMotorSpeed + 20, 255);
  else if (cmd.equalsIgnoreCase("gear down")) botzieMotorSpeed = max(botzieMotorSpeed - 20, 50);
  else if (cmdLower == "distance") botzieReply(String(botzieReadDistanceCm()));
}

void botzieDispatchLine(const String &line) {
  botzieHandleCommand(line);
}

void botzieProcessBluetooth() {
#if !defined(BOTZIE_USE_ESP01)
  while (BotzieBT.available()) {
    char c = (char)BotzieBT.read();
    if (c == '\\n' || c == '\\r') {
      if (botzieInputBuffer.length() > 0) {
        botzieDispatchLine(botzieInputBuffer);
        botzieInputBuffer = "";
      }
    } else {
      botzieInputBuffer += c;
      botzieLastReadMs = millis();
    }
  }
  if (botzieInputBuffer.length() > 0 && millis() - botzieLastReadMs > botzieFlushMs) {
    botzieDispatchLine(botzieInputBuffer);
    botzieInputBuffer = "";
  }
#endif
}

void botzieProcessWireless() {
#if defined(BOTZIE_USE_ESP01)
  botzieProcessEsp01();
#else
  botzieProcessBluetooth();
#endif
  botzieRadarTick();
  botzieServiceSoftwarePwm();
#if defined(BOTZIE_KIT_IOT)
  botzieIotTick();
#endif
}

void botzieDisconnect() {
#if defined(BOTZIE_USE_ESP01)
  if (botzieWifiEnabled) {
    botzieEspSendStr("AT+CIPSERVER=0");
    botzieEspSendStr("AT+CWQAP");
    botzieWifiEnabled = false;
  }
#else
  BotzieBT.end();
#endif
  botzieStopMotors();
  botzieLastCommand = "";
  botzieInputBuffer = "";
}
`;
    }

    function ensureBotzieBase (Blockly) {
        // Camera firmware block: this program is for the ESP32-CAM, not the car.
        if (Blockly.Arduino.definitions_.zz_botzie_cam_fw) {
            return;
        }
        if (isEsp32Kit(Blockly)) {
            ensureBotzieEsp32(Blockly);
        } else {
            ensureBotzieNano(Blockly);
        }
        if (!Blockly.Arduino.loops_['00_botzie_wireless']) {
            Blockly.Arduino.loops_['00_botzie_wireless'] = 'botzieProcessWireless();\n';
        }
    }

    function ensureBotzieSetup (Blockly) {
        if (Blockly.Arduino.definitions_.zz_botzie_cam_fw) {
            return;
        }
        ensureBotzieBase(Blockly);
        if (isEsp32Kit(Blockly)) {
            if (botzieIsIntermediateKit(Blockly)) {
                Blockly.Arduino.setups_.botzie_pins = `
botzieAttachMotors();
botzieApplyUltrasonicPins();
pinMode(BOTZIE_LINE_LEFT_PIN, INPUT);
pinMode(BOTZIE_LINE_RIGHT_PIN, INPUT);
pinMode(BOTZIE_BUZZER_PIN, OUTPUT);
digitalWrite(BOTZIE_BUZZER_PIN, LOW);
Serial.begin(115200);
delay(1500);
Serial.println("Botzie AI & Robotics 4WD FL(2,13) FR(18,12) BL(15,23) BR(19,27)");
`;
            } else {
                Blockly.Arduino.setups_.botzie_pins = `
botzieAttachMotors();
botzieApplyUltrasonicPins();
pinMode(BOTZIE_LINE_LEFT_PIN, INPUT);
pinMode(BOTZIE_LINE_RIGHT_PIN, INPUT);
pinMode(BOTZIE_BUZZER_PIN, OUTPUT);
digitalWrite(BOTZIE_BUZZER_PIN, LOW);
Serial.begin(115200);
delay(1500);
Serial.println("Botzie motors 27/25 + 26/32");
`;
            }
        } else {
            Blockly.Arduino.setups_.botzie_pins = `
botzieApplyUltrasonicPins();
pinMode(BOTZIE_LINE_LEFT_PIN, INPUT);
pinMode(BOTZIE_LINE_RIGHT_PIN, INPUT);
#if !defined(BOTZIE_KIT_IOT)
pinMode(BOTZIE_BUZZER_PIN, OUTPUT);
digitalWrite(BOTZIE_BUZZER_PIN, LOW);
#endif
Serial.begin(9600);
delay(1500);
#if defined(BOTZIE_KIT_IOT)
botzieIotBegin();
botzieStopMotors();
#endif
`;
        }
    }

    Blockly.Arduino.botzie_setup = function () {
        ensureBotzieSetup(Blockly);
        return '';
    };

    Blockly.Arduino.botzie_connect_bluetooth = function (block) {
        ensureBotzieBase(Blockly);
        let name = Blockly.Arduino.valueToCode(block, 'NAME', order) || '"Botzie"';
        name = name.trim();
        if (!name.startsWith('"')) {
            name = `"${name.replace(/^"|"$/g, '')}"`;
        }
        const mode = block.getFieldValue('MODE') || 'BLE';
        if (isEsp32Kit(Blockly)) {
            if (mode === 'CLASSIC') {
                Blockly.Arduino.includes_.botzie_0_classic = '#define BOTZIE_USE_CLASSIC 1\n#include "BluetoothSerial.h"';
                Blockly.Arduino.setups_.botzie_bt = `
strncpy(botzieBleName, ${name}, sizeof(botzieBleName) - 1);
botzieBleName[sizeof(botzieBleName) - 1] = '\\0';
SerialBT.begin(botzieBleName);
botzieClassicEnabled = true;
Serial.print("Classic Ready: ");
Serial.println(botzieBleName);
`;
            } else {
                Blockly.Arduino.setups_.botzie_bt = `
strncpy(botzieBleName, ${name}, sizeof(botzieBleName) - 1);
botzieBleName[sizeof(botzieBleName) - 1] = '\\0';
botzieStartBle(botzieBleName);
Serial.print("BLE Ready: ");
Serial.println(botzieBleName);
`;
            }
        } else {
            Blockly.Arduino.setups_.botzie_bt = `
#if !defined(BOTZIE_USE_ESP01)
strncpy(botzieBleName, ${name}, sizeof(botzieBleName) - 1);
botzieBleName[sizeof(botzieBleName) - 1] = '\\0';
BotzieBT.begin(9600);
delay(400);
#if !defined(BOTZIE_KIT_IOT)
BotzieBT.print("AT+NAME=");
BotzieBT.print(botzieBleName);
BotzieBT.print("\\r\\n");
delay(400);
BotzieBT.print("AT+NAME");
BotzieBT.print(botzieBleName);
delay(400);
while (BotzieBT.available()) BotzieBT.read();
#endif
Serial.print("Botzie Bluetooth Ready: ");
Serial.println(botzieBleName);
#else
Serial.println("Botzie ESP-01 WiFi uses D13/D2 — Bluetooth skipped (pin D2 shared)");
#endif
`;
        }
        return '';
    };

    Blockly.Arduino.botzie_connect_wifi = function (block) {
        ensureBotzieBase(Blockly);
        const mode = block.getFieldValue('MODE') || 'STA';
        const ssid = Blockly.Arduino.valueToCode(block, 'SSID', order) || '"Botzie"';
        const password = Blockly.Arduino.valueToCode(block, 'PASSWORD', order) || '"12345678"';

        if (!isEsp32Kit(Blockly)) {
            Blockly.Arduino.includes_.botzie_esp01_flag = '#define BOTZIE_USE_ESP01 1';
            Blockly.Arduino.definitions_.botzie_esp01_wifi = `
#define BOTZIE_ESP_RESP_MAX 160
char botzieEspResp[BOTZIE_ESP_RESP_MAX];

void botzieEspSendStr(const char* s) {
  if (s == NULL) return;
  for (int i = 0; s[i] != '\\0'; i++) {
    BotzieEsp.write((uint8_t)s[i]);
    delay(2);
  }
  BotzieEsp.write('\\r'); delay(2);
  BotzieEsp.write('\\n'); delay(40);
}

void botzieEspFlush() {
  while (BotzieEsp.available()) BotzieEsp.read();
}

int botzieEspReadToBuf(unsigned long timeout) {
  int n = 0;
  botzieEspResp[0] = '\\0';
  unsigned long start = millis();
  while (millis() - start < timeout) {
    while (BotzieEsp.available()) {
      char c = (char)BotzieEsp.read();
      if (n < BOTZIE_ESP_RESP_MAX - 1) {
        botzieEspResp[n++] = c;
        botzieEspResp[n] = '\\0';
      }
    }
    if (strstr(botzieEspResp, "OK") || strstr(botzieEspResp, "ERROR") ||
        strstr(botzieEspResp, "FAIL") || strstr(botzieEspResp, "WIFI GOT IP") ||
        strstr(botzieEspResp, ">") || strstr(botzieEspResp, "SEND OK")) {
      delay(40);
      while (BotzieEsp.available()) {
        char c = (char)BotzieEsp.read();
        if (n < BOTZIE_ESP_RESP_MAX - 1) {
          botzieEspResp[n++] = c;
          botzieEspResp[n] = '\\0';
        }
      }
      break;
    }
  }
  return n;
}

bool botzieEspSendAT(const char* cmd, const char* expect, unsigned long timeout) {
  botzieEspFlush();
  botzieEspSendStr(cmd);
  botzieEspReadToBuf(timeout);
  return (expect == NULL) || (strstr(botzieEspResp, expect) != NULL);
}

void botzieEspHttpOk(int linkId) {
  const char* resp = "HTTP/1.1 200 OK\\r\\nContent-Length: 2\\r\\nConnection: close\\r\\n\\r\\nOK";
  char at[28];
  snprintf(at, sizeof(at), "AT+CIPSEND=%d,%d", linkId, (int)strlen(resp));
  botzieEspSendAT(at, ">", 800);
  for (int i = 0; resp[i] != '\\0'; i++) {
    BotzieEsp.write((uint8_t)resp[i]);
    delay(2);
  }
  delay(80);
  snprintf(at, sizeof(at), "AT+CIPCLOSE=%d", linkId);
  botzieEspSendAT(at, NULL, 400);
}

void botzieEspCopyQueryVal(const char* q, const char* key, char* out, int outMax) {
  out[0] = '\\0';
  if (q == NULL || key == NULL) return;
  const char* p = strstr(q, key);
  if (!p) return;
  p += strlen(key);
  int i = 0;
  while (p[i] && p[i] != '&' && p[i] != ' ' && p[i] != '\\r' && p[i] != '\\n' && i < outMax - 1) {
    out[i] = p[i];
    i++;
  }
  out[i] = '\\0';
}

void botzieEspHandleQuery(char* uri) {
  if (uri == NULL || uri[0] == '\\0') return;
  Serial.print("APP WIFI: ");
  Serial.println(uri);
  if (uri[0] == '/') uri++;
  if (strncmp(uri, "connect", 7) == 0 || strncmp(uri, "ping", 4) == 0) {
    return;
  }
  char* q = strchr(uri, '?');
  if (strncmp(uri, "speed", 5) == 0) {
    int level = 3;
    if (q) {
      char* lv = strstr(q, "level=");
      if (lv) level = atoi(lv + 6);
    }
    botzieSetSpeedPercent(constrain(level * 20, 0, 100));
    return;
  }
  if (strncmp(uri, "command", 7) == 0 && q) {
    char* cmdp = strstr(q, "cmd=");
    if (cmdp) {
      cmdp += 4;
      char* end = cmdp;
      while (*end && *end != '&' && *end != ' ' && *end != '\\r' && *end != '\\n') end++;
      char saved = *end;
      *end = '\\0';
      botzieHandleCommand(String(cmdp));
      *end = saved;
    }
    return;
  }
  if (strncmp(uri, "led", 3) == 0) {
    char pin[8]; char st[12]; char br[8];
    botzieEspCopyQueryVal(q, "pin=", pin, sizeof(pin));
    botzieEspCopyQueryVal(q, "state=", st, sizeof(st));
    botzieEspCopyQueryVal(q, "brightness=", br, sizeof(br));
    if (pin[0] && br[0]) botzieHandleCommand(String("led:") + pin + ":brightness:" + br);
    if (pin[0] && st[0]) botzieHandleCommand(String("led:") + pin + ":" + st);
    return;
  }
  if (strncmp(uri, "servo", 5) == 0) {
    char pin[8]; char ang[8]; char rng[8];
    botzieEspCopyQueryVal(q, "pin=", pin, sizeof(pin));
    botzieEspCopyQueryVal(q, "angle=", ang, sizeof(ang));
    botzieEspCopyQueryVal(q, "range=", rng, sizeof(rng));
    if (pin[0] && rng[0]) botzieHandleCommand(String("servo:") + pin + ":range:" + rng);
    if (pin[0] && ang[0]) botzieHandleCommand(String("servo:") + pin + ":" + ang);
    else if (pin[0] && !rng[0]) botzieHandleCommand(String("servo:") + pin + ":90");
    return;
  }
  if (strncmp(uri, "radar", 5) == 0) {
    char st[12]; char bp[8]; char pn[8]; char tr[8]; char ec[8]; char sv[8];
    botzieEspCopyQueryVal(q, "state=", st, sizeof(st));
    botzieEspCopyQueryVal(q, "beep=", bp, sizeof(bp));
    botzieEspCopyQueryVal(q, "pin=", pn, sizeof(pn));
    botzieEspCopyQueryVal(q, "trig=", tr, sizeof(tr));
    botzieEspCopyQueryVal(q, "echo=", ec, sizeof(ec));
    botzieEspCopyQueryVal(q, "servo=", sv, sizeof(sv));
    if (tr[0]) botzieHandleCommand(String("radar:trig:") + tr);
    if (ec[0]) botzieHandleCommand(String("radar:echo:") + ec);
    if (st[0]) botzieHandleCommand(String("radar:") + st);
    if (sv[0]) botzieHandleCommand(String("radar:servo:") + sv);
    else if (pn[0]) botzieHandleCommand(String("radar:servo:") + pn);
    if (bp[0]) botzieHandleCommand(String("radar:beep:") + bp);
    if (!st[0] && !bp[0] && !pn[0] && !tr[0] && !ec[0] && !sv[0]) botzieHandleCommand(String("radar:on"));
    return;
  }
  if (q) *q = '\\0';
  if (uri[0]) botzieHandleCommand(String(uri));
}

void botzieEspHandleHttp(int linkId, char* payload) {
  char uri[64];
  uri[0] = '\\0';
  bool isPost = false;
  char* line = strstr(payload, "GET ");
  if (!line) {
    line = strstr(payload, "POST ");
    isPost = line != NULL;
    if (line) line += 5;
  } else {
    line += 4;
  }
  if (line) {
    while (*line == ' ') line++;
    int i = 0;
    while (*line && *line != ' ' && *line != '\\r' && *line != '\\n' && i < 63) {
      uri[i++] = *line++;
    }
    uri[i] = '\\0';
  }
  if (isPost) {
    char* body = strstr(payload, "\\r\\n\\r\\n");
    if (body && body[4]) {
      body += 4;
      char tmp[64];
      int i = 0;
      while (body[i] && body[i] != '\\r' && body[i] != '\\n' && i < 63) {
        tmp[i] = body[i];
        i++;
      }
      tmp[i] = '\\0';
      if (tmp[0]) botzieHandleCommand(String(tmp));
    } else if (uri[0]) {
      botzieEspHandleQuery(uri);
    }
  } else if (uri[0]) {
    botzieEspHandleQuery(uri);
  }
  botzieEspHttpOk(linkId);
}

void botzieProcessEsp01() {
  static char buf[180];
  static uint8_t len = 0;
  while (BotzieEsp.available()) {
    char c = (char)BotzieEsp.read();
    if (len < sizeof(buf) - 1) {
      buf[len++] = c;
      buf[len] = '\\0';
    } else {
      len = 0;
      buf[0] = '\\0';
    }
    if ((strstr(buf, "GET ") || strstr(buf, "POST ")) &&
        (strstr(buf, " HTTP/") || strstr(buf, "\\r\\n\\r\\n"))) {
      int linkId = 0;
      char* ipd = strstr(buf, "+IPD,");
      if (ipd) sscanf(ipd, "+IPD,%d,", &linkId);
      botzieEspHandleHttp(linkId, buf);
      len = 0;
      buf[0] = '\\0';
    }
  }
}

bool botzieEspInit() {
  Serial.println(F("[Botzie] ESP-01 init (D13 RX / D2 TX)"));
  BotzieEsp.begin(9600);
  BotzieEsp.listen();
  delay(2000);
  botzieEspFlush();
  for (int i = 0; i < 5; i++) {
    if (botzieEspSendAT("AT", "OK", 3000)) {
      Serial.println(F("[Botzie] ESP-01 ready"));
      botzieEspSendAT("ATE0", "OK", 1000);
      return true;
    }
    delay(400);
  }
  Serial.println(F("[Botzie] ESP-01 not responding — check 3.3V / D13 / D2"));
  return false;
}

void botzieEspStartWifi(bool apMode, const char* ssid, const char* pass) {
  if (!botzieEspInit()) return;
  char cmd[96];
  if (apMode) {
    botzieEspSendAT("AT+CWMODE=2", "OK", 2000);
    delay(200);
    if (pass && strlen(pass) >= 8) {
      snprintf(cmd, sizeof(cmd), "AT+CWSAP=\\"%s\\",\\"%s\\",1,4", ssid, pass);
    } else {
      snprintf(cmd, sizeof(cmd), "AT+CWSAP=\\"%s\\",\\"\\",1,0", ssid);
    }
    botzieEspSendAT(cmd, "OK", 4000);
    botzieWifiApMode = true;
  } else {
    botzieEspSendAT("AT+CWMODE=1", "OK", 2000);
    delay(200);
    snprintf(cmd, sizeof(cmd), "AT+CWJAP=\\"%s\\",\\"%s\\"", ssid, pass);
    bool joined = botzieEspSendAT(cmd, "WIFI GOT IP", 20000);
    if (!joined && strstr(botzieEspResp, "OK") == NULL) {
      Serial.println(F("[Botzie] ESP-01 join failed (SSID/password)"));
      return;
    }
    botzieWifiApMode = false;
  }
  botzieEspSendAT("AT+CIPMUX=1", "OK", 2000);
  botzieEspSendAT("AT+CIPSERVER=1,80", "OK", 2000);
  botzieWifiEnabled = true;
  Serial.print(F("[Botzie] ESP-01 WiFi "));
  Serial.println(apMode ? F("AP") : F("STA"));
  Serial.print(F("[Botzie] name/SSID: "));
  Serial.println(ssid);
  if (apMode) {
    Serial.println(F("[Botzie] Join hotspot, IP 192.168.4.1"));
  } else {
    botzieEspSendAT("AT+CIFSR", NULL, 2500);
    Serial.print(F("[Botzie] CIFSR "));
    Serial.println(botzieEspResp);
  }
}
`;
            Blockly.Arduino.setups_.botzie_wifi = `
botzieEspStartWifi(${mode === 'AP' ? 'true' : 'false'}, ${ssid}, ${password});
`;
            Blockly.Arduino.loops_['00_botzie_wireless'] = 'botzieProcessWireless();\n';
            return '';
        }

        Blockly.Arduino.includes_.botzie_wifi = '#include <WiFi.h>\n#include <WebServer.h>\n#include <DNSServer.h>';
        Blockly.Arduino.definitions_.botzie_webserver = 'WebServer botzieServer(80);\nDNSServer botzieDns;\nbool botzieDnsOn = false;';
        Blockly.Arduino.definitions_.botzie_wifi_handlers = `
void botzieSendCors() {
  botzieServer.sendHeader("Access-Control-Allow-Origin", "*");
  botzieServer.sendHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  botzieServer.sendHeader("Access-Control-Allow-Headers", "Content-Type");
}

void botzieSendPlain(int code, const String &msg) {
  botzieSendCors();
  botzieServer.send(code, "text/plain", msg);
}

void botzieLogHttp() {
  Serial.print("APP WIFI: ");
  Serial.print(botzieServer.method() == HTTP_POST ? "POST " : "GET ");
  Serial.print(botzieServer.uri());
  for (int i = 0; i < botzieServer.args(); i++) {
    Serial.print(i == 0 ? " " : " ");
    Serial.print(botzieServer.argName(i));
    Serial.print("=");
    Serial.print(botzieServer.arg(i));
  }
  Serial.println();
}

void botzieHandleHttpOptions() {
  botzieSendCors();
  botzieServer.send(204);
}

void botzieHandleHttpCmd() {
  botzieLogHttp();
  String body = botzieServer.hasArg("plain") ? botzieServer.arg("plain") : botzieServer.arg("cmd");
  body.trim();
  if (body.length() > 0) {
    botzieHandleCommand(body);
    botzieSendPlain(200, botzieLastReply.length() ? botzieLastReply : "OK");
  } else {
    botzieSendPlain(400, "ERR:EMPTY");
  }
}

void botzieHandleHttpConnect() {
  botzieLogHttp();
  botzieAllLedsOff();
  botzieTracePrefix();
  Serial.println("WiFi app connected");
  botzieSendPlain(200, "OK");
}

void botzieHandleHttpPing() {
  botzieLogHttp();
  botzieSendPlain(200, "OK");
}

void botzieHandleHttpSpeed() {
  botzieLogHttp();
  if (botzieServer.hasArg("level")) {
    int level = botzieServer.arg("level").toInt();
#if defined(BOTZIE_KIT_ROBOTICS)
    botzieSetSpeedFromLevel(constrain(level, 0, 5));
    botzieSendPlain(200, String("SPEED:") + String(botzieMotorSpeed));
    return;
#else
    int pct = constrain(level * 20, 0, 100);
    botzieSetSpeedPercent(pct);
#endif
  }
  botzieSendPlain(200, "OK");
}

String botzieHttpPathCommand() {
  String uri = botzieServer.uri();
  if (uri.length() > 0 && uri.charAt(0) == '/') uri = uri.substring(1);
  int qIdx = uri.indexOf('?');
  if (qIdx >= 0) uri = uri.substring(0, qIdx);
  uri.trim();
  return uri;
}

void botzieHandleHttpDrive() {
  botzieLogHttp();
  String uri = botzieHttpPathCommand();
  if (uri.length() == 0) {
    botzieSendPlain(404, "ERR:NOT_FOUND");
    return;
  }
#if defined(BOTZIE_KIT_ROBOTICS)
  String low = uri;
  low.toLowerCase();
  if (low == "cmd_b") {
    botzieWifiPaused = true;
    botzieWifiDriveCmd = "none";
    botzieApplyRoboticsMotion('n');
    botzieLastCmdMs = 0;
    botzieTelemCommand = "stop";
    botzieTelemDirection = "stop";
  } else if (low == "cmd_f") {
    if (botzieLastMovement.length() && botzieMotorSpeed > 0) {
      botzieNoteWifiDrive(botzieLastMovement);
    }
  } else if (low == "idle" || low == "stop" || low == "halt" || low == "brake") {
    botzieWifiDriveCmd = "none";
    botzieWifiPaused = false;
    botzieApplyRoboticsMotion('n');
    botzieLastCmdMs = 0;
    botzieTelemCommand = "stop";
    botzieTelemDirection = "stop";
  } else if (low == "rotatecw") botzieNoteWifiDrive("cw");
  else if (low == "rotateacw") botzieNoteWifiDrive("acw");
  else if (low == "forward" || low == "backward" || low == "left" || low == "right") botzieNoteWifiDrive(low);
  else botzieHandleCommand(uri);
  botzieSendPlain(200, botzieBuildTelemetryPacket());
  return;
#else
  botzieHandleCommand(uri);
  botzieSendPlain(200, botzieLastReply.length() ? botzieLastReply : "OK");
#endif
}

void botzieHandleHttpGeneric() {
  botzieLogHttp();
  String uri = botzieHttpPathCommand();
  if (uri.length() == 0) {
    botzieSendPlain(404, "ERR:NOT_FOUND");
    return;
  }
  botzieHandleCommand(uri);
  botzieSendPlain(200, botzieLastReply.length() ? botzieLastReply : "OK");
}

void botzieHandleHttpLed() {
  botzieLogHttp();
  if (!botzieServer.hasArg("pin")) {
    botzieSendPlain(400, "Missing pin");
    return;
  }
  String pin = botzieServer.arg("pin");
  if (botzieServer.hasArg("brightness")) {
    botzieHandleLedCommand(String("led:") + pin + ":brightness:" + botzieServer.arg("brightness"));
  }
  if (botzieServer.hasArg("state")) {
    botzieHandleLedCommand(String("led:") + pin + ":" + botzieServer.arg("state"));
  }
  botzieSendPlain(200, botzieLastReply.length() ? botzieLastReply : "OK");
}

void botzieHandleHttpServo() {
  botzieLogHttp();
  int pin = -1;
  if (botzieServer.hasArg("pin")) {
    pin = botzieParsePinNumber(botzieServer.arg("pin"));
  } else if (botzieServer.hasArg("index")) {
    int maybePin = botzieServer.arg("index").toInt();
    pin = maybePin >= 2 ? maybePin : -1;
  } else if (botzieServer.hasArg("servo")) {
    int maybePin = botzieServer.arg("servo").toInt();
    pin = maybePin >= 2 ? maybePin : -1;
  }
  if (pin < 0) {
    botzieSendPlain(400, "Missing pin");
    return;
  }
  int index = botzieServoIndexForPin(pin);
  if (index < 0) {
    botzieSendPlain(400, "Invalid pin");
    return;
  }
  if (botzieServer.hasArg("range")) {
    botzieSetServoRange((uint8_t)index, botzieServer.arg("range").toInt());
  }
  int angle = botzieServer.hasArg("angle") ? botzieServer.arg("angle").toInt() : 90;
  botzieMoveServo((uint8_t)index, angle);
  botzieSendPlain(200, botzieLastReply.length() ? botzieLastReply : "OK");
}

void botzieHandleHttpRadar() {
  botzieLogHttp();
  if (botzieServer.hasArg("trig")) {
    botzieHandleRadarCommand(String("radar:trig:") + botzieServer.arg("trig"));
  }
  if (botzieServer.hasArg("echo")) {
    botzieHandleRadarCommand(String("radar:echo:") + botzieServer.arg("echo"));
  }
  if (botzieServer.hasArg("servo")) {
    botzieHandleRadarCommand(String("radar:servo:") + botzieServer.arg("servo"));
  }
  if (botzieServer.hasArg("state")) {
    botzieHandleRadarCommand(String("radar:") + botzieServer.arg("state"));
  }
  if (botzieServer.hasArg("pin")) {
    botzieHandleRadarCommand(String("radar:servo:") + botzieServer.arg("pin"));
  }
  if (botzieServer.hasArg("beep")) {
    botzieHandleRadarCommand(String("radar:beep:") + botzieServer.arg("beep"));
  }
  if (!botzieServer.hasArg("state") && !botzieServer.hasArg("pin") && !botzieServer.hasArg("beep") &&
      !botzieServer.hasArg("trig") && !botzieServer.hasArg("echo") && !botzieServer.hasArg("servo")) {
    botzieHandleRadarCommand("radar:on");
  }
  botzieSendPlain(200, botzieLastReply.length() ? botzieLastReply : "OK");
}

#if defined(BOTZIE_ZA_MATRIX_WEB) && defined(BOTZIE_ZA_MATRIX_PIN)
void botzieZaRegisterMatrixRoutes(WebServer &srv);
#endif

void botzieRegisterCarControlRoutes() {
  botzieServer.on("/cmd", HTTP_POST, botzieHandleHttpCmd);
  botzieServer.on("/command", HTTP_OPTIONS, botzieHandleHttpOptions);
  botzieServer.on("/command", HTTP_GET, []() {
    botzieLogHttp();
    if (!botzieServer.hasArg("cmd")) {
      botzieSendPlain(400, "Missing cmd");
      return;
    }
    botzieHandleCommand(botzieServer.arg("cmd"));
    botzieSendPlain(200, botzieLastReply.length() ? botzieLastReply : "OK");
  });
  botzieServer.on("/command", HTTP_POST, botzieHandleHttpCmd);
  botzieServer.on("/connect", HTTP_GET, botzieHandleHttpConnect);
  botzieServer.on("/ping", HTTP_GET, botzieHandleHttpPing);
  botzieServer.on("/speed", HTTP_GET, botzieHandleHttpSpeed);
  botzieServer.on("/led", HTTP_OPTIONS, botzieHandleHttpOptions);
  botzieServer.on("/led", HTTP_GET, botzieHandleHttpLed);
  botzieServer.on("/servo", HTTP_OPTIONS, botzieHandleHttpOptions);
  botzieServer.on("/servo", HTTP_GET, botzieHandleHttpServo);
  botzieServer.on("/radar", HTTP_OPTIONS, botzieHandleHttpOptions);
  botzieServer.on("/radar", HTTP_GET, botzieHandleHttpRadar);
  botzieServer.on("/cmd_f", HTTP_GET, botzieHandleHttpDrive);
  botzieServer.on("/cmd_b", HTTP_GET, botzieHandleHttpDrive);
  botzieServer.on("/left", HTTP_GET, botzieHandleHttpDrive);
  botzieServer.on("/right", HTTP_GET, botzieHandleHttpDrive);
  botzieServer.on("/forward", HTTP_GET, botzieHandleHttpDrive);
  botzieServer.on("/backward", HTTP_GET, botzieHandleHttpDrive);
  botzieServer.on("/stop", HTTP_GET, botzieHandleHttpDrive);
  botzieServer.on("/idle", HTTP_GET, botzieHandleHttpDrive);
  botzieServer.on("/halt", HTTP_GET, botzieHandleHttpDrive);
  botzieServer.on("/brake", HTTP_GET, botzieHandleHttpDrive);
  botzieServer.on("/rotateCW", HTTP_GET, botzieHandleHttpDrive);
  botzieServer.on("/rotateACW", HTTP_GET, botzieHandleHttpDrive);
  botzieServer.on("/rotatecw", HTTP_GET, botzieHandleHttpDrive);
  botzieServer.on("/rotateacw", HTTP_GET, botzieHandleHttpDrive);
  botzieServer.on("/resume", HTTP_GET, botzieHandleHttpDrive);
#if defined(BOTZIE_ZA_MATRIX_WEB) && defined(BOTZIE_ZA_MATRIX_PIN)
  botzieZaRegisterMatrixRoutes(botzieServer);
#endif
  botzieServer.onNotFound(botzieHandleHttpGeneric);
}
`;
        if (mode === 'AP') {
            const roboticsAp = botzieIsIntermediateKit(Blockly);
            Blockly.Arduino.setups_.botzie_wifi = roboticsAp ? `
strncpy(botzieBleName, ${ssid}, sizeof(botzieBleName) - 1);
botzieBleName[sizeof(botzieBleName) - 1] = '\\0';
WiFi.persistent(false);
WiFi.mode(WIFI_AP);
WiFi.setSleep(false);
WiFi.softAPConfig(IPAddress(192, 168, 4, 1), IPAddress(192, 168, 4, 1), IPAddress(255, 255, 255, 0));
WiFi.softAP(botzieBleName, ${password}, 1, 0, 4);
delay(300);
botzieDns.start(53, "*", IPAddress(192, 168, 4, 1));
botzieDnsOn = true;
botzieMotorSpeed = 0;
botzieLeftSpeed = 0;
botzieRightSpeed = 0;
botzieTelemTickMs = millis();
botzieRegisterCarControlRoutes();
botzieServer.begin();
botzieWifiEnabled = true;
botzieWifiApMode = true;
botzieTracePrefix();
Serial.println("AP started (AI & Robotics)");
Serial.println("CarControl routes: /connect /speed /cmd_f /cmd_b /idle");
Serial.print("Botzie AP SSID: ");
Serial.println(WiFi.softAPSSID());
Serial.print("Botzie AP IP: ");
Serial.println(WiFi.softAPIP());
Serial.println("Phone: stay on this WiFi without internet");
` : `
strncpy(botzieBleName, ${ssid}, sizeof(botzieBleName) - 1);
botzieBleName[sizeof(botzieBleName) - 1] = '\\0';
WiFi.persistent(false);
WiFi.mode(WIFI_AP);
WiFi.setSleep(false);
WiFi.softAPConfig(IPAddress(192, 168, 4, 1), IPAddress(192, 168, 4, 1), IPAddress(255, 255, 255, 0));
if (strlen(${password}) >= 8) {
  WiFi.softAP(botzieBleName, ${password}, 1, 0, 4);
} else {
  WiFi.softAP(botzieBleName, NULL, 1, 0, 4);
}
botzieRegisterCarControlRoutes();
botzieServer.begin();
botzieWifiEnabled = true;
botzieWifiApMode = true;
botzieTracePrefix();
Serial.println("AP started (no internet is normal)");
Serial.println("CarControl routes: /connect /speed /cmd_f /cmd_b /idle");
Serial.print("Botzie AP SSID: ");
Serial.println(WiFi.softAPSSID());
Serial.print("Botzie AP IP: ");
Serial.println(WiFi.softAPIP());
Serial.println("Phone: stay on this WiFi without internet");
`;
        } else {
            Blockly.Arduino.setups_.botzie_wifi = `
strncpy(botzieBleName, ${ssid}, sizeof(botzieBleName) - 1);
botzieBleName[sizeof(botzieBleName) - 1] = '\\0';
WiFi.persistent(false);
WiFi.mode(WIFI_STA);
WiFi.setSleep(false);
WiFi.begin(${ssid}, ${password});
unsigned long botzieWifiStart = millis();
while (WiFi.status() != WL_CONNECTED && millis() - botzieWifiStart < 20000) {
  delay(250);
}
if (WiFi.status() != WL_CONNECTED) {
  botzieTracePrefix();
  Serial.println("WiFi join failed (check SSID/password)");
} else {
  unsigned long botzieDhcpStart = millis();
  while (WiFi.localIP()[0] == 0 && millis() - botzieDhcpStart < 15000) {
    delay(250);
  }
  botzieRegisterCarControlRoutes();
  botzieServer.begin();
  botzieWifiEnabled = true;
  botzieWifiApMode = false;
  botzieTracePrefix();
  Serial.println("WiFi connected");
  Serial.println("CarControl routes: /connect /speed /cmd_f /cmd_b /idle");
  Serial.print("Botzie WiFi IP: ");
  Serial.println(WiFi.localIP());
  if (WiFi.localIP()[0] == 0) {
    botzieTracePrefix();
    Serial.println("DHCP failed — no IP from router");
  } else {
    botzieTracePrefix();
    Serial.print("Use this IP in app: ");
    Serial.println(WiFi.localIP());
  }
}
`;
        }
        Blockly.Arduino.loops_['00_botzie_wireless'] = (Blockly.Arduino.loops_['00_botzie_wireless'] || 'botzieProcessWireless();\n') +
            'if (botzieWifiEnabled) botzieServer.handleClient();\n' +
            'if (botzieDnsOn) botzieDns.processNextRequest();\n';
        return '';
    };

    Blockly.Arduino.botzie_disconnect = function () {
        ensureBotzieBase(Blockly);
        let code = 'botzieDisconnect();\n';
        if (isEsp32Kit(Blockly) && Blockly.Arduino.setups_.botzie_wifi) {
            code += `if (botzieWifiEnabled) {
  botzieServer.stop();
  if (botzieWifiApMode) {
    WiFi.softAPdisconnect(true);
    botzieWifiApMode = false;
  } else {
    WiFi.disconnect(true);
  }
  botzieWifiEnabled = false;
}
`;
        }
        return code;
    };

    const moveBlocks = {
        botzie_move_forward: 'botzieMoveForward();\n',
        botzie_move_backward: 'botzieMoveBackward();\n',
        botzie_turn_left: 'botzieTurnLeft();\n',
        botzie_turn_right: 'botzieTurnRight();\n',
        botzie_stop: 'botzieStopMotors();\n',
        botzie_rotate_cw: 'botzieRotateCW();\n',
        botzie_rotate_ccw: 'botzieRotateCCW();\n'
    };
    Object.keys(moveBlocks).forEach(type => {
        Blockly.Arduino[type] = function () {
            ensureBotzieBase(Blockly);
            return moveBlocks[type];
        };
    });

    Blockly.Arduino.botzie_move_direction_speed = function (block) {
        ensureBotzieBase(Blockly);
        const dir = block.getFieldValue('DIR');
        const speed = Blockly.Arduino.valueToCode(block, 'SPEED', order) || '200';
        const map = {
            FORWARD: 'botzieMoveForward();\n',
            BACKWARD: 'botzieMoveBackward();\n',
            LEFT: 'botzieTurnLeft();\n',
            RIGHT: 'botzieTurnRight();\n'
        };
        return `botzieLeftSpeed = ${speed};\nbotzieRightSpeed = ${speed};\n${map[dir] || ''}`;
    };

    Blockly.Arduino.botzie_set_lr_speed = function (block) {
        ensureBotzieBase(Blockly);
        const left = Blockly.Arduino.valueToCode(block, 'LEFT', order) || '200';
        const right = Blockly.Arduino.valueToCode(block, 'RIGHT', order) || '200';
        return `botzieSetLeftRightSpeed(${left}, ${right});\n`;
    };

    Blockly.Arduino.botzie_set_speed_percent = function (block) {
        ensureBotzieBase(Blockly);
        const pct = Blockly.Arduino.valueToCode(block, 'PCT', order) || '70';
        return `botzieSetSpeedPercent(${pct});\n`;
    };

    Blockly.Arduino.botzie_increase_speed = function (block) {
        ensureBotzieBase(Blockly);
        const amt = Blockly.Arduino.valueToCode(block, 'AMT', order) || '10';
        return `botzieMotorSpeed = min(botzieMotorSpeed + ${amt}, 255);\nbotzieLeftSpeed = botzieMotorSpeed;\nbotzieRightSpeed = botzieMotorSpeed;\n`;
    };

    Blockly.Arduino.botzie_decrease_speed = function (block) {
        ensureBotzieBase(Blockly);
        const amt = Blockly.Arduino.valueToCode(block, 'AMT', order) || '10';
        return `botzieMotorSpeed = max(botzieMotorSpeed - ${amt}, 0);\nbotzieLeftSpeed = botzieMotorSpeed;\nbotzieRightSpeed = botzieMotorSpeed;\n`;
    };

    Blockly.Arduino.botzie_speed_value = function () {
        ensureBotzieBase(Blockly);
        return ['botzieMotorSpeed', order];
    };

    Blockly.Arduino.botzie_distance_cm = function () {
        ensureBotzieBase(Blockly);
        return ['botzieReadDistanceCm()', order];
    };

    Blockly.Arduino.botzie_obstacle_detected = function (block) {
        ensureBotzieBase(Blockly);
        const cm = Blockly.Arduino.valueToCode(block, 'CM', order) || '20';
        return [`botzieObstacleWithinCm(${cm})`, Blockly.Arduino.ORDER_UNARY_POSTFIX || order];
    };

    Blockly.Arduino.botzie_line_sensor_left = function () {
        ensureBotzieBase(Blockly);
        return ['botzieReadLineLeft()', order];
    };

    Blockly.Arduino.botzie_line_sensor_right = function () {
        ensureBotzieBase(Blockly);
        return ['botzieReadLineRight()', order];
    };

    Blockly.Arduino.botzie_send_terminal = function (block) {
        ensureBotzieBase(Blockly);
        const text = Blockly.Arduino.valueToCode(block, 'TEXT', order) || '""';
        return `botzieLog(${text});\n`;
    };

    Blockly.Arduino.botzie_send_graph = function (block) {
        ensureBotzieBase(Blockly);
        const label = Blockly.Arduino.valueToCode(block, 'LABEL', order) || '"distance"';
        const value = Blockly.Arduino.valueToCode(block, 'VALUE', order) || '0';
        return `botzieGraph(String(${label}), (float)(${value}));\n`;
    };

    Blockly.Arduino.botzie_action_command = function (block) {
        ensureBotzieBase(Blockly);
        const action = block.getFieldValue('ACTION') || 'forward';
        const actId = {
            forward: 1,
            backward: 2,
            left: 3,
            right: 4,
            stop: 5,
            rotateCW: 6,
            rotateCCW: 7,
            resume: 8
        }[action] || 1;
        const cmd = Blockly.Arduino.valueToCode(block, 'CMD', order) || `"${action}"`;
        Blockly.Arduino.setups_.botzie_cmd_maps =
            (Blockly.Arduino.setups_.botzie_cmd_maps || '') +
            `botzieRegisterCommand(${cmd}, ${actId});\n`;
        return '';
    };

    Blockly.Arduino.botzie_command_is = function (block) {
        ensureBotzieBase(Blockly);
        const cmd = block.getFieldValue('CMD');
        let branch = Blockly.Arduino.statementToCode(block, 'STACK');
        branch = Blockly.Arduino.addLoopTrap(branch, block.id);
        Blockly.Arduino.loops_[`botzie_cmd_${cmd}_${block.id}`] =
            `if (botzieLastCommand == "${cmd}") {\n${branch}}\n`;
        return '';
    };

    Blockly.Arduino.botzie_received_command = function () {
        ensureBotzieBase(Blockly);
        return ['botzieLastCommand', order];
    };

    Blockly.Arduino.botzie_beep = function (block) {
        ensureBotzieBase(Blockly);
        const secs = Blockly.Arduino.valueToCode(block, 'SECS', order) || '1';
        return `digitalWrite(BOTZIE_BUZZER_PIN, HIGH);\ndelay((unsigned long)((${secs}) * 1000.0));\ndigitalWrite(BOTZIE_BUZZER_PIN, LOW);\n`;
    };

    Blockly.Arduino.botzie_motor_setup = function (block) {
        ensureBotzieBase(Blockly);
        const kitMap = BOTZIE_MOTOR_SETUP_MAP[botzieMotorKitKey(Blockly)] || {};
        const entry = kitMap[block.getFieldValue('MOTOR') || 'M1'];
        if (!entry) {
            return '';
        }
        let pin1 = String(block.getFieldValue('PIN1') || entry.pins[0]);
        let pin2 = String(block.getFieldValue('PIN2') || entry.pins[1]);
        if (!entry.pins.includes(pin1) || !entry.pins.includes(pin2) || pin1 === pin2) {
            pin1 = entry.pins[0];
            pin2 = entry.pins[1];
        }
        // First pin = forward pin, second pin = backward pin.
        let defs = Blockly.Arduino.definitions_.botzie_pins || '';
        const setDefine = (name, value) => {
            const re = new RegExp(`^#define ${name} .*$`, 'm');
            defs = defs.replace(re, `#define ${name} ${value}`);
        };
        entry.fwd.forEach((name) => setDefine(name, pin1));
        entry.bwd.forEach((name) => setDefine(name, pin2));
        Blockly.Arduino.definitions_.botzie_pins = defs;
        return '';
    };

    // =====================================================
    // ZAPPIE ATTACHMENTS (servo / LED matrix by app command)
    // Only for Zappie. User sets pin, angle, time and command.
    // =====================================================
    const BOTZIE_ZA_CORE = `
// ===== Zappie attachments: servo / LED matrix by app command =====
#define BOTZIE_ZA_MAX 16
#define BOTZIE_ZA_SERVOS 4
#define BZA_ANGLE 1
#define BZA_STEP 2
#define BZA_SPIN 3
#define BZA_MATRIX 4
// Smooth servo: move 1 degree every BOTZIE_ZA_SMOOTH_MS (12 ms -> 90 deg in about 1 s).
#ifndef BOTZIE_ZA_SMOOTH_MS
#define BOTZIE_ZA_SMOOTH_MS 12
#endif

struct BotzieZaAction {
  String cmd;
  uint8_t type;
  int pin;
  int v1;
  int v2;
  int v3;
  int v4;
  String pat;
};
BotzieZaAction botzieZaActions[BOTZIE_ZA_MAX];
uint8_t botzieZaCount = 0;

struct BotzieZaServo {
  int pin;
  bool attached;
  bool spin;
  int angle;
  int pos;
  unsigned long nextMove;
  unsigned long spinUntil;
};
BotzieZaServo botzieZaServos[BOTZIE_ZA_SERVOS];
Servo botzieZaServoPwm[BOTZIE_ZA_SERVOS];
uint8_t botzieZaServoCount = 0;
bool botzieZaStarted = false;

#if defined(BOTZIE_ZA_MATRIX_PIN)
#define BOTZIE_ZA_ROWS 6
#define BOTZIE_ZA_COLS 7
#define BOTZIE_ZA_LEDS (BOTZIE_ZA_ROWS * BOTZIE_ZA_COLS)
Adafruit_NeoPixel botzieZaMatrix(BOTZIE_ZA_LEDS, BOTZIE_ZA_MATRIX_PIN, NEO_GRB + NEO_KHZ800);
bool botzieZaGrid[BOTZIE_ZA_LEDS];
uint8_t botzieZaOnR = 255;
uint8_t botzieZaOnG = 255;
uint8_t botzieZaOnB = 255;
unsigned long botzieZaMatrixUntil = 0;

// Mirror X + serpentine (zig-zag) wiring, same as the Zappie Matrix sketch.
int botzieZaMapIndex(int row, int col) {
  col = BOTZIE_ZA_COLS - 1 - col;
  if (row % 2 == 1) col = BOTZIE_ZA_COLS - 1 - col;
  return row * BOTZIE_ZA_COLS + col;
}

void botzieZaMatrixShowGrid() {
  uint32_t on = botzieZaMatrix.Color(botzieZaOnR, botzieZaOnG, botzieZaOnB);
  for (int row = 0; row < BOTZIE_ZA_ROWS; row++) {
    for (int col = 0; col < BOTZIE_ZA_COLS; col++) {
      int g = row * BOTZIE_ZA_COLS + col;
      botzieZaMatrix.setPixelColor(botzieZaMapIndex(row, col), botzieZaGrid[g] ? on : 0);
    }
  }
  botzieZaMatrix.show();
}

// Painter colours: 0 = off, 1..8 (same order as the block's painter).
uint32_t botzieZaPaletteColor(char k) {
  switch (k) {
    case '1': return botzieZaMatrix.Color(255, 0, 0);
    case '2': return botzieZaMatrix.Color(255, 200, 0);
    case '3': return botzieZaMatrix.Color(255, 0, 255);
    case '4': return botzieZaMatrix.Color(0, 229, 255);
    case '5': return botzieZaMatrix.Color(0, 51, 255);
    case '6': return botzieZaMatrix.Color(0, 255, 0);
    case '7': return botzieZaMatrix.Color(255, 128, 0);
    case '8': return botzieZaMatrix.Color(0, 160, 64);
    default: return 0;
  }
}

// Pattern = 42 chars, row by row (same grid as the painter and web page).
void botzieZaMatrixDrawPattern(const String &pat) {
  for (int row = 0; row < BOTZIE_ZA_ROWS; row++) {
    for (int col = 0; col < BOTZIE_ZA_COLS; col++) {
      int g = row * BOTZIE_ZA_COLS + col;
      char k = (g < (int)pat.length()) ? pat.charAt(g) : '0';
      botzieZaMatrix.setPixelColor(botzieZaMapIndex(row, col), botzieZaPaletteColor(k));
    }
  }
  botzieZaMatrix.show();
}
#endif

bool botzieZaIsCommand(const String &low) {
  for (uint8_t i = 0; i < botzieZaCount; i++) {
    if (botzieZaActions[i].cmd == low) return true;
  }
  return false;
}

int botzieZaServoSlot(int pin) {
  for (uint8_t i = 0; i < botzieZaServoCount; i++) {
    if (botzieZaServos[i].pin == pin) return i;
  }
  if (botzieZaServoCount >= BOTZIE_ZA_SERVOS) return -1;
  uint8_t slot = botzieZaServoCount++;
  botzieZaServos[slot].pin = pin;
  botzieZaServos[slot].attached = false;
  botzieZaServos[slot].spin = false;
  botzieZaServos[slot].angle = -1;
  botzieZaServos[slot].pos = -1;
  botzieZaServos[slot].nextMove = 0;
  botzieZaServos[slot].spinUntil = 0;
  return slot;
}

void botzieZaAttach(uint8_t slot) {
  BotzieZaServo &sv = botzieZaServos[slot];
  if (sv.attached) return;
  botzieEnsureServoTimers();
  botzieZaServoPwm[slot].setPeriodHertz(50);
  botzieZaServoPwm[slot].attach(sv.pin, 500, 2400);
  sv.attached = true;
}

void botzieZaRegister(String cmd, uint8_t type, int pin, int v1, int v2, int v3, int v4) {
  cmd.trim();
  cmd.toLowerCase();
  if (cmd.length() == 0) return;
  if (botzieZaCount >= BOTZIE_ZA_MAX) return;
  BotzieZaAction &a = botzieZaActions[botzieZaCount++];
  a.cmd = cmd;
  a.type = type;
  a.pin = pin;
  a.v1 = v1;
  a.v2 = v2;
  a.v3 = v3;
  a.v4 = v4;
  a.pat = "";
  if (type == BZA_MATRIX) return;
  int slot = botzieZaServoSlot(pin);
  if (slot < 0) return;
  if (type == BZA_SPIN) botzieZaServos[slot].spin = true;
  if (type == BZA_STEP && botzieZaServos[slot].angle < 0) {
    botzieZaServos[slot].angle = constrain(v4, 0, 180);
  }
}

#if defined(BOTZIE_ZA_MATRIX_PIN)
void botzieZaRegisterPattern(String cmd, const char *pat, int ms) {
  uint8_t before = botzieZaCount;
  botzieZaRegister(cmd, BZA_MATRIX, BOTZIE_ZA_MATRIX_PIN, 0, 0, 0, ms);
  if (botzieZaCount > before) botzieZaActions[botzieZaCount - 1].pat = pat;
}
#endif

void botzieZaBegin() {
  botzieZaStarted = true;
  for (uint8_t i = 0; i < botzieZaServoCount; i++) {
    BotzieZaServo &sv = botzieZaServos[i];
    if (sv.spin) {
      botzieZaAttach(i);
      botzieZaServoPwm[i].writeMicroseconds(1500);
    } else if (sv.angle >= 0) {
      botzieZaAttach(i);
      botzieZaServoPwm[i].write(sv.angle);
      sv.pos = sv.angle;
    }
  }
#if defined(BOTZIE_ZA_MATRIX_PIN)
  botzieZaMatrix.begin();
  botzieZaMatrix.setBrightness(50);
  botzieZaMatrix.clear();
  botzieZaMatrix.show();
#endif
}

void botzieZaStopSpins() {
  for (uint8_t i = 0; i < botzieZaServoCount; i++) {
    BotzieZaServo &sv = botzieZaServos[i];
    if (sv.spin && sv.attached) botzieZaServoPwm[i].writeMicroseconds(1500);
    sv.spinUntil = 0;
  }
}

void botzieZaRun(uint8_t idx) {
  const BotzieZaAction &a = botzieZaActions[idx];
  if (a.type == BZA_MATRIX) {
#if defined(BOTZIE_ZA_MATRIX_PIN)
    botzieZaMatrixDrawPattern(a.pat);
    botzieZaMatrixUntil = (a.v4 > 0) ? millis() + (unsigned long)a.v4 : 0;
    if (a.v4 > 0 && botzieZaMatrixUntil == 0) botzieZaMatrixUntil = 1;
    Serial.println("Zappie matrix pattern");
#endif
    return;
  }
  int slot = botzieZaServoSlot(a.pin);
  if (slot < 0) return;
  BotzieZaServo &sv = botzieZaServos[slot];
  botzieZaAttach(slot);
  if (a.type == BZA_ANGLE || a.type == BZA_STEP) {
    if (a.type == BZA_ANGLE) {
      sv.angle = constrain(a.v1, 0, 180);
    } else {
      int lo = constrain(min(a.v2, a.v3), 0, 180);
      int hi = constrain(max(a.v2, a.v3), 0, 180);
      if (sv.angle < 0) sv.angle = a.v4;
      sv.angle = constrain(sv.angle + a.v1, lo, hi);
    }
    // Smooth move: botzieZaTick() walks pos -> angle one degree at a time.
    // First move (position unknown) goes straight to the angle.
    if (sv.pos < 0) {
      sv.pos = sv.angle;
      botzieZaServoPwm[slot].write(sv.pos);
    }
    sv.nextMove = millis();
  } else if (a.type == BZA_SPIN) {
    int off = constrain(a.v2, 0, 100) * 4;
    int us = (a.v1 > 0) ? 1500 - off : 1500 + off;
    botzieZaServoPwm[slot].writeMicroseconds(us);
    sv.spinUntil = millis() + (unsigned long)max(a.v3, 1);
    if (sv.spinUntil == 0) sv.spinUntil = 1;
    Serial.print("Zappie servo 360 pin ");
    Serial.print(sv.pin);
    Serial.print(" -> ");
    Serial.print(us);
    Serial.println(" us");
    return;
  }
  Serial.print("Zappie servo pin ");
  Serial.print(sv.pin);
  Serial.print(" -> ");
  Serial.print(sv.angle);
  Serial.println(" deg");
}

// Moves a pin that a Servo Step block owns (smoothly, within 0..180).
// Returns false if no step block uses this pin.
bool botzieZaSetPinAngle(int pin, int angle) {
  for (uint8_t i = 0; i < botzieZaServoCount; i++) {
    BotzieZaServo &sv = botzieZaServos[i];
    if (sv.pin != pin || sv.spin) continue;
    if (!botzieZaStarted) botzieZaBegin();
    botzieZaAttach(i);
    sv.angle = constrain(angle, 0, 180);
    if (sv.pos < 0) {
      sv.pos = sv.angle;
      botzieZaServoPwm[i].write(sv.pos);
    }
    sv.nextMove = millis();
    botzieLastReply = "servo:D" + String(pin) + ":" + String(sv.angle);
    return true;
  }
  return false;
}

bool botzieZaHandle(const String &low) {
  if (!botzieZaStarted) botzieZaBegin();
  if (low == "n" || low == "stop") botzieZaStopSpins();
  bool hit = false;
  for (uint8_t i = 0; i < botzieZaCount; i++) {
    if (botzieZaActions[i].cmd == low) {
      botzieZaRun(i);
      hit = true;
    }
  }
  if (hit) botzieLastReply = String("ok:") + low;
  // User command wins: if the user set this command in a block, ONLY that block runs
  // (no car movement). Commands the user did not set go to the car as usual.
  return hit;
}

void botzieZaTick() {
  if (!botzieZaStarted) botzieZaBegin();
  unsigned long now = millis();
  for (uint8_t i = 0; i < botzieZaServoCount; i++) {
    BotzieZaServo &sv = botzieZaServos[i];
    if (sv.spinUntil != 0 && (long)(now - sv.spinUntil) >= 0) {
      botzieZaServoPwm[i].writeMicroseconds(1500);
      sv.spinUntil = 0;
    }
    if (!sv.spin && sv.attached && sv.angle >= 0 && sv.pos >= 0 && sv.pos != sv.angle &&
        (long)(now - sv.nextMove) >= 0) {
      sv.pos += (sv.angle > sv.pos) ? 1 : -1;
      botzieZaServoPwm[i].write(sv.pos);
      sv.nextMove = now + BOTZIE_ZA_SMOOTH_MS;
    }
  }
#if defined(BOTZIE_ZA_MATRIX_PIN)
  if (botzieZaMatrixUntil != 0 && (long)(now - botzieZaMatrixUntil) >= 0) {
    botzieZaMatrixUntil = 0;
    botzieZaMatrixShowGrid();
  }
#endif
}
`;

    const BOTZIE_ZA_WEB = `
#if defined(BOTZIE_ZA_MATRIX_WEB) && defined(BOTZIE_ZA_MATRIX_PIN)
// ===== Zappie LED matrix web page: open http://192.168.4.1 =====
WebServer *botzieZaSrv = nullptr;

const char botzieZaMatrixPage[] PROGMEM = R"rawliteral(
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>LED Matrix Control</title>
<style>
  * { box-sizing: border-box; }
  body { font-family: Arial, sans-serif; background:#111; color:#eee; text-align:center; padding:20px; }
  h1 { margin-bottom: 6px; font-size: 22px; }
  p.sub { color:#888; margin-top:0; font-size:13px; }
  #grid { display: inline-grid; grid-template-columns: repeat(7, 40px); grid-gap: 8px; justify-content: center; margin: 20px auto; }
  .led { width: 40px; height: 40px; border-radius: 50%; background: #2a2a2a; border: 2px solid #555; cursor: pointer; transition: background 0.15s, box-shadow 0.15s; }
  .led.on { box-shadow: 0 0 16px 5px var(--onglow, #fff); border-color: var(--onglow, #fff); }
  button { padding: 10px 20px; margin: 5px; font-size: 15px; border: none; border-radius: 6px; cursor: pointer; background:#2196F3; color:white; }
  #status { margin-top: 14px; font-size: 12px; color:#666; margin-bottom: 20px; }
  .color-card { border: 2px solid #333; border-radius: 10px; padding: 16px; background: #1a1a1a; max-width: 260px; margin: 0 auto; }
  .name { font-size: 13px; font-weight: bold; color: #ccc; letter-spacing: 0.5px; }
  #wheelWrap { position: relative; width: 220px; height: 220px; margin: 10px auto; touch-action: none; }
  #colorWheel, #pointerSvg { position: absolute; top: 0; left: 0; }
  #colorWheel { cursor: pointer; border-radius: 50%; }
  #pointerSvg { pointer-events: none; }
  .color-preview { display: flex; align-items: center; justify-content: center; gap: 10px; margin-top: 12px; }
  #swatch { width: 34px; height: 34px; border-radius: 8px; border: 2px solid #555; }
  #hexVal { font-size: 15px; font-weight: bold; color: #eee; }
</style>
</head>
<body>
<h1>Zappie LED Matrix</h1>
<p class="sub">6 &times; 7 &mdash; tap a dot to toggle it</p>
<div id="grid"></div>
<div>
  <button onclick="clearAll()">Clear All</button>
  <button onclick="fillAll()">Fill All</button>
</div>
<div id="status">connecting...</div>
<div class="color-card">
  <div class="name">ON COLOR</div>
  <div id="wheelWrap">
    <canvas id="colorWheel" width="220" height="220"></canvas>
    <svg id="pointerSvg" width="220" height="220"></svg>
  </div>
  <div class="color-preview"><div id="swatch"></div><div id="hexVal">#FFFFFF</div></div>
</div>
<script>
const ROWS = 6, COLS = 7;
const grid = document.getElementById('grid');
const statusEl = document.getElementById('status');
let cells = [];
for (let i = 0; i < ROWS * COLS; i++) {
  const div = document.createElement('div');
  div.className = 'led';
  div.onclick = () => toggleLed(i);
  grid.appendChild(div);
  cells.push(div);
}
function toggleLed(i) {
  fetch('/toggle?index=' + i).then(r => r.json())
    .then(d => { cells[d.index].classList.toggle('on', d.on); })
    .catch(() => { statusEl.textContent = 'connection error'; });
}
function clearAll() { fetch('/clear').then(() => cells.forEach(c => c.classList.remove('on'))); }
function fillAll() { fetch('/fill').then(() => cells.forEach(c => c.classList.add('on'))); }
function loadState() {
  fetch('/state').then(r => r.json())
    .then(s => { s.forEach((on, i) => cells[i].classList.toggle('on', on)); statusEl.textContent = 'connected'; })
    .catch(() => { statusEl.textContent = 'connection error'; });
}
loadState();
(function() {
  const SIZE = 220, CENTER = SIZE / 2, RADIUS = 100;
  const wheelCanvas = document.getElementById('colorWheel');
  const wheelCtx = wheelCanvas.getContext('2d');
  const pointerSvg = document.getElementById('pointerSvg');
  const svgNS = 'http://www.w3.org/2000/svg';
  const pointerLine = document.createElementNS(svgNS, 'line');
  pointerLine.setAttribute('stroke', '#fff');
  pointerLine.setAttribute('stroke-width', '16');
  pointerLine.setAttribute('stroke-linecap', 'round');
  const knobOuter = document.createElementNS(svgNS, 'circle');
  knobOuter.setAttribute('r', '11'); knobOuter.setAttribute('fill', '#fff');
  knobOuter.setAttribute('stroke', '#bbb'); knobOuter.setAttribute('stroke-width', '1');
  const knobInner = document.createElementNS(svgNS, 'circle');
  knobInner.setAttribute('r', '6');
  pointerSvg.appendChild(pointerLine); pointerSvg.appendChild(knobOuter); pointerSvg.appendChild(knobInner);
  const swatch = document.getElementById('swatch');
  const hexVal = document.getElementById('hexVal');
  let hue = 250, sat = 0.55;
  function hsvToRgb(h, s, v) {
    h = h / 360; let r, g, b;
    const i = Math.floor(h * 6), f = h * 6 - i, p = v * (1 - s), q = v * (1 - f * s), t = v * (1 - (1 - f) * s);
    switch (i % 6) {
      case 0: r = v; g = t; b = p; break; case 1: r = q; g = v; b = p; break;
      case 2: r = p; g = v; b = t; break; case 3: r = p; g = q; b = v; break;
      case 4: r = t; g = p; b = v; break; case 5: r = v; g = p; b = q; break;
    }
    return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
  }
  function toHex(n) { return n.toString(16).padStart(2, '0'); }
  function drawWheel() {
    const img = wheelCtx.createImageData(SIZE, SIZE);
    for (let y = 0; y < SIZE; y++) {
      for (let x = 0; x < SIZE; x++) {
        const dx = x - CENTER, dy = y - CENTER, dist = Math.sqrt(dx * dx + dy * dy), idx = (y * SIZE + x) * 4;
        if (dist > RADIUS) { img.data[idx + 3] = 0; continue; }
        let ang = Math.atan2(dy, dx) * 180 / Math.PI + 90; if (ang < 0) ang += 360;
        const c = hsvToRgb(ang, Math.min(1, dist / RADIUS), 1);
        img.data[idx] = c[0]; img.data[idx + 1] = c[1]; img.data[idx + 2] = c[2]; img.data[idx + 3] = 255;
      }
    }
    wheelCtx.putImageData(img, 0, 0);
  }
  function updatePointer() {
    const rad = (hue - 90) * Math.PI / 180, dist = sat * RADIUS;
    const px = CENTER + dist * Math.cos(rad), py = CENTER + dist * Math.sin(rad);
    pointerLine.setAttribute('x1', CENTER); pointerLine.setAttribute('y1', CENTER);
    pointerLine.setAttribute('x2', px); pointerLine.setAttribute('y2', py);
    knobOuter.setAttribute('cx', px); knobOuter.setAttribute('cy', py);
    knobInner.setAttribute('cx', px); knobInner.setAttribute('cy', py);
  }
  let sending = false, pending = false;
  function pushColor() {
    const c = hsvToRgb(hue, sat, 1);
    const hex = '#' + toHex(c[0]) + toHex(c[1]) + toHex(c[2]);
    swatch.style.background = hex; hexVal.textContent = hex;
    knobInner.setAttribute('fill', hex);
    document.documentElement.style.setProperty('--onglow', hex);
    updatePointer();
    if (sending) { pending = true; return; }
    sending = true;
    fetch('/setcolor?r=' + c[0] + '&g=' + c[1] + '&b=' + c[2]).catch(() => {})
      .finally(() => { sending = false; if (pending) { pending = false; pushColor(); } });
  }
  function canvasPoint(e) {
    const rect = wheelCanvas.getBoundingClientRect();
    const cx = e.touches ? e.touches[0].clientX : e.clientX, cy = e.touches ? e.touches[0].clientY : e.clientY;
    return { x: cx - rect.left, y: cy - rect.top };
  }
  function setFromPoint(p) {
    let dx = p.x - CENTER, dy = p.y - CENTER, dist = Math.sqrt(dx * dx + dy * dy);
    if (dist > RADIUS) { dx = dx * RADIUS / dist; dy = dy * RADIUS / dist; dist = RADIUS; }
    let ang = Math.atan2(dy, dx) * 180 / Math.PI + 90; if (ang < 0) ang += 360;
    hue = ang; sat = dist / RADIUS; pushColor();
  }
  let dragging = false;
  function start(e) { dragging = true; setFromPoint(canvasPoint(e)); e.preventDefault(); }
  function move(e) { if (dragging) { setFromPoint(canvasPoint(e)); e.preventDefault(); } }
  function end() { dragging = false; }
  ['mousedown', 'touchstart'].forEach(ev => wheelCanvas.addEventListener(ev, start, { passive: false }));
  ['mousemove', 'touchmove'].forEach(ev => window.addEventListener(ev, move, { passive: false }));
  ['mouseup', 'touchend'].forEach(ev => window.addEventListener(ev, end));
  drawWheel();
  pushColor();
})();
</script>
</body>
</html>
)rawliteral";

void botzieZaWebRoot() {
  botzieZaSrv->send_P(200, "text/html", botzieZaMatrixPage);
}

void botzieZaWebToggle() {
  if (!botzieZaSrv->hasArg("index")) { botzieZaSrv->send(400, "text/plain", "missing index"); return; }
  int idx = botzieZaSrv->arg("index").toInt();
  if (idx < 0 || idx >= BOTZIE_ZA_LEDS) { botzieZaSrv->send(400, "text/plain", "bad index"); return; }
  botzieZaGrid[idx] = !botzieZaGrid[idx];
  botzieZaMatrixUntil = 0;
  botzieZaMatrixShowGrid();
  String json = String("{\\"index\\":") + idx + ",\\"on\\":" + (botzieZaGrid[idx] ? "true" : "false") + "}";
  botzieZaSrv->send(200, "application/json", json);
}

void botzieZaWebState() {
  String json = "[";
  for (int i = 0; i < BOTZIE_ZA_LEDS; i++) {
    json += botzieZaGrid[i] ? "true" : "false";
    if (i < BOTZIE_ZA_LEDS - 1) json += ",";
  }
  json += "]";
  botzieZaSrv->send(200, "application/json", json);
}

void botzieZaWebSetAll(bool on) {
  for (int i = 0; i < BOTZIE_ZA_LEDS; i++) botzieZaGrid[i] = on;
  botzieZaMatrixUntil = 0;
  botzieZaMatrixShowGrid();
  botzieZaSrv->send(200, "text/plain", "ok");
}

void botzieZaWebClear() { botzieZaWebSetAll(false); }
void botzieZaWebFill() { botzieZaWebSetAll(true); }

void botzieZaWebSetColor() {
  if (!botzieZaSrv->hasArg("r") || !botzieZaSrv->hasArg("g") || !botzieZaSrv->hasArg("b")) {
    botzieZaSrv->send(400, "text/plain", "missing r/g/b");
    return;
  }
  botzieZaOnR = constrain(botzieZaSrv->arg("r").toInt(), 0, 255);
  botzieZaOnG = constrain(botzieZaSrv->arg("g").toInt(), 0, 255);
  botzieZaOnB = constrain(botzieZaSrv->arg("b").toInt(), 0, 255);
  botzieZaMatrixUntil = 0;
  botzieZaMatrixShowGrid();
  botzieZaSrv->send(200, "text/plain", "ok");
}

void botzieZaRegisterMatrixRoutes(WebServer &srv) {
  botzieZaSrv = &srv;
  srv.on("/", HTTP_GET, botzieZaWebRoot);
  srv.on("/matrix", HTTP_GET, botzieZaWebRoot);
  srv.on("/toggle", HTTP_GET, botzieZaWebToggle);
  srv.on("/state", HTTP_GET, botzieZaWebState);
  srv.on("/clear", HTTP_GET, botzieZaWebClear);
  srv.on("/fill", HTTP_GET, botzieZaWebFill);
  srv.on("/setcolor", HTTP_GET, botzieZaWebSetColor);
  IPAddress ip = (WiFi.status() == WL_CONNECTED) ? WiFi.localIP() : WiFi.softAPIP();
  Serial.print("Zappie LED matrix page: http://");
  Serial.println(ip);
}
#endif
`;

    // Adds the Zappie attachment code. Returns false on other kits (block does nothing).
    // allowRobotics: the AI & Robotics ESP32 board may also use the servo step engine.
    function botzieZaPrepare (Blockly, matrix, web, allowRobotics) {
        const robotics = allowRobotics && isEsp32Kit(Blockly) && !botzieIsZappieKit(Blockly);
        if (!botzieIsZappieKit(Blockly) && !robotics) {
            return false;
        }
        ensureBotzieBase(Blockly);
        let defs = Blockly.Arduino.definitions_.botzie_pins || '';
        if (defs.indexOf('#define BOTZIE_ZA_ENABLED') < 0) {
            defs = `#define BOTZIE_ZA_ENABLED 1\n${defs}`;
        }
        // Zappie LED matrix (WS2812, 6 x 7) is always on pin 4.
        if ((matrix || web) && defs.indexOf('#define BOTZIE_ZA_MATRIX_PIN') < 0) {
            defs = `#define BOTZIE_ZA_MATRIX_PIN 4\n${defs}`;
            Blockly.Arduino.includes_.botzie_za_neopixel = '#include <Adafruit_NeoPixel.h>';
        }
        if (web && defs.indexOf('#define BOTZIE_ZA_MATRIX_WEB') < 0) {
            defs = `#define BOTZIE_ZA_MATRIX_WEB 1\n${defs}`;
            Blockly.Arduino.includes_.botzie_za_web = '#include <WebServer.h>';
        }
        Blockly.Arduino.definitions_.botzie_pins = defs;
        Blockly.Arduino.definitions_.botzie_za = BOTZIE_ZA_CORE + BOTZIE_ZA_WEB;
        Blockly.Arduino.loops_['01_botzie_za'] = 'botzieZaTick();\n';
        return true;
    }

    function botzieZaValue (block, name, fallback) {
        return Blockly.Arduino.valueToCode(block, name, order) || fallback;
    }

    function botzieZaAddAction (block, type, pin, v1, v2, v3, v4) {
        const cmd = botzieZaValue(block, 'CMD', '""');
        Blockly.Arduino.setups_.botzie_za_maps = (Blockly.Arduino.setups_.botzie_za_maps || '') +
            `botzieZaRegister(String(${cmd}), ${type}, ${pin}, (int)(${v1}), (int)(${v2}), (int)(${v3}), (int)(${v4}));\n`;
    }

    Blockly.Arduino.botzie_za_servo_angle = function (block) {
        if (!botzieZaPrepare(Blockly)) {
            return '';
        }
        const pin = block.getFieldValue('PIN') || '12';
        botzieZaAddAction(block, 'BZA_ANGLE', pin, botzieZaValue(block, 'ANGLE', '90'), 0, 0, 0);
        return '';
    };

    Blockly.Arduino.botzie_za_servo_step = function (block) {
        if (!botzieZaPrepare(Blockly)) {
            return '';
        }
        const pin = block.getFieldValue('PIN') || '12';
        botzieZaAddAction(block, 'BZA_STEP', pin,
            botzieZaValue(block, 'CHANGE', '10'),
            botzieZaValue(block, 'MIN', '0'),
            botzieZaValue(block, 'MAX', '90'),
            botzieZaValue(block, 'START', '90'));
        return '';
    };

    Blockly.Arduino.botzie_za_servo_360 = function (block) {
        if (!botzieZaPrepare(Blockly)) {
            return '';
        }
        const pin = block.getFieldValue('PIN') || '12';
        const dir = block.getFieldValue('DIR') === 'DOWN' ? '-1' : '1';
        botzieZaAddAction(block, 'BZA_SPIN', pin, dir,
            botzieZaValue(block, 'SPEED', '20'),
            botzieZaValue(block, 'TIME', '150'),
            0);
        return '';
    };

    Blockly.Arduino.botzie_za_matrix_pattern = function (block) {
        if (!botzieZaPrepare(Blockly, true, false)) {
            return '';
        }
        const pat = String(block.getFieldValue('PATTERN') || '').replace(/[^0-8]/g, '').padEnd(42, '0').slice(0, 42);
        const cmd = botzieZaValue(block, 'CMD', '""');
        const secs = botzieZaValue(block, 'TIME', '3');
        Blockly.Arduino.setups_.botzie_za_maps = (Blockly.Arduino.setups_.botzie_za_maps || '') +
            `botzieZaRegisterPattern(String(${cmd}), "${pat}", (int)((${secs}) * 1000.0));\n`;
        return '';
    };

    Blockly.Arduino.botzie_za_matrix_web = function () {
        // Matrix is on pin 4.
        botzieZaPrepare(Blockly, false, true);
        return '';
    };

    // =========================
    // ROBOTICS SERVO (from RC Car) - AI & Robotics ESP32 only, not Zappie / Nano
    // =========================
    const BOTZIE_SERVO_CMD_CORE = `
// Robotics servo commands: app command -> servo pin + angle
#define BOTZIE_SCMD_MAX 16
String botzieScmdKey[BOTZIE_SCMD_MAX];
uint8_t botzieScmdPin[BOTZIE_SCMD_MAX];
int botzieScmdAngle[BOTZIE_SCMD_MAX];
uint8_t botzieScmdCount = 0;

void botzieRegisterServoCommand(const String &key, int pin, int angle) {
  String k = key;
  k.trim();
  k.toLowerCase();
  if (k.length() == 0) return;
  angle = constrain(angle, 0, 180);
  for (uint8_t i = 0; i < botzieScmdCount; i++) {
    if (botzieScmdKey[i] == k && botzieScmdPin[i] == (uint8_t)pin) {
      botzieScmdAngle[i] = angle;
      return;
    }
  }
  if (botzieScmdCount >= BOTZIE_SCMD_MAX) return;
  botzieScmdKey[botzieScmdCount] = k;
  botzieScmdPin[botzieScmdCount] = (uint8_t)pin;
  botzieScmdAngle[botzieScmdCount] = angle;
  botzieScmdCount++;
}

#if defined(BOTZIE_ZA_ENABLED)
bool botzieZaSetPinAngle(int pin, int angle);
#endif

void botzieSetServoPin(int pin, int angle) {
#if defined(BOTZIE_ZA_ENABLED)
  // Pin also used by a Servo Step block: move it with the step engine (smooth, one Servo per pin).
  if (botzieZaSetPinAngle(pin, angle)) return;
#endif
  int idx = botzieServoIndexForPin(pin);
  if (idx < 0) {
    Serial.print(F("Botzie servo: pin not allowed D"));
    Serial.println(pin);
    return;
  }
  botzieMoveServo((uint8_t)idx, constrain(angle, 0, 180));
}

bool botzieServoCmdIsCommand(const String &low) {
  for (uint8_t i = 0; i < botzieScmdCount; i++) {
    if (low == botzieScmdKey[i]) return true;
  }
  return false;
}

// Every Servo Action block with this command runs (e.g. one command moves 2 servos).
bool botzieServoCmdHandle(const String &low) {
  bool hit = false;
  for (uint8_t i = 0; i < botzieScmdCount; i++) {
    if (low == botzieScmdKey[i]) {
      botzieSetServoPin(botzieScmdPin[i], botzieScmdAngle[i]);
      hit = true;
    }
  }
  return hit;
}
`;

    function botzieServoPrepare (Blockly) {
        // ESP32 robotics only. Zappie has its own servo blocks; Nano is not supported.
        if (!isEsp32Kit(Blockly) || botzieIsZappieKit(Blockly)) {
            return false;
        }
        ensureBotzieBase(Blockly);
        const defs = Blockly.Arduino.definitions_.botzie_pins || '';
        if (defs.indexOf('#define BOTZIE_SERVO_CMD_ENABLED') < 0) {
            Blockly.Arduino.definitions_.botzie_pins = `#define BOTZIE_SERVO_CMD_ENABLED 1\n${defs}`;
        }
        Blockly.Arduino.definitions_.botzie_servo_cmd = BOTZIE_SERVO_CMD_CORE;
        return true;
    }

    function botzieServoPinField (block) {
        const pin = parseInt(block.getFieldValue('PIN'), 10);
        return [14, 5, 32, 33].indexOf(pin) >= 0 ? String(pin) : '14';
    }

    Blockly.Arduino.botzie_servo_command = function (block) {
        if (!botzieServoPrepare(Blockly)) {
            return '';
        }
        const pin = botzieServoPinField(block);
        const angle = Blockly.Arduino.valueToCode(block, 'ANGLE', order) || '90';
        const cmd = Blockly.Arduino.valueToCode(block, 'CMD', order) || '""';
        Blockly.Arduino.setups_.botzie_servo_maps = (Blockly.Arduino.setups_.botzie_servo_maps || '') +
            `botzieRegisterServoCommand(String(${cmd}), ${pin}, (int)(${angle}));\n`;
        return '';
    };

    // Robotics Servo Step: same engine as the Zappie step block (Change per command, Min..Max, smooth).
    Blockly.Arduino.botzie_servo_step = function (block) {
        if (!botzieServoPrepare(Blockly) || !botzieZaPrepare(Blockly, false, false, true)) {
            return '';
        }
        const pin = botzieServoPinField(block);
        const change = botzieZaValue(block, 'CHANGE', '10');
        const min = botzieZaValue(block, 'MIN', '0');
        const max = botzieZaValue(block, 'MAX', '90');
        const start = botzieZaValue(block, 'START', '90');
        const up = botzieZaValue(block, 'UP_CMD', '""');
        const down = botzieZaValue(block, 'DOWN_CMD', '""');
        // Up = +Change, Down = -Change (sign of Change is ignored).
        Blockly.Arduino.setups_.botzie_za_maps = (Blockly.Arduino.setups_.botzie_za_maps || '') +
            `botzieZaRegister(String(${up}), BZA_STEP, ${pin}, abs((int)(${change})), (int)(${min}), (int)(${max}), (int)(${start}));\n` +
            `botzieZaRegister(String(${down}), BZA_STEP, ${pin}, -abs((int)(${change})), (int)(${min}), (int)(${max}), (int)(${start}));\n`;
        return '';
    };

    Blockly.Arduino.botzie_set_servo = function (block) {
        if (!botzieServoPrepare(Blockly)) {
            return '';
        }
        const pin = botzieServoPinField(block);
        const angle = Blockly.Arduino.valueToCode(block, 'ANGLE', order) || '90';
        return `botzieSetServoPin(${pin}, (int)(${angle}));\n`;
    };

    // =====================================================
    // AI CAMERA (ESP32-CAM) - AI & Robotics board only.
    // The phone joins the camera's WiFi; the camera sends drive / line / pan-tilt
    // packets over UART (CAM TX -> D16, CAM RX <- D17). Same protocol and PD line
    // follower as the robotics car firmware that pairs with the camera firmware.
    // =====================================================
    const BOTZIE_CAMERA_CORE = `
// ===== AI Camera (ESP32-CAM) on Serial2: RX = D16, TX = D17 =====
#define BOTZIE_CAM_RX 16
#define BOTZIE_CAM_TX 17
#define BOTZIE_CAM_TIMEOUT_MS 400

bool botzieCamDriving = false;
unsigned long botzieCamLastValid = 0;
uint8_t botzieCamPwm = 200;
bool botzieCamLineActive = false;
unsigned long botzieCamLastLineMs = 0;

// Line follower. Kp / Kd come live from the app (PD,kp,kd), cruise from the slider (MS,speed).
float botzieCamKp = 1.7f;
float botzieCamKd = 1.0f;
int botzieCamCruiseMax = 90;
unsigned long botzieCamLastFramedMs = 0;
bool botzieCamFramedSeen = false;
const float BZC_HALF_WINDOW_PX = 50.0f;
const float BZC_DEADBAND_PX = 2.0f;
const int BZC_MOTOR_MIN_PWM = 60;
const float BZC_SLOW_MIN_FRAC = 0.55f;
const float BZC_REVERSE_FRAC = 0.6f;
const float BZC_D_FILTER = 0.6f;
const float BZC_TURN_MARK_PX = 6.0f;
const unsigned long BZC_COAST_MS = 200;
const unsigned long BZC_FLIP_MS = 1500;
const unsigned long BZC_LOST_STOP_MS = 4500;
const int BZC_SEARCH_PWM = 80;
const float BZC_W1 = 0.25f, BZC_W2 = 0.45f, BZC_W3 = 0.30f;
float botzieCamLastError = 0;
float botzieCamDFilt = 0;
unsigned long botzieCamLastFrameMs = 0;
int botzieCamTurnDir = 0;
int botzieCamLastL = 0;
int botzieCamLastR = 0;
bool botzieCamLost = false;
unsigned long botzieCamLostMs = 0;

// Camera orientation: the camera side is the front. Left = M2 (19/27), right = M1 (15/23),
// positive = the first (A) pin, the same wiring as the camera car firmware.
void botzieCamDrive(int left, int right) {
  left = constrain(left, -255, 255);
  right = constrain(right, -255, 255);
  botzieDriveSide(BOTZIE_MOTOR_BR1, BOTZIE_MOTOR_BR2, abs(left), left < 0);
  botzieDriveSide(BOTZIE_MOTOR_BL1, BOTZIE_MOTOR_BL2, abs(right), right < 0);
  botzieDriveSide(BOTZIE_MOTOR_FL1, BOTZIE_MOTOR_FL2, 0, true);
  botzieDriveSide(BOTZIE_MOTOR_FR1, BOTZIE_MOTOR_FR2, 0, true);
  botzieCamDriving = true;
}

void botzieCamStop() {
  botzieHandleMotionChar('n');
  botzieCamDriving = false;
}

void botzieCamResetLine() {
  botzieCamFramedSeen = false;
  botzieCamLastError = 0;
  botzieCamDFilt = 0;
  botzieCamLastFrameMs = 0;
  botzieCamTurnDir = 0;
  botzieCamLastL = 0;
  botzieCamLastR = 0;
  botzieCamLost = false;
}

bool botzieCamLineOwnsDrive() {
  if (!botzieCamLineActive) return false;
  if (millis() - botzieCamLastLineMs > BOTZIE_CAM_TIMEOUT_MS) {
    botzieCamLineActive = false;
    return false;
  }
  return true;
}

static int botzieCamSnap(float v) {
  float a = fabsf(v);
  if (a < BZC_MOTOR_MIN_PWM * 0.5f) return 0;
  if (a < BZC_MOTOR_MIN_PWM) a = BZC_MOTOR_MIN_PWM;
  if (a > 255.0f) a = 255.0f;
  return (int)(v < 0 ? -a : a);
}

void botzieCamLfDrive(int left, int right) {
  botzieCamLastL = left;
  botzieCamLastR = right;
  botzieCamDrive(left, right);
}

void botzieCamRecover(unsigned long now) {
  if (!botzieCamLost) {
    botzieCamLost = true;
    botzieCamLostMs = now;
    botzieCamDFilt = 0;
    botzieCamLastFrameMs = 0;
  }
  unsigned long lostFor = now - botzieCamLostMs;
  if (lostFor > BZC_LOST_STOP_MS) {
    botzieCamDrive(0, 0);
    return;
  }
  if (lostFor < BZC_COAST_MS) {
    botzieCamLfDrive(botzieCamLastL, botzieCamLastR);
    return;
  }
  int dir = botzieCamTurnDir ? botzieCamTurnDir : 1;
  if (lostFor > BZC_FLIP_MS) dir = -dir;
  botzieCamLfDrive(BZC_SEARCH_PWM * dir, -BZC_SEARCH_PWM * dir);
}

// e1/e2/e3 = far / middle / near scanline in px from the image centre (+ = line on the right), 999 = not seen.
void botzieCamFollow(int e1, int e2, int e3) {
  unsigned long now = millis();
  if (e1 == 999 && e2 == 999 && e3 == 999) {
    botzieCamRecover(now);
    return;
  }
  bool reacquired = botzieCamLost || botzieCamLastFrameMs == 0;
  botzieCamLost = false;
  float sum = 0, wsum = 0;
  if (e1 != 999) { sum += e1 * BZC_W1; wsum += BZC_W1; }
  if (e2 != 999) { sum += e2 * BZC_W2; wsum += BZC_W2; }
  if (e3 != 999) { sum += e3 * BZC_W3; wsum += BZC_W3; }
  float error = sum / wsum;
  float dtMs = reacquired ? 50.0f : (float)(now - botzieCamLastFrameMs);
  dtMs = constrain(dtMs, 10.0f, 150.0f);
  botzieCamLastFrameMs = now;
  if (reacquired) { botzieCamLastError = error; botzieCamDFilt = 0; }
  float rawD = (error - botzieCamLastError) * (50.0f / dtMs);
  botzieCamDFilt += BZC_D_FILTER * (rawD - botzieCamDFilt);
  botzieCamLastError = error;
  if (fabsf(error) > BZC_TURN_MARK_PX) botzieCamTurnDir = (error > 0) ? 1 : -1;
  float pErr = (fabsf(error) < BZC_DEADBAND_PX) ? 0.0f : error;
  float steer = constrain(botzieCamKp * pErr + botzieCamKd * botzieCamDFilt, -255.0f, 255.0f);
  float curve = (e1 != 999 && e3 != 999) ? fabsf((float)(e1 - e3)) : 0.0f;
  float sharp = fmaxf(fabsf(error) / BZC_HALF_WINDOW_PX, curve / (1.2f * BZC_HALF_WINDOW_PX));
  sharp = constrain(sharp, 0.0f, 1.0f);
  float cruise = botzieCamCruiseMax * (1.0f - (1.0f - BZC_SLOW_MIN_FRAC) * sharp);
  if (cruise < BZC_MOTOR_MIN_PWM + 5) cruise = BZC_MOTOR_MIN_PWM + 5;
  float a = fabsf(steer);
  float outer = cruise;
  float inner = cruise - 2.0f * a;
  float revLimit = -BZC_REVERSE_FRAC * cruise;
  if (inner < revLimit) inner = revLimit;
  int outerPwm = botzieCamSnap(outer);
  int innerPwm = botzieCamSnap(inner);
  if (steer >= 0) botzieCamLfDrive(outerPwm, innerPwm);
  else botzieCamLfDrive(innerPwm, outerPwm);
}

// $$$$ BL|WL,e1,e2,e3 ####   $$$$ PD,kp,kd[,id] ####   $$$$ MS,speed ####  (first '$' already eaten)
void botzieCamFrame(String data) {
  data.trim();
  if (!data.startsWith("$$$") || !data.endsWith("####")) return;
  String inner = data.substring(3, data.length() - 4);
  inner.trim();
  int c0 = inner.indexOf(',');
  if (c0 < 0) return;
  String mode = inner.substring(0, c0);
  String vals = inner.substring(c0 + 1);
  if (mode == "PD") {
    int c1 = vals.indexOf(',');
    if (c1 < 0) return;
    int c2 = vals.indexOf(',', c1 + 1);
    float kp = vals.substring(0, c1).toFloat();
    float kd = (c2 < 0 ? vals.substring(c1 + 1) : vals.substring(c1 + 1, c2)).toFloat();
    unsigned long id = c2 < 0 ? 0 : (unsigned long)vals.substring(c2 + 1).toInt();
    // Range test also rejects NaN / inf (every comparison with them is false).
    if (kp >= 0.1f && kp <= 8.0f && kd >= 0.0f && kd <= 8.0f) {
      botzieCamKp = kp;
      botzieCamKd = kd;
      Serial2.printf("ACK,PD,%lu,%.2f,%.2f\\n", id, botzieCamKp, botzieCamKd);
    }
    return;
  }
  if (mode == "MS") {
    vals.trim();
    int speed = vals.toInt();
    if (speed >= 70 && speed <= 160) botzieCamCruiseMax = speed;
    return;
  }
  if (mode != "BL" && mode != "WL") return;
  int c1 = vals.indexOf(',');
  int c2 = c1 < 0 ? -1 : vals.indexOf(',', c1 + 1);
  if (c1 < 0 || c2 < 0) return;
  int e1 = vals.substring(0, c1).toInt();
  int e2 = vals.substring(c1 + 1, c2).toInt();
  int e3 = vals.substring(c2 + 1).toInt();
  botzieCamLineActive = true;
  botzieCamLastLineMs = millis();
  botzieCamLastValid = millis();
  botzieCamLastFramedMs = millis();
  botzieCamFramedSeen = true;
  botzieCamFollow(e1, e2, e3);
}

void botzieCamMove(char cmd) {
  int p = (int)botzieCamPwm;
  if (cmd == 'F') botzieCamDrive(p, p);
  else if (cmd == 'B') botzieCamDrive(-p, -p);
  else if (cmd == 'L') botzieCamDrive(0, p);
  else if (cmd == 'R') botzieCamDrive(p, 0);
  else botzieCamStop();
  botzieCamLastValid = millis();
}

// D,left,right (colour tracking). Same left/right order as the camera car firmware.
void botzieCamDifferential(const String &packet) {
  int c1 = packet.indexOf(',');
  int c2 = packet.indexOf(',', c1 + 1);
  if (c1 != 0 || c2 < 0) return;
  int left = packet.substring(c1 + 1, c2).toInt();
  int right = packet.substring(c2 + 1).toInt();
  botzieCamDrive(right, left);
  botzieCamLastValid = millis();
}

void botzieCamServo(int pin, int angle) {
  if (!(pin == 5 || pin == 14 || pin == 32 || pin == 33)) return;
  int index = botzieServoIndexForPin(pin);
  if (index < 0) return;
  angle = constrain(angle, 0, 180);
  botzieEnsureServoAttached((uint8_t)index);
  botzieWriteServoAngle((uint8_t)index, angle);
  botzieServoReg[index].angle = angle;
}

// P,panPin,panAngle,tiltPin,tiltAngle[,id]
void botzieCamPanTilt(String packet) {
  if (packet.length() && packet.charAt(0) == ',') packet = packet.substring(1);
  int c1 = packet.indexOf(',');
  int c2 = c1 < 0 ? -1 : packet.indexOf(',', c1 + 1);
  int c3 = c2 < 0 ? -1 : packet.indexOf(',', c2 + 1);
  int c4 = c3 < 0 ? -1 : packet.indexOf(',', c3 + 1);
  if (c1 < 0 || c2 < 0 || c3 < 0) return;
  int panPin = packet.substring(0, c1).toInt();
  int panAngle = packet.substring(c1 + 1, c2).toInt();
  int tiltPin = packet.substring(c2 + 1, c3).toInt();
  int tiltAngle = c4 < 0 ? packet.substring(c3 + 1).toInt() : packet.substring(c3 + 1, c4).toInt();
  unsigned long id = c4 < 0 ? 0 : (unsigned long)packet.substring(c4 + 1).toInt();
  if (panPin == tiltPin) return;
  botzieCamServo(panPin, panAngle);
  botzieCamServo(tiltPin, tiltAngle);
  if (id != 0) {
    Serial2.printf("ACK,PT,%lu,%d,%d,%d,%d\\n", id, panPin, panAngle, tiltPin, tiltAngle);
  }
}

void botzieCamBracket(const char* command) {
  if (strcmp(command, "STOP") == 0 || strcmp(command, "999") == 0) {
    if (botzieCamLineActive) Serial.println("Line follower: OFF");
    botzieCamSayMove('S');
    botzieCamLineActive = false;
    botzieCamResetLine();
    botzieCamStop();
    botzieCamLastValid = millis();
  }
}

enum BotzieCamRx { BZC_IDLE, BZC_PWM, BZC_MOVE, BZC_TEXT, BZC_BRACKET };
BotzieCamRx botzieCamRxMode = BZC_IDLE;
char botzieCamRxType = 0;
char botzieCamRxText[128];
size_t botzieCamRxLen = 0;
uint8_t botzieCamRxPwm = 0;
unsigned long botzieCamRxLastByte = 0;

void botzieCamResetRx() { botzieCamRxMode = BZC_IDLE; botzieCamRxLen = 0; }

// ---- Simple Serial Monitor messages for Vision Lite (what the camera asks the car to do) ----
bool botzieCamSeen = false;
char botzieCamLastSaid = 0;
unsigned long botzieCamColourSaidMs = 0;
unsigned long botzieCamServoSaidMs = 0;

void botzieCamSayMove(char c) {
  if (c == botzieCamLastSaid) return;
  botzieCamLastSaid = c;
  Serial.print("Move: ");
  if (c == 'F') Serial.println("forward");
  else if (c == 'B') Serial.println("backward");
  else if (c == 'L') Serial.println("left");
  else if (c == 'R') Serial.println("right");
  else Serial.println("stop");
}

void botzieCamTextPacket() {
  botzieCamRxText[botzieCamRxLen] = '\\0';
  String packet(botzieCamRxText);
  if (botzieCamRxType == 'P') {
    botzieCamPanTilt(packet);
    if (millis() - botzieCamServoSaidMs > 500) {
      botzieCamServoSaidMs = millis();
      Serial.print("Camera servo: ");
      Serial.println(packet.substring(1));
    }
  } else if (botzieCamRxType == 'D' && !botzieCamLineOwnsDrive()) {
    botzieCamDifferential(packet);
    botzieCamLastSaid = 'D';
    if (millis() - botzieCamColourSaidMs > 1000) {
      botzieCamColourSaidMs = millis();
      Serial.print("Colour tracking: wheel speed L,R ");
      Serial.println(packet.substring(1));
    }
  } else if (botzieCamRxType == '$') {
    bool wasLine = botzieCamLineActive;
    int oldMax = botzieCamCruiseMax;
    float oldKp = botzieCamKp, oldKd = botzieCamKd;
    botzieCamFrame(packet);
    if (!wasLine && botzieCamLineActive) {
      botzieCamLastSaid = 0;
      Serial.println(packet.indexOf("WL") >= 0 ? "Line follower: ON (white line)" : "Line follower: ON (black line)");
    }
    if (oldMax != botzieCamCruiseMax) {
      Serial.print("Line speed: ");
      Serial.println(botzieCamCruiseMax);
    }
    if (oldKp != botzieCamKp || oldKd != botzieCamKd) {
      Serial.print("Line tuning: Kp ");
      Serial.print(botzieCamKp);
      Serial.print("  Kd ");
      Serial.println(botzieCamKd);
    }
  }
  else if (botzieCamRxType == 'E') {
    // E is a compatibility copy of BL/WL: use it only when no framed packet came.
    if (botzieCamFramedSeen && millis() - botzieCamLastFramedMs < 50) return;
    if (!packet.startsWith(",")) return;
    botzieCamFrame(String("$$$ BL") + packet + " ####");
  }
}

void botzieCamFeed(char c) {
  botzieCamRxLastByte = millis();
  if (!botzieCamSeen) {
    botzieCamSeen = true;
    Serial.println("Camera connected (data on D16)");
  }
  if (botzieCamRxMode == BZC_PWM) { botzieCamRxPwm = (uint8_t)c; botzieCamRxMode = BZC_MOVE; return; }
  if (botzieCamRxMode == BZC_MOVE) {
    botzieCamResetRx();
    if (c == 'S') {
      if (botzieCamLineActive) Serial.println("Line follower: OFF");
      botzieCamLineActive = false;
      botzieCamResetLine();
      botzieCamMove('S');
      botzieCamSayMove('S');
    } else if (!botzieCamLineOwnsDrive() && (c == 'F' || c == 'B' || c == 'L' || c == 'R')) {
      botzieCamPwm = botzieCamRxPwm;
      botzieCamMove(c);
      botzieCamSayMove(c);
    }
    return;
  }
  if (botzieCamRxMode == BZC_BRACKET) {
    if (c == '>') {
      botzieCamRxText[botzieCamRxLen] = '\\0';
      botzieCamBracket(botzieCamRxText);
      botzieCamResetRx();
    } else if (c == '<') botzieCamRxLen = 0;
    else if (c != '\\r' && c != '\\n') {
      if (botzieCamRxLen < sizeof(botzieCamRxText) - 1) botzieCamRxText[botzieCamRxLen++] = c;
      else botzieCamResetRx();
    }
    return;
  }
  if (botzieCamRxMode == BZC_TEXT) {
    if (c == '\\n') { botzieCamTextPacket(); botzieCamResetRx(); }
    else if (c != '\\r') {
      if (botzieCamRxLen < sizeof(botzieCamRxText) - 1) botzieCamRxText[botzieCamRxLen++] = c;
      else botzieCamResetRx();
    }
    return;
  }
  if (c == 'V') botzieCamRxMode = BZC_PWM;
  else if (c == '<') { botzieCamRxMode = BZC_BRACKET; botzieCamRxLen = 0; }
  else if (c == 'P' || c == 'D' || c == '$' || c == 'E') {
    botzieCamRxType = c;
    botzieCamRxLen = 0;
    botzieCamRxMode = BZC_TEXT;
  }
}

void botzieCameraBegin() {
  Serial2.begin(115200, SERIAL_8N1, BOTZIE_CAM_RX, BOTZIE_CAM_TX);
  botzieCamLastValid = millis();
  Serial.println("Vision Lite ready (car side)");
  Serial.println("Camera link: CAM TX -> D16, CAM RX <- D17, GND - GND");
  Serial.println("Phone: join WiFi Vision Lite (made by the camera), then App > Vision Lite");
  Serial.println("Waiting for the camera...");
}

// Watchdog: only stops what the camera / phone started, so Bluetooth / blocks keep the motors otherwise.
void botzieCamWatchdog() {
  if (botzieCamDriving && millis() - botzieCamLastValid > BOTZIE_CAM_TIMEOUT_MS) {
    botzieCamLineActive = false;
    botzieCamResetLine();
    botzieCamStop();
  }
}

void botzieCameraTick() {
  if (botzieCamRxMode != BZC_IDLE && millis() - botzieCamRxLastByte > 60) botzieCamResetRx();
  int budget = 128;
  while (budget-- > 0 && Serial2.available()) botzieCamFeed((char)Serial2.read());
  botzieCamWatchdog();
}
`;

    // =====================================================
    // ROBOTICS VISION (phone camera) - AI & Robotics board only.
    // The phone joins the board's own WiFi; the app sees with the phone camera and
    // sends /control, /speed, /diff, /mobile-line and /pantilt over HTTP.
    // Same routes and PD as the phone-camera car firmware.
    // =====================================================
    const BOTZIE_VISION_CORE = `
// ===== Robotics Vision (phone camera) over the board's own WiFi =====
WebServer botzieVisServer(80);
// Answers every DNS name with the board, so the phone's "is there internet?" check
// reaches the board and Android keeps the WiFi instead of moving the app to mobile data.
DNSServer botzieVisDns;
int botzieVisMaxSpeed = 90;      // line-follow cruise, set from the speed slider
const int BOTZIE_VIS_MIN_SPEED = 20;
const int BOTZIE_VIS_DEADBAND = 8;
float botzieVisKp = 1.7f;
float botzieVisKd = 1.0f;
float botzieVisLastError = 0;

void botzieVisResetLine() {
  botzieCamLineActive = false;
  botzieVisLastError = 0;
}

// e1/e2/e3 = far / middle / near row, px from the image centre (+ = line on the right), 999 = not seen.
void botzieVisFollow(int e1, int e2, int e3) {
  int seen = (e1 != 999) + (e2 != 999) + (e3 != 999);
  if (seen < 2) {
    botzieCamDrive(0, 0);
    return;
  }
  int cruise = constrain(botzieVisMaxSpeed, 55, 180);
  float error = 0, wsum = 0;
  if (e1 != 999) { error += e1 * 0.25f; wsum += 0.25f; }
  if (e2 != 999) { error += e2 * 0.45f; wsum += 0.45f; }
  if (e3 != 999) { error += e3 * 0.30f; wsum += 0.30f; }
  if (wsum > 0) error /= wsum;
  if (fabsf(error) < BOTZIE_VIS_DEADBAND) error = 0;
  float diff = error - botzieVisLastError;
  botzieVisLastError = error;
  float scale = constrain((float)cruise / 120.0f, 0.55f, 1.15f);
  int steer = (int)(((error * botzieVisKp) + (diff * botzieVisKd)) * scale);
  int room = cruise - 48;
  if (room < 12) room = 12;
  steer = constrain(steer, -room, room);
  // M1 (15/23) = cruise - steer, M2 (19/27) = cruise + steer.
  botzieCamDrive(cruise + steer, cruise - steer);
}

// ---- Simple Serial Monitor messages (easy for students to read) ----
unsigned long botzieVisLastAppMs = 0;
bool botzieVisAppOn = false;
char botzieVisLastMove = 0;
int botzieVisLastSpeedShown = -1;
int botzieVisLastLineShown = -1;       // 0 = off, 1 = black line, 2 = white line
unsigned long botzieVisColourShownMs = 0;
unsigned long botzieVisServoShownMs = 0;

// Every app request: the app is talking to the car.
void botzieVisSeen() {
  botzieVisLastAppMs = millis();
  if (!botzieVisAppOn) {
    botzieVisAppOn = true;
    Serial.println("App connected");
  }
}

// QR U-turn: one full 180 degree spin, then stop. Repeats of the same QR while it is
// still in view are ignored; show the QR again after it leaves the view for a new U-turn.
#ifndef BOTZIE_VIS_UTURN_MS
#define BOTZIE_VIS_UTURN_MS 1200          // spin time for about 180 degrees (tune per car)
#endif
#define BOTZIE_VIS_UTURN_REPEAT_GAP_MS 1000
unsigned long botzieVisUturnUntil = 0;
unsigned long botzieVisLastUturnCmdMs = 0;

void botzieVisSayMove(char c);

void botzieVisStartUturn() {
  unsigned long now = millis();
  bool repeat = botzieVisLastUturnCmdMs != 0 && now - botzieVisLastUturnCmdMs < BOTZIE_VIS_UTURN_REPEAT_GAP_MS;
  botzieVisLastUturnCmdMs = now;
  if (repeat || botzieVisUturnUntil != 0) return;
  int p = botzieCamPwm > 0 ? botzieCamPwm : 150;
  botzieCamDrive(p, -p);                    // spin in place
  botzieCamLastValid = now;
  botzieVisUturnUntil = now + BOTZIE_VIS_UTURN_MS;
  botzieVisSayMove('U');
}

// Keeps the spin alive past the 400 ms safety stop, then stops it.
void botzieVisUturnTick() {
  if (botzieVisUturnUntil == 0) return;
  if ((long)(millis() - botzieVisUturnUntil) >= 0) {
    botzieVisUturnUntil = 0;
    botzieCamStop();
    Serial.println("U-turn done");
    botzieVisLastMove = 'S';
    return;
  }
  botzieCamLastValid = millis();
}

void botzieVisSayMove(char c) {
  if (c == botzieVisLastMove) return;
  botzieVisLastMove = c;
  Serial.print("Move: ");
  if (c == 'F') Serial.println("forward");
  else if (c == 'B') Serial.println("backward");
  else if (c == 'L') Serial.println("left");
  else if (c == 'R') Serial.println("right");
  else if (c == 'U') Serial.println("U-turn");
  else Serial.println("stop");
}

void botzieVisSaySpeed(int pct) {
  if (pct == botzieVisLastSpeedShown) return;
  botzieVisLastSpeedShown = pct;
  Serial.print("Speed: ");
  Serial.print(pct);
  Serial.println("%");
}

void botzieVisSayLine(int state) {
  if (state == botzieVisLastLineShown) return;
  botzieVisLastLineShown = state;
  botzieVisLastMove = 0;
  if (state == 1) Serial.println("Line follower: ON (black line)");
  else if (state == 2) Serial.println("Line follower: ON (white line)");
  else Serial.println("Line follower: OFF");
}

void botzieVisSayColour(int l, int r) {
  botzieVisLastMove = 'D';
  if (millis() - botzieVisColourShownMs < 1000) return;
  botzieVisColourShownMs = millis();
  Serial.print("Colour tracking: wheel speed L ");
  Serial.print(l);
  Serial.print("  R ");
  Serial.println(r);
}

void botzieVisSayServo(int pan, int tilt) {
  if (millis() - botzieVisServoShownMs < 500) return;
  botzieVisServoShownMs = millis();
  Serial.print("Camera servo: pan ");
  Serial.print(pan);
  Serial.print("  tilt ");
  Serial.println(tilt);
}

void botzieVisCors() {
  botzieVisSeen();
  botzieVisServer.sendHeader("Access-Control-Allow-Origin", "*");
  botzieVisServer.sendHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  botzieVisServer.sendHeader("Access-Control-Allow-Headers", "*");
}

void botzieVisNoContent() {
  botzieVisServer.send(204, "text/plain", "");
}

void botzieVisOptions() {
  botzieVisCors();
  botzieVisNoContent();
}

int botzieVisSpeedPct() {
  String raw = botzieVisServer.hasArg("speed") ? botzieVisServer.arg("speed") : botzieVisServer.arg("v");
  return constrain(raw.toInt(), 0, 100);
}

// Slider %: manual PWM = pct of 255, line cruise = 20..90.
void botzieVisApplySpeed(int pct) {
  botzieCamPwm = (pct <= 0) ? 0 : (pct >= 100 ? 255 : (uint8_t)((pct * 255) / 100));
  botzieVisMaxSpeed = constrain(20 + (pct * 70) / 100, BOTZIE_VIS_MIN_SPEED, 90);
  botzieVisSaySpeed(pct);
}

bool botzieVisHasSpeed() {
  return botzieVisServer.hasArg("speed") || botzieVisServer.hasArg("v");
}

// Phone "internet check" pages: answer like the real internet does.
void botzieVisAndroidCheck() {
  botzieVisServer.send(204, "text/plain", "");
}

void botzieVisAppleCheck() {
  botzieVisServer.send(200, "text/html", "<HTML><HEAD><TITLE>Success</TITLE></HEAD><BODY>Success</BODY></HTML>");
}

void botzieVisWindowsCheck() {
  botzieVisServer.send(200, "text/plain", "Microsoft Connect Test");
}

void botzieVisNotFound() {
  Serial.print("Unknown app command: ");
  Serial.println(botzieVisServer.uri());
  botzieVisServer.sendHeader("Access-Control-Allow-Origin", "*");
  botzieVisServer.send(404, "text/plain", "not found");
}

void botzieVisRoot() {
  Serial.println("Browser test OK (192.168.4.1 opened)");
  botzieVisServer.send(200, "text/plain", "BOTzie CAR OK");
}

void botzieVisPing() {
  botzieVisCors();
  botzieVisServer.sendHeader("Access-Control-Expose-Headers", "X-BOTzie-CAR, X-BOTzie-CAPS");
  botzieVisServer.sendHeader("X-BOTzie-CAR", "1");
  botzieVisServer.sendHeader("X-BOTzie-CAPS", "control,speed,mobile_line,pantilt,diff");
  botzieVisServer.sendHeader("Cache-Control", "no-store");
  botzieVisServer.send(200, "text/plain", "CAR");
}

void botzieVisControl() {
  if (botzieVisHasSpeed()) {
    int pct = botzieVisSpeedPct();
    botzieCamPwm = (pct <= 0) ? 0 : (pct >= 100 ? 255 : (uint8_t)((pct * 255) / 100));
  }
  String move = botzieVisServer.arg("move");
  move.trim();
  move.toUpperCase();
  if (move.length() > 0) {
    char c = move.charAt(0);
    if (c == 'S' && botzieVisUturnUntil != 0) {
      // The QR leaves the view while the car spins and the app sends stop:
      // let the timed U-turn finish (it stops by itself after BOTZIE_VIS_UTURN_MS).
    } else if (c == 'S') {
      botzieVisResetLine();
      botzieCamMove('S');
      botzieVisSayMove('S');
    } else if (c == 'U' && !botzieCamLineOwnsDrive()) {
      botzieVisStartUturn();
    } else if ((c == 'F' || c == 'B' || c == 'L' || c == 'R') && !botzieCamLineOwnsDrive()) {
      if (botzieVisUturnUntil == 0) {          // finish a U-turn before the next move
        botzieCamMove(c);
        botzieVisSayMove(c);
      }
    } else if (!(c == 'F' || c == 'B' || c == 'L' || c == 'R' || c == 'U')) {
      Serial.print("Unknown move from app: ");
      Serial.println(move);
    }
  }
  botzieVisCors();
  botzieVisNoContent();
}

void botzieVisDiff() {
  botzieVisCors();
  if (!botzieCamLineOwnsDrive()) {
    int left = botzieVisServer.hasArg("l") ? constrain(botzieVisServer.arg("l").toInt(), 0, 255) : 0;
    int right = botzieVisServer.hasArg("r") ? constrain(botzieVisServer.arg("r").toInt(), 0, 255) : 0;
    if (left == 0 && right == 0) {
      botzieCamMove('S');
      botzieVisSayMove('S');
    } else {
      botzieCamDifferential("," + String(left) + "," + String(right));
      botzieVisSayColour(left, right);
    }
  }
  botzieVisNoContent();
}

void botzieVisSpeed() {
  if (botzieVisHasSpeed()) botzieVisApplySpeed(botzieVisSpeedPct());
  botzieVisCors();
  botzieVisNoContent();
}

bool botzieVisLineError(const char* key, int &value) {
  if (!botzieVisServer.hasArg(key)) return false;
  String raw = botzieVisServer.arg(key);
  raw.trim();
  if (!raw.length()) return false;
  int start = (raw.charAt(0) == '+' || raw.charAt(0) == '-') ? 1 : 0;
  if (start == 1 && raw.length() == 1) return false;
  for (int i = start; i < (int)raw.length(); i++) {
    if (raw.charAt(i) < '0' || raw.charAt(i) > '9') return false;
  }
  value = raw.toInt();
  return value == 999 || (value >= -80 && value <= 80);
}

// /mobile-line?run=1&mode=black|white&e1=..&e2=..&e3=..   run=0 stops.
void botzieVisMobileLine() {
  botzieVisCors();
  botzieVisServer.sendHeader("Cache-Control", "no-store");
  bool hasRun = botzieVisServer.hasArg("run");
  if (botzieVisHasSpeed()) {
    botzieVisApplySpeed(botzieVisSpeedPct());
    if (!hasRun) { botzieVisNoContent(); return; }
  }
  if (!hasRun) {
    botzieVisServer.send(200, "application/json", "{\\"ok\\":true,\\"protocol\\":\\"aicore-3\\"}");
    return;
  }
  String run = botzieVisServer.arg("run");
  if (run != "0" && run != "1") {
    botzieVisServer.send(400, "text/plain", "run must be 0 or 1");
    return;
  }
  if (run == "0") {
    botzieVisResetLine();
    botzieCamStop();
    botzieCamLastValid = millis();
    botzieVisSayLine(0);
    botzieVisNoContent();
    return;
  }
  String mode = botzieVisServer.arg("mode");
  int e1 = 999, e2 = 999, e3 = 999;
  if ((mode != "black" && mode != "white") ||
      !botzieVisLineError("e1", e1) || !botzieVisLineError("e2", e2) || !botzieVisLineError("e3", e3)) {
    botzieVisServer.send(400, "text/plain", "Invalid line mode or errors");
    return;
  }
  botzieCamLineActive = true;
  botzieCamLastLineMs = millis();
  botzieCamLastValid = millis();
  botzieVisSayLine(mode == "white" ? 2 : 1);
  botzieVisFollow(e1, e2, e3);
  botzieVisNoContent();
}

int botzieVisArgPin(const char* key) {
  if (!botzieVisServer.hasArg(key)) return -1;
  String raw = botzieVisServer.arg(key);
  raw.trim();
  raw.toUpperCase();
  if (raw.startsWith("D")) raw = raw.substring(1);
  return raw.toInt();
}

void botzieVisPanTilt() {
  botzieVisCors();
  if (!botzieCamLineActive) {
    int panPin = botzieVisArgPin("panPin");
    int tiltPin = botzieVisArgPin("tiltPin");
    int pan = botzieVisServer.hasArg("pan") ? botzieVisServer.arg("pan").toInt() : 90;
    int tilt = botzieVisServer.hasArg("tilt") ? botzieVisServer.arg("tilt").toInt() : 90;
    if (panPin > 0 && tiltPin > 0) {
      botzieCamServo(panPin, pan);
      if (tiltPin != panPin) botzieCamServo(tiltPin, tilt);
      botzieVisSayServo(pan, tilt);
    }
  }
  botzieVisNoContent();
}

// /line, /white-line, /color belong to the ESP32-CAM (Vision Lite). The app sends
// run=0 to them to stop any camera mode: stop the car and answer "not running".
void botzieVisCamOnly() {
  botzieVisCors();
  if (botzieVisServer.arg("run") == "0" && botzieCamLineActive) {
    botzieVisResetLine();
    botzieCamStop();
    botzieCamLastValid = millis();
    botzieVisSayLine(0);
  }
  botzieVisServer.send(200, "application/json", "{\\"ok\\":1,\\"run\\":0}");
}

int botzieVisStations = -1;

// WiFi diagnosis on Serial Monitor: did the phone get an IP from the board?
// (A phone that joins but gets no IP leaves again after a few seconds.)
#if !defined(ESP_ARDUINO_VERSION_MAJOR)
void botzieVisWifiEvent(WiFiEvent_t event, system_event_info_t info) {
  if (event == SYSTEM_EVENT_AP_STAIPASSIGNED) {
    Serial.print("Phone got IP: ");
    Serial.println(IPAddress(info.ap_staipassigned.ip.addr));
  }
}
#endif

void botzieVisionBegin(const char* ssid, const char* password) {
  // Blank boxes in the block: use the app default WiFi.
  if (!ssid || !ssid[0]) ssid = "Robotics Vision";
  if (!password || !password[0]) password = "12345678";
  if (strlen(password) < 8) Serial.println("Password is shorter than 8 characters: WiFi is OPEN (no password)");
  // Same AP start as the Botzie WiFi block (AI & Robotics): no power save, so the
  // AP answers every app request without delay.
  WiFi.persistent(false);
  WiFi.mode(WIFI_AP);
  WiFi.setSleep(false);
  delay(100);
  // No softAPConfig() needed: the default soft-AP address is already 192.168.4.1.
  // A WiFi password needs 8+ characters; a shorter one makes an open network.
#if !defined(ESP_ARDUINO_VERSION_MAJOR)
  WiFi.onEvent(botzieVisWifiEvent);
#endif
  bool ok;
  if (password && strlen(password) >= 8) ok = WiFi.softAP(ssid, password, 1, 0, 4);
  else ok = WiFi.softAP(ssid, NULL, 1, 0, 4);
  // Lower WiFi power: full power on a weak supply breaks the phone's WPA2 handshake
  // (phone joins and leaves, or says "incorrect password"). Plenty of range for a car.
  WiFi.setTxPower(WIFI_POWER_11dBm);
  delay(300);
  if (!ok) Serial.println("Botzie Robotics Vision: WiFi start FAILED");
  botzieVisServer.on("/", HTTP_GET, botzieVisRoot);
  botzieVisServer.on("/ping", HTTP_GET, botzieVisPing);
  botzieVisServer.on("/ping", HTTP_OPTIONS, botzieVisOptions);
  botzieVisServer.on("/control", HTTP_GET, botzieVisControl);
  botzieVisServer.on("/control", HTTP_OPTIONS, botzieVisOptions);
  botzieVisServer.on("/speed", HTTP_GET, botzieVisSpeed);
  botzieVisServer.on("/speed", HTTP_OPTIONS, botzieVisOptions);
  botzieVisServer.on("/diff", HTTP_GET, botzieVisDiff);
  botzieVisServer.on("/diff", HTTP_OPTIONS, botzieVisOptions);
  botzieVisServer.on("/mobile-line", HTTP_GET, botzieVisMobileLine);
  botzieVisServer.on("/mobile-line", HTTP_OPTIONS, botzieVisOptions);
  botzieVisServer.on("/pantilt", HTTP_GET, botzieVisPanTilt);
  botzieVisServer.on("/pantilt", HTTP_OPTIONS, botzieVisOptions);
  botzieVisServer.on("/line", HTTP_GET, botzieVisCamOnly);
  botzieVisServer.on("/line", HTTP_OPTIONS, botzieVisOptions);
  botzieVisServer.on("/white-line", HTTP_GET, botzieVisCamOnly);
  botzieVisServer.on("/white-line", HTTP_OPTIONS, botzieVisOptions);
  botzieVisServer.on("/color", HTTP_GET, botzieVisCamOnly);
  botzieVisServer.on("/color", HTTP_OPTIONS, botzieVisOptions);
  botzieVisServer.on("/generate_204", HTTP_GET, botzieVisAndroidCheck);
  botzieVisServer.on("/gen_204", HTTP_GET, botzieVisAndroidCheck);
  botzieVisServer.on("/hotspot-detect.html", HTTP_GET, botzieVisAppleCheck);
  botzieVisServer.on("/library/test/success.html", HTTP_GET, botzieVisAppleCheck);
  botzieVisServer.on("/connecttest.txt", HTTP_GET, botzieVisWindowsCheck);
  botzieVisServer.on("/ncsi.txt", HTTP_GET, botzieVisWindowsCheck);
  botzieVisServer.onNotFound(botzieVisNotFound);
  botzieVisServer.begin();
  botzieVisDns.setErrorReplyCode(DNSReplyCode::NoError);
  botzieVisDns.start(53, "*", WiFi.softAPIP());
  botzieCamLastValid = millis();
  Serial.println("Robotics Vision ready");
  Serial.print("WiFi name: ");
  Serial.print(ssid);
  Serial.print("   Password: ");
  Serial.println((password && strlen(password) >= 8) ? password : "(none)");
  Serial.println("Phone: join this WiFi, then App > Robotics Vision > Connect");
}

void botzieVisionTick() {
  botzieVisDns.processNextRequest();
  botzieVisServer.handleClient();
  botzieVisUturnTick();
  botzieCamWatchdog();
  // Show on Serial Monitor when a phone joins or leaves the WiFi.
  int n = WiFi.softAPgetStationNum();
  if (n != botzieVisStations) {
    if (botzieVisStations < 0 && n == 0) Serial.println("Waiting for phone to join WiFi...");
    else if (n > botzieVisStations) Serial.println("Phone joined WiFi");
    else Serial.println("Phone left WiFi");
    botzieVisStations = n;
  }
  // The app checks the car every few seconds; silence means it closed or lost WiFi.
  if (botzieVisAppOn && millis() - botzieVisLastAppMs > 20000) {
    botzieVisAppOn = false;
    Serial.println("App disconnected");
  }
}
`;

    Blockly.Arduino.botzie_connect_camera = function () {
        // AI & Robotics (ESP32) board only.
        if (!botzieIsIntermediateKit(Blockly) || botzieIsZappieKit(Blockly)) {
            return '';
        }
        ensureBotzieSetup(Blockly);
        const defs = Blockly.Arduino.definitions_.botzie_pins || '';
        if (defs.indexOf('#define BOTZIE_CAM_ENABLED') < 0) {
            Blockly.Arduino.definitions_.botzie_pins = `#define BOTZIE_CAM_ENABLED 1\n${defs}`;
        }
        Blockly.Arduino.includes_.botzie_cam_math = '#include <math.h>';
        Blockly.Arduino.definitions_.botzie_camera = BOTZIE_CAMERA_CORE;
        Blockly.Arduino.setups_.botzie_zz_camera = 'botzieCameraBegin();\n';
        Blockly.Arduino.loops_['00_botzie_camera'] = 'botzieCameraTick();\n';
        return '';
    };

    Blockly.Arduino.botzie_connect_vision = function (block) {
        // AI & Robotics (ESP32) board only.
        if (!botzieIsIntermediateKit(Blockly) || botzieIsZappieKit(Blockly)) {
            return '';
        }
        ensureBotzieSetup(Blockly);
        // Typed by the user; a blank box falls back to Robotics Vision / 12345678 at run time.
        const ssid = Blockly.Arduino.valueToCode(block, 'SSID', order) || '""';
        const password = Blockly.Arduino.valueToCode(block, 'PASSWORD', order) || '""';
        const defs = Blockly.Arduino.definitions_.botzie_pins || '';
        if (defs.indexOf('#define BOTZIE_VISION_ENABLED') < 0) {
            Blockly.Arduino.definitions_.botzie_pins = `#define BOTZIE_VISION_ENABLED 1\n${defs}`;
        }
        Blockly.Arduino.includes_.botzie_cam_math = '#include <math.h>';
        Blockly.Arduino.includes_.botzie_vision_wifi = '#include <WiFi.h>\n#include <WebServer.h>\n#include <DNSServer.h>';
        // Drive / PD / servo helpers are shared with the AI Camera block.
        Blockly.Arduino.definitions_.botzie_camera = BOTZIE_CAMERA_CORE;
        Blockly.Arduino.definitions_.botzie_vision = BOTZIE_VISION_CORE;
        Blockly.Arduino.setups_.botzie_zz_vision = `botzieVisionBegin(String(${ssid}).c_str(), String(${password}).c_str());\n`;
        Blockly.Arduino.loops_['00_botzie_vision'] = 'botzieVisionTick();\n';
        return '';
    };

    // =====================================================
    // VISION LITE CAMERA FIRMWARE - upload to the ESP32-CAM itself.
    // Use this block alone (no setup Botzie): it makes the camera WiFi "Vision Lite",
    // the video stream and the line / colour vision, and talks to the car over UART.
    // =====================================================
    Blockly.Arduino.botzie_camera_firmware = function (block) {
        // WiFi name / password typed in the block; blank = Vision Lite / 12345678.
        const ssid = Blockly.Arduino.valueToCode(block, 'SSID', order) || '""';
        const password = Blockly.Arduino.valueToCode(block, 'PASSWORD', order) || '""';
        // Only the camera firmware: drop anything other Botzie blocks added.
        ['includes_', 'definitions_', 'setups_', 'loops_'].forEach((part) => {
            const table = Blockly.Arduino[part] || {};
            Object.keys(table).forEach((key) => {
                if (key.indexOf('botzie') >= 0) delete table[key];
            });
        });
        const fw = BOTZIE_VISION_LITE_FIRMWARE
            .replace(/^\s*void setup\(\)\s*\{/m, 'void botzieCamFwSetup() {')
            .replace(/^\s*void loop\(\)\s*\{/m, 'void botzieCamFwLoop() {')
            // Lower WiFi power: on a weak 5 V supply full power breaks the phone's
            // WPA2 handshake ("incorrect password") on the ESP32-CAM.
            // A password needs 8+ characters; a shorter one makes an open network.
            .replace('WiFi.softAP(AP_SSID, AP_PASSWORD, AP_CHANNEL, 0, AP_MAX_CLIENTS);',
                'WiFi.softAP(AP_SSID, (strlen(AP_PASSWORD) >= 8) ? AP_PASSWORD : NULL, AP_CHANNEL, 0, AP_MAX_CLIENTS);\n   WiFi.setTxPower(WIFI_POWER_11dBm);')
            // WiFi name / password from the block (blank keeps the default).
            .replace('static const char* AP_PASSWORD = "12345678";',
                'static const char* AP_PASSWORD = "12345678";\n' +
                'String botzieCamFwSsid;\nString botzieCamFwPass;\n' +
                'void botzieCamFwSetWifi(const String &s, const String &p) {\n' +
                '  if (s.length()) { botzieCamFwSsid = s; AP_SSID = botzieCamFwSsid.c_str(); }\n' +
                '  if (p.length()) { botzieCamFwPass = p; AP_PASSWORD = botzieCamFwPass.c_str(); }\n' +
                '}')
            // Same WiFi start as the Robotics Vision block, which phones join on this core:
            // no softAPConfig() (the default soft-AP address is already 192.168.4.1).
            .replace('WiFi.softAPConfig(AP_IP, AP_GW, AP_SN);',
                '// softAPConfig() not used: default soft-AP IP is already 192.168.4.1');
        Blockly.Arduino.definitions_.zz_botzie_cam_fw = fw;
        Blockly.Arduino.setups_.zz_botzie_cam_fw =
            `botzieCamFwSetWifi(String(${ssid}), String(${password}));\nbotzieCamFwSetup();\n`;
        Blockly.Arduino.loops_.zz_botzie_cam_fw = 'botzieCamFwLoop();\n';
        return '';
    };

    return Blockly;
}

module.exports = addGenerator;

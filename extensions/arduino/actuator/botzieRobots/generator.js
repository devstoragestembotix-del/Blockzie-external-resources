/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */

/*
 * Botzie app (HC-05) control for the STEMbot family.
 *
 * The robot code itself (servos, gaits, sounds) is NOT copied here: the Blockzie GUI
 * already registers the upload-mode generators arduino_<robot>_* on Blockly.Arduino
 * (blockzie-gui/src/lib/arduino-generators). We call one of them to put the robot core
 * into the sketch, so the app moves the robot with exactly the same gaits as the blocks.
 *
 * App protocol (same as the Botzie extension, Nano + HC-05):
 *   one command per line (\n / \r) or per 15 ms pause
 *   u f forward | d b backward | l left | r right | c rotateCW | a g rotateCCW
 *   s n stop idle halt brake | joy,x,y (-100..100) | connect -> "connected:<name>"
 */

const BR_ROBOTS = ['humanoidRobot', 'stemRobot', 'leeRobot', 'ninjaRobot', 'spiderRobot', 'dogBot'];

const BR_NAME_WORDS = [
    ['humanoid', 'humanoidRobot'],
    ['ninja', 'ninjaRobot'],
    ['spider', 'spiderRobot'],
    ['dog', 'dogBot'],
    ['lee', 'leeRobot'],
    ['stem robot', 'stemRobot']
];

function brDetectRobot (Blockly) {
    try {
        if (typeof window !== 'undefined') {
            const key = window.__stembotSelectedRobotKey;
            if (BR_ROBOTS.indexOf(key) >= 0) return key;
            const name = String(window.__stembotSelectedRobotName || '').toLowerCase();
            for (let i = 0; i < BR_NAME_WORDS.length; i++) {
                if (name.includes(BR_NAME_WORDS[i][0])) return BR_NAME_WORDS[i][1];
            }
        }
    } catch (e) {
        // ignore
    }
    // Fallback: the robot whose own blocks are in the workspace.
    try {
        const ws = Blockly.getMainWorkspace && Blockly.getMainWorkspace();
        if (ws) {
            const types = ws.getAllBlocks(false).map((b) => b.type);
            for (let i = 0; i < BR_ROBOTS.length; i++) {
                const prefix = `arduino_${BR_ROBOTS[i]}_`;
                if (types.some((t) => t.indexOf(prefix) === 0)) return BR_ROBOTS[i];
            }
        }
    } catch (e) {
        // ignore
    }
    return '';
}

// Robot core from the GUI generator + 3 glue functions used by the app loop.
const BR_GLUE = {
    humanoid: {
        core: 'arduino_humanoidRobot_setHome',
        code: `
// Humanoid / STEM / LEE: one 1 s gait cycle per loop while a move is held.
// (Same gait as the "move" block: Forward = dir -1.)
void brRobotInit() { hEnsure(); hHome(); }
void brRobotStart(int8_t m) { if (m == 0) hHome(); }
void brRobotStep(int8_t m) {
  float fp = -SB_PI / 2.0f;
  switch (m) {
    case 1: sbGait(1000, 30, 30, 20, 20, 0, 0, 4, -4, 0, 0, SB_PI / 2.0f, SB_PI / 2.0f); break;
    case 2: sbGait(1000, 30, 30, 20, 20, 0, 0, 4, -4, 0, 0, fp, fp); break;
    case 3: case 6: sbGait(1000, 35, 8, 35, 12, 0, 0, 4, -4, 0, 0, fp, fp); break;
    case 4: case 5: sbGait(1000, 8, 35, 12, 35, 0, 0, 4, -4, 0, 0, fp, fp); break;
  }
}
`
    },
    ninjaRobot: {
        core: 'arduino_ninjaRobot_ninjaHome',
        code: `
// Ninja: wheelchair (roll) mode, 360 deg feet keep turning until stop.
void brRobotInit() { nEnsure(); nHome(); }
void brRobotStart(int8_t m) {
  nEnsure();
  if (m == 0) { nWheelsStop(); return; }
  nToWheelchair();
  int l = 1500, r = 1500;
  switch (m) {
    case 1: l = 2000; r = 1000; break;
    case 2: l = 1000; r = 2000; break;
    case 3: case 6: l = 2000; r = 2000; break;
    case 4: case 5: l = 1000; r = 1000; break;
  }
  nLF.writeMicroseconds(l);
  nRF.writeMicroseconds(r);
}
void brRobotStep(int8_t m) { (void)m; }
`
    },
    spiderRobot: {
        core: 'arduino_spiderRobot_spiderInitial',
        code: `
// Spider: one gait cycle per loop while a move is held.
void brRobotInit() { spiderEnsureReady(); standby(); }
void brRobotStart(int8_t m) { if (m == 0) standby(); }
void brRobotStep(int8_t m) {
  switch (m) {
    case 1: spiderDoAction("Forward"); break;
    case 2: spiderDoAction("Backward"); break;
    case 3: case 6: spiderDoAction("Left"); break;
    case 4: case 5: spiderDoAction("Right"); break;
  }
}
`
    },
    dogBot: {
        core: 'arduino_dogBot_dogStand',
        code: `
// Dog: forward = the "Walk" action step. Backward / turns are new (test on the robot).
void brDogBack() {
  dogEnsureReady();
  writeFL(125); writeFR(55); writeBL(55); writeBR(125);
  waitMs(dogStepDelay / 2);
  moveServos(55, 125, 125, 55);
}
void brDogTurn(bool left) {
  dogEnsureReady();
  if (left) {
    writeFL(90); writeBL(90);
    writeFR(55); writeBR(125); waitMs(dogStepDelay);
    writeFR(125); writeBR(55); waitMs(dogStepDelay);
  } else {
    writeFR(90); writeBR(90);
    writeFL(55); writeBL(125); waitMs(dogStepDelay);
    writeFL(125); writeBL(55); waitMs(dogStepDelay);
  }
}
void brRobotInit() { dogEnsureReady(); dogDoStand(); }
void brRobotStart(int8_t m) { if (m == 0) dogDoStand(); }
void brRobotStep(int8_t m) {
  switch (m) {
    case 1: forwardStepOnce(); break;
    case 2: brDogBack(); break;
    case 3: case 6: brDogTurn(true); break;
    case 4: case 5: brDogTurn(false); break;
  }
}
`
    }
};

// STEM / LEE: same gait as Humanoid, and the hands (pins 6 / 9) swing while it walks / turns.
const BR_STEM_GLUE_C = `
// Humanoid gait + hands: left and right hand swing opposite, in step with the hips.
void brArmGait(int aLL, int aRL, int aLF, int aRF, float pF) {
  sbEnsure();
  stemArmsSet(90, 90);
  const int TS = 30;
  const int n = 1000 / TS;
  float inc = (2.0f * SB_PI) / (float)n;
  float ph = 0.0f;
  for (int i = 0; i < n && !sbStopped(); i++) {
    sbWrite4(
      90 + (int)round(aLL * sin(ph)),
      90 + (int)round(aRL * sin(ph)),
      94 + (int)round(aLF * sin(ph + pF)),
      86 + (int)round(aRF * sin(ph + pF)));
    int s = (int)round(BR_ARM_SWING * sin(ph));
    sLH.write(90 + s);
    sRH.write(90 - s);
    ph += inc;
    sbWait(TS);
  }
}
void brRobotInit() { hEnsure(); hHome(); }
void brRobotStart(int8_t m) {
  if (m == 0) { hHome(); stemArmsSet(90, 90); }
}
void brRobotStep(int8_t m) {
  float fp = -SB_PI / 2.0f;
  switch (m) {
    case 1: brArmGait(30, 30, 20, 20, SB_PI / 2.0f); break;
    case 2: brArmGait(30, 30, 20, 20, fp); break;
    case 3: case 6: brArmGait(35, 8, 35, 12, fp); break;
    case 4: case 5: brArmGait(8, 35, 12, 35, fp); break;
  }
}
`;

function brGlueFor (robot) {
    if (robot === 'humanoidRobot') return BR_GLUE.humanoid;
    if (robot === 'stemRobot' || robot === 'leeRobot') {
        return {
            core: robot === 'stemRobot' ? 'arduino_stemRobot_setHome' : 'arduino_leeRobot_setHome',
            code: `\n#define BR_ARM_SWING 30  // hand swing (deg) while walking\n${BR_STEM_GLUE_C}`
        };
    }
    return BR_GLUE[robot] || null;
}

const BR_WAIT_C = `
volatile bool stopMotion = false;

void kitBeginMotion() {
  stopMotion = false;
}

// Botzie app: every robot wait also reads the HC-05, so STOP / a new move
// from the app interrupts a gait at once (it only sets stopMotion here).
void brPollApp();

void waitMs(unsigned long ms) {
  unsigned long t0 = millis();
  do {
    brPollApp();
  } while (millis() - t0 < ms);
}
`;

const BR_CORE_C = `
SoftwareSerial brBT(A3, 13);  // HC-05 TX -> A3 (Arduino RX), HC-05 RX -> 13 (Arduino TX)
String brName = "STEMbot";
char brBuf[33];
uint8_t brLen = 0;
unsigned long brLastRx = 0;
char brPending[33];
bool brHasPending = false;
int8_t brMotion = 0;     // 0 stop, 1 fwd, 2 back, 3 left, 4 right, 5 rotate CW, 6 rotate CCW
bool brStarted = false;

void brRobotInit();
void brRobotStart(int8_t m);
void brRobotStep(int8_t m);
int8_t brLookup(const char *c);
void brRunAction(int8_t id);

bool brIs(const char *c, const char *a) { return strcmp(c, a) == 0; }

// app command (already lower case) == command text from a block (any case / spaces)
bool brSame(const char *c, String k) {
  k.trim();
  k.toLowerCase();
  return k == c;
}

// -1 = not a move command
int8_t brMotionOf(const char *c) {
  if (brIs(c, "u") || brIs(c, "f") || brIs(c, "forward") || brIs(c, "cmd_f") || brIs(c, "resume")) return 1;
  if (brIs(c, "d") || brIs(c, "b") || brIs(c, "backward") || brIs(c, "back")) return 2;
  if (brIs(c, "l") || brIs(c, "left")) return 3;
  if (brIs(c, "r") || brIs(c, "right")) return 4;
  if (brIs(c, "c") || brIs(c, "rotatecw") || brIs(c, "rotate_cw")) return 5;
  if (brIs(c, "a") || brIs(c, "g") || brIs(c, "rotateccw") || brIs(c, "rotateacw") ||
      brIs(c, "rotate_acw") || brIs(c, "rotate_ccw")) return 6;
  if (brIs(c, "s") || brIs(c, "n") || brIs(c, "stop") || brIs(c, "cmd_b") ||
      brIs(c, "idle") || brIs(c, "halt") || brIs(c, "brake")) return 0;
  if (strncmp(c, "joy,", 4) == 0) {
    int x = 0, y = 0;
    const char *p = c + 4;
    x = atoi(p);
    p = strchr(p, ',');
    if (p) y = atoi(p + 1);
    if (abs(x) < 30 && abs(y) < 30) return -1;  // joystick let go: keep the last move
    if (abs(y) >= abs(x)) return y > 0 ? 1 : 2;
    return x > 0 ? 4 : 3;
  }
  return -1;
}

// "Botzie action .. command .." blocks first, then the standard Botzie app commands.
// 0..6 = move (0 stop), 10+ = one-shot action, -1 = unknown.
int8_t brCommandOf(const char *c) {
  int8_t m = brLookup(c);
  return m >= 0 ? m : brMotionOf(c);
}

void brDispatch() {
  brBuf[brLen] = '\\0';
  char *c = brBuf;
  while (*c == ' ') c++;
  for (char *p = c; *p; p++) *p = tolower(*p);
  int n = strlen(c);
  while (n > 0 && c[n - 1] == ' ') c[--n] = '\\0';
  brLen = 0;
  if (!c[0]) return;
  if (brIs(c, "connect")) {
    Serial.println(c);
    brBT.print("connected:");
    brBT.println(brName);
    return;
  }
  int8_t m = brCommandOf(c);
  // "uuu" (a held button sent without newlines) -> "u"
  if (m < 0 && n > 1 && isalpha(c[0])) {
    bool same = true;
    for (int i = 1; i < n; i++) if (c[i] != c[0]) { same = false; break; }
    if (same) { c[1] = '\\0'; m = brCommandOf(c); }
  }
  Serial.println(c);  // Serial Monitor shows only the command from the app
  if (m < 0) return;  // unknown command: the running move / action keeps going
  // A new command stops the running gait; the same command again just keeps going.
  if (m != brMotion) stopMotion = true;
  strncpy(brPending, c, sizeof(brPending) - 1);
  brPending[sizeof(brPending) - 1] = '\\0';
  brHasPending = true;
}

void brPollApp() {
  if (!brStarted) return;
  while (brBT.available()) {
    char ch = (char)brBT.read();
    if (ch == '\\n' || ch == '\\r') {
      if (brLen) brDispatch();
      continue;
    }
    if ((unsigned char)ch < 32) continue;
    if (brLen < sizeof(brBuf) - 1) brBuf[brLen++] = ch;
    brLastRx = millis();
  }
  if (brLen && millis() - brLastRx > 15) brDispatch();
}

void brBegin(String name) {
  brName = name;
  Serial.begin(57600);
  brRobotInit();
  brBT.begin(9600);
  delay(400);
  brBT.print("AT+NAME=");
  brBT.print(brName);
  brBT.print("\\r\\n");
  delay(400);
  brBT.print("AT+NAME");
  brBT.print(brName);
  delay(400);
  while (brBT.available()) brBT.read();
  brStarted = true;
}

// Called every loop(): takes the newest app command, then runs one more step of it.
// A move or an action keeps repeating until the app sends another command (or stop).
void brAppTick() {
  brPollApp();
  if (brHasPending) {
    brHasPending = false;
    int8_t m = brCommandOf(brPending);
    stopMotion = false;
    if (m >= 0) {
      brMotion = m;
      if (m < 10) brRobotStart(m);
    }
    stopMotion = false;
  }
  if (brMotion >= 10) {
    brRunAction(brMotion);
    stopMotion = false;
  } else if (brMotion > 0) {
    brRobotStep(brMotion);
    stopMotion = false;
  }
}
`;

// One-shot actions of the "Botzie action" block: dropdown prefix -> robots + C call
// (the C functions come from the GUI robot cores).
const BR_HUMANOIDS = ['humanoidRobot', 'stemRobot', 'leeRobot'];
const BR_ACTION_C = {
    a: {robots: BR_HUMANOIDS, code: (n) => `hAction("${n}", 1, 30);`},
    g: {robots: BR_HUMANOIDS, code: (n) => `hGesture("${n}");`},
    d: {robots: BR_HUMANOIDS, code: (n) => `hDance("${n}");`},
    arm: {robots: ['stemRobot', 'leeRobot'], code: (n) => `stemDoArms("${n}");`},
    head: {robots: ['leeRobot'], code: (n) => `leeDoHead("${n}");`},
    nd: {robots: ['ninjaRobot'], code: (n) => `nDance("${n}");`},
    nh: {robots: ['ninjaRobot'], code: () => 'nEnsure(); nHome();'},
    sp: {robots: ['spiderRobot'], code: (n) => `spiderDoAction("${n}");`},
    dog: {robots: ['dogBot'], code: (n) => `runForSec("${n}", 2);`}
};

function addGenerator (Blockly) {
    let brRobot = '';
    let brCmdMap = [];      // [{test, id}] in block order
    let brActIds = {};      // action value -> id (10+)
    let brActCode = {};     // id -> C code

    function ensureBase () {
        const A = Blockly.Arduino;
        A.includes_.servo = '#include <Servo.h>';
        A.includes_.string_h = '#include <string.h>';
        A.includes_.br_softserial = '#include <SoftwareSerial.h>';
        A.includes_.br_ctype = '#include <ctype.h>';
        A.includes_.stdlib_h = '#include <stdlib.h>';
        // Same key as the GUI's ensureKitWaitMs(): replaces the plain-delay wait so the
        // robot core keeps reading the app while it moves (the GUI then skips its own).
        A.definitions_.kit_wait_ms = BR_WAIT_C;

        if (!A.definitions_.br_core) {
            brCmdMap = [];
            brActIds = {};
            brActCode = {};
            const robot = brDetectRobot(Blockly);
            brRobot = robot;
            const glue = brGlueFor(robot);
            const coreFn = glue && A[glue.core];
            if (typeof coreFn === 'function') {
                coreFn.call(A, null);
                A.definitions_.br_core = BR_CORE_C;
                A.definitions_.br_robot = `// Botzie app -> ${robot}${glue.code}`;
            } else {
                A.definitions_.br_core = `${BR_CORE_C}
#error "Botzie App Control: no STEMbot robot selected. Choose the robot (Humanoid / STEM / LEE / Ninja / Spider / Dog) as the device first."
`;
                A.definitions_.br_robot = 'void brRobotInit() {}\nvoid brRobotStart(int8_t m) { (void)m; }\nvoid brRobotStep(int8_t m) { (void)m; }\n';
            }
            writeMap();
        }
    }

    function writeMap () {
        const tests = brCmdMap.map((e) => `  ${e.test} return ${e.id};\n`).join('');
        const cases = Object.keys(brActCode)
            .map((id) => `    case ${id}: ${brActCode[id]} break;\n`)
            .join('');
        Blockly.Arduino.definitions_.br_map =
            `// "Botzie action .. command .." blocks\nint8_t brLookup(const char *c) {\n${tests}  return -1;\n}\n\n` +
            `void brRunAction(int8_t id) {\n  switch (id) {\n${cases}    default: break;\n  }\n}\n`;
    }

    // C test for one app command text: literal -> strcmp, anything else -> String compare.
    function commandTest (code) {
        const lit = /^"((?:[^"\\]|\\.)*)"$/.exec(String(code).trim());
        if (lit) {
            const text = lit[1].trim().toLowerCase();
            return `if (strcmp(c, "${text}") == 0)`;
        }
        return `if (brSame(c, String(${code})))`;
    }

    Blockly.Arduino.botzierobots_connect = function (block) {
        ensureBase();
        const name = String(block.getFieldValue('NAME') || 'STEMbot')
            .replace(/\\/g, '\\\\')
            .replace(/"/g, '\\"');
        Blockly.Arduino.setups_.br_begin = `brBegin(String("${name}"));`;
        Blockly.Arduino.loops_.br_tick = 'brAppTick();';
        return '';
    };

    Blockly.Arduino.botzierobots_action_command = function (block) {
        ensureBase();
        const value = String(block.getFieldValue('ACTION') || 'm1');
        const cmd = Blockly.Arduino.valueToCode(block, 'CMD', Blockly.Arduino.ORDER_ATOMIC) || '"u"';
        let id = -1;
        const move = /^m([0-6])$/.exec(value);
        if (move) {
            id = Number(move[1]);
        } else {
            const sep = value.indexOf(':');
            const prefix = value.slice(0, sep);
            const name = value.slice(sep + 1).replace(/[^A-Za-z0-9 ]/g, '');
            const spec = BR_ACTION_C[prefix];
            if (!spec || spec.robots.indexOf(brRobot) < 0) {
                return `// Botzie action "${name}" is not available for ${brRobot || 'this robot'}\n`;
            }
            if (brActIds[value] === undefined) {
                brActIds[value] = 10 + Object.keys(brActIds).length;
                brActCode[brActIds[value]] = spec.code(name);
            }
            id = brActIds[value];
        }
        brCmdMap.push({test: commandTest(cmd), id});
        writeMap();
        return '';
    };

    return Blockly;
}

module.exports = addGenerator;

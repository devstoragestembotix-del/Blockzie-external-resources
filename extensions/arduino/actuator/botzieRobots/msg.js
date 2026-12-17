/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function addMsg (Blockly) {
    Object.assign(Blockly.ScratchMsgs.locales.en, {
        BOTZIE_ROBOTS_CATEGORY: 'Botzie',
        BOTZIE_ROBOTS_CONNECT: 'init Bluetooth name %1',
        BOTZIE_ROBOTS_ACTION_COMMAND: 'Botzie action %1 command %2',
        BOTZIE_ROBOTS_CMD_FORWARD: 'forward',
        BOTZIE_ROBOTS_CMD_BACKWARD: 'backward',
        BOTZIE_ROBOTS_CMD_LEFT: 'left',
        BOTZIE_ROBOTS_CMD_RIGHT: 'right',
        BOTZIE_ROBOTS_CMD_STOP: 'stop',
        // "Botzie action" dropdown (Humanoid / STEM / LEE / Ninja)
        BOTZIE_ROBOTS_ACT_FORWARD: 'Forward',
        BOTZIE_ROBOTS_ACT_BACKWARD: 'Backward',
        BOTZIE_ROBOTS_ACT_TURN_LEFT: 'Turn Left',
        BOTZIE_ROBOTS_ACT_TURN_RIGHT: 'Turn Right',
        BOTZIE_ROBOTS_ACT_LEFT: 'Left',
        BOTZIE_ROBOTS_ACT_RIGHT: 'Right',
        BOTZIE_ROBOTS_ACT_MOONWALK_LEFT: 'Moonwalk Left',
        BOTZIE_ROBOTS_ACT_MOONWALK_RIGHT: 'Moonwalk Right',
        BOTZIE_ROBOTS_ACT_SHAKE_LEFT_FOOT: 'Shake Left Foot',
        BOTZIE_ROBOTS_ACT_SHAKE_RIGHT_FOOT: 'Shake Right Foot',
        BOTZIE_ROBOTS_ACT_UP_DOWN: 'Up & Down',
        BOTZIE_ROBOTS_ACT_JUMP: 'Jump',
        BOTZIE_ROBOTS_ACT_DANCE: 'Dance',
        BOTZIE_ROBOTS_ACT_SHAKE: 'Shake',
        BOTZIE_ROBOTS_ACT_SPIN: 'Spin',
        BOTZIE_ROBOTS_ACT_MOONWALK: 'Moonwalk',
        BOTZIE_ROBOTS_ACT_WAVE: 'Wave',
        BOTZIE_ROBOTS_ACT_STOP: 'Stop'
    });

    Object.assign(Blockly.ScratchMsgs.locales['zh-cn'], {
        BOTZIE_ROBOTS_CATEGORY: 'Botzie',
        BOTZIE_ROBOTS_CONNECT: '初始化蓝牙 名称 %1',
        BOTZIE_ROBOTS_ACTION_COMMAND: 'Botzie 动作 %1 指令 %2',
        BOTZIE_ROBOTS_CMD_FORWARD: '前进',
        BOTZIE_ROBOTS_CMD_BACKWARD: '后退',
        BOTZIE_ROBOTS_CMD_LEFT: '左转',
        BOTZIE_ROBOTS_CMD_RIGHT: '右转',
        BOTZIE_ROBOTS_CMD_STOP: '停止',
        BOTZIE_ROBOTS_ACT_FORWARD: '前进',
        BOTZIE_ROBOTS_ACT_BACKWARD: '后退',
        BOTZIE_ROBOTS_ACT_TURN_LEFT: '左转',
        BOTZIE_ROBOTS_ACT_TURN_RIGHT: '右转',
        BOTZIE_ROBOTS_ACT_LEFT: '向左',
        BOTZIE_ROBOTS_ACT_RIGHT: '向右',
        BOTZIE_ROBOTS_ACT_MOONWALK_LEFT: '向左太空步',
        BOTZIE_ROBOTS_ACT_MOONWALK_RIGHT: '向右太空步',
        BOTZIE_ROBOTS_ACT_SHAKE_LEFT_FOOT: '摇左脚',
        BOTZIE_ROBOTS_ACT_SHAKE_RIGHT_FOOT: '摇右脚',
        BOTZIE_ROBOTS_ACT_UP_DOWN: '上下',
        BOTZIE_ROBOTS_ACT_JUMP: '跳跃',
        BOTZIE_ROBOTS_ACT_DANCE: '跳舞',
        BOTZIE_ROBOTS_ACT_SHAKE: '摇摆',
        BOTZIE_ROBOTS_ACT_SPIN: '旋转',
        BOTZIE_ROBOTS_ACT_MOONWALK: '太空步',
        BOTZIE_ROBOTS_ACT_WAVE: '挥动',
        BOTZIE_ROBOTS_ACT_STOP: '停止'
    });

    return Blockly;
}

module.exports = addMsg;

/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function addBlocks (Blockly) {
    const color = '#FF6F00';
    const secondaryColour = '#1565C0';

    // ----- "action [..] command [..]" : the actions of the selected STEMbot robot -----
    // Values: m<code> = held move (see generator.js), <prefix>:<name> = one-shot action.
    const list = (prefix, label, names) => names.map((n) => [`${label}${n}`, `${prefix}:${n}`]);

    // Dropdown label from msg.js (en / zh-cn), English if the key is missing.
    const t = (key, fallback) => Blockly.Msg[`BOTZIE_ROBOTS_ACT_${key}`] || fallback;

    function brRobotKey () {
        try {
            if (typeof window !== 'undefined' && window.__stembotSelectedRobotKey) {
                return window.__stembotSelectedRobotKey;
            }
        } catch (e) {
            // ignore
        }
        return 'humanoidRobot';
    }

    function actionOptions () {
        const moves = [
            [Blockly.Msg.BOTZIE_ROBOTS_CMD_FORWARD || 'forward', 'm1'],
            [Blockly.Msg.BOTZIE_ROBOTS_CMD_BACKWARD || 'backward', 'm2'],
            [Blockly.Msg.BOTZIE_ROBOTS_CMD_LEFT || 'left', 'm3'],
            [Blockly.Msg.BOTZIE_ROBOTS_CMD_RIGHT || 'right', 'm4'],
            [Blockly.Msg.BOTZIE_ROBOTS_CMD_STOP || 'stop', 'm0']
        ];
        const robot = brRobotKey();
        // Humanoid / STEM / LEE (and unknown): same list (STEM / LEE also swing the hands while walking).
        const humanoid = [
            [t('FORWARD', 'Forward'), 'm1'],
            [t('BACKWARD', 'Backward'), 'm2'],
            [t('TURN_LEFT', 'Turn Left'), 'm3'],
            [t('TURN_RIGHT', 'Turn Right'), 'm4'],
            [t('MOONWALK_LEFT', 'Moonwalk Left'), 'a:Moonwalker Left'],
            [t('MOONWALK_RIGHT', 'Moonwalk Right'), 'a:Moonwalker Right'],
            [t('SHAKE_LEFT_FOOT', 'Shake Left Foot'), 'a:Shake Left Foot'],
            [t('SHAKE_RIGHT_FOOT', 'Shake Right Foot'), 'a:Shake Right Foot'],
            [t('UP_DOWN', 'Up & Down'), 'a:Up Down'],
            [t('JUMP', 'Jump'), 'a:Jump'],
            [t('DANCE', 'Dance'), 'd:Happy Dance'],
            [t('STOP', 'Stop'), 'm0']
        ];
        if (robot === 'ninjaRobot') {
            return [
                [t('FORWARD', 'Forward'), 'm1'],
                [t('BACKWARD', 'Backward'), 'm2'],
                [t('LEFT', 'Left'), 'm3'],
                [t('RIGHT', 'Right'), 'm4'],
                [t('DANCE', 'Dance'), 'nd:Happy Dance'],
                [t('SHAKE', 'Shake'), 'nd:Shake'],
                [t('SPIN', 'Spin'), 'nd:Spin'],
                [t('MOONWALK', 'Moonwalk'), 'nd:Moonwalk'],
                [t('WAVE', 'Wave'), 'nd:Wave'],
                [t('STOP', 'Stop'), 'm0']
            ];
        }
        if (robot === 'spiderRobot') {
            return moves.concat(list('sp', '', ['Left move', 'Right move', 'Hello', 'Dance 1', 'Dance 2', 'Dance 3']));
        }
        if (robot === 'dogBot') {
            return moves.concat(list('dog', '', ['Sit', 'Realistic run', 'Fast run', 'Jump', 'Shake', 'Hello', 'Food excited']));
        }
        return humanoid;
    }

    Blockly.Blocks.botzierobots_action_command = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.BOTZIE_ROBOTS_ACTION_COMMAND,
                args0: [
                    {
                        type: 'field_dropdown',
                        name: 'ACTION',
                        options: actionOptions
                    },
                    {
                        type: 'input_value',
                        name: 'CMD'
                    }
                ],
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.botzierobots_connect = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.BOTZIE_ROBOTS_CONNECT,
                args0: [
                    {type: 'field_input', name: 'NAME', text: 'STEMbot'}
                ],
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
            // Keep the block orange; only the editable name field is white
            // with black text for contrast.
            const block = this;
            const styleNameField = function () {
                const field = block.getField && block.getField('NAME');
                const root = field && field.getSvgRoot && field.getSvgRoot();
                if (!root) return;
                const rect = root.querySelector('rect');
                if (rect) {
                    rect.setAttribute('fill', '#FFFFFF');
                    rect.setAttribute('stroke', '#D0D0D0');
                }
                root.querySelectorAll('text').forEach((text) => {
                    text.setAttribute('fill', '#000000');
                });
            };
            setTimeout(styleNameField, 0);
            if (this.setOnChange) this.setOnChange(styleNameField);
        }
    };

    return Blockly;
}

module.exports = addBlocks;

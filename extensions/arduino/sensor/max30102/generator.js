
/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */

function addGenerator (Blockly) {

    Blockly.Arduino.max30102_init = function (block) {

        const bright = block.getFieldValue('BRIGHT') || '31';

        // Keep LED current modest: strong modules can saturate the 18-bit ADC
        // at higher currents when a finger is pressed against the sensor.
        const brightnessMap = {
            '31': 5,
            '60': 10,
            '127': 20
        };

        const ledBrightness = brightnessMap[bright] || 5;

        Blockly.Arduino.includes_.max30102_init = `
#include <Wire.h>
#include "MAX30105.h"
#include "heartRate.h"
`;

        Blockly.Arduino.definitions_.max30102_init = `
MAX30105 max30102;

#define MAX30102_RATE_SIZE 8
#define MAX30102_FINGER_IR 5000

byte max30102_rates[MAX30102_RATE_SIZE] = {0};

byte max30102_rateSpot = 0;
byte max30102_rateCount = 0;

#define MAX30102_ADDR 0x57

// Time is counted in sensor samples, not millis(): the samples are read in groups
// (see max30102_update), so millis() is not the time each sample was taken.
unsigned long max30102_sampleNo = 0;
unsigned long max30102_lastBeat = 0;      // sample number of the last beat (0 = none yet)
unsigned long max30102_lastSample = 0;    // millis() of the last update
// Real time per sample: 100 samples/s with average 4 = 40 ms, but the sensor's clock
// is a few % off (measured 37.8 ms on a real module), so it is measured with millis()
float max30102_sampleMs = 40;
unsigned long max30102_calMs = 0;
long max30102_calSamples = 0;

long max30102_ir = 0;

float max30102_bpm = 0;
int max30102_avg = 0;

bool max30102_beat = false;
bool max30102_finger = false;
bool max30102_ready = false;


// If the board was reset while the sensor was sending data, the sensor can keep
// holding SDA low, and the I2C bus is stuck. Only in that case: clock SCL up to
// 9 times so the sensor finishes its byte and releases SDA. (When the bus is free
// nothing is done: an extra START/STOP here made the sensor not answer begin().)
void max30102_busRecover(byte sda, byte scl) {

    pinMode(sda, INPUT_PULLUP);
    pinMode(scl, INPUT_PULLUP);
    delayMicroseconds(10);

    for (byte i = 0; i < 9 && digitalRead(sda) == LOW; i++) {

        pinMode(scl, OUTPUT);
        digitalWrite(scl, LOW);
        delayMicroseconds(10);
        pinMode(scl, INPUT_PULLUP);
        delayMicroseconds(10);
    }
}


// Reset heart rate values
void max30102_reset() {

    max30102_bpm = 0;
    max30102_avg = 0;

    max30102_lastBeat = 0;

    max30102_rateSpot = 0;
    max30102_rateCount = 0;

    max30102_beat = false;
    max30102_finger = false;

    for (byte i = 0; i < MAX30102_RATE_SIZE; i++) {
        max30102_rates[i] = 0;
    }
}


// Same steps as the Arduino example for one IR sample
void max30102_processSample(long ir) {

    max30102_sampleNo++;
    max30102_ir = ir;

    // Check finger detection
    if (max30102_ir <= MAX30102_FINGER_IR) {

        max30102_reset();

        return;
    }

    max30102_finger = true;

    // Clear old BPM if no heartbeat is detected for 4 seconds
    if (max30102_lastBeat != 0 &&
        (max30102_sampleNo - max30102_lastBeat) * max30102_sampleMs > 4000) {

        max30102_reset();
        max30102_finger = true;
    }

    // SparkFun built-in heartbeat detection
    if (checkForBeat(max30102_ir)) {

        max30102_beat = true;

        // First beat is used only for timing
        if (max30102_lastBeat == 0) {

            max30102_lastBeat = max30102_sampleNo;

            return;
        }

        float delta = (max30102_sampleNo - max30102_lastBeat) * max30102_sampleMs;

        max30102_lastBeat = max30102_sampleNo;

        if (delta <= 0) {
            return;
        }

        float bpm = 60000.0 / delta;

        // Validate BPM
        if (bpm > 20 && bpm < 255) {

            max30102_bpm = bpm;

            // Store valid BPM
            max30102_rates[max30102_rateSpot] =
                (byte)bpm;

            max30102_rateSpot++;

            max30102_rateSpot %= MAX30102_RATE_SIZE;

            if (max30102_rateCount < MAX30102_RATE_SIZE) {

                max30102_rateCount++;
            }

            // Calculate average BPM
            int total = 0;

            for (byte i = 0; i < max30102_rateCount; i++) {

                total += max30102_rates[i];
            }

            if (max30102_rateCount > 0) {

                max30102_avg =
                    total / max30102_rateCount;
            }
        }
    }
}


// Read and process heart rate sensor.
// getIR() only gives the newest sample, so with a "wait" in the loop
// checkForBeat() would miss the beats. Instead every sample that the sensor
// stored in its FIFO (32 samples = ~1.2 s) since the last call is processed.
void max30102_update() {

    if (!max30102_ready) {
        return;
    }

    unsigned long now = millis();

    // Gap longer than the FIFO: samples were lost, the beat timing is unknown
    if (max30102_lastSample != 0 && now - max30102_lastSample > 1150) {

        max30102.clearFIFO();
        max30102_lastBeat = 0;
        max30102_calMs = 0;
    }

    max30102_lastSample = now;

    int n = (int)max30102.getWritePointer() - (int)max30102.getReadPointer();

    if (n < 0) {
        n += 32;
    }

    // Measure the real time per sample:
    // samples made since calMs = samples read since then + samples waiting now
    if (max30102_calMs == 0) {

        max30102_calMs = now;
        max30102_calSamples = -n;

    } else if (now - max30102_calMs > 5000 && max30102_calSamples + n > 0) {

        float ms = (float)(now - max30102_calMs) / (max30102_calSamples + n);

        if (ms > 30 && ms < 50) {
            max30102_sampleMs = ms;
        }
    }

    max30102_calSamples += n;

    for (int i = 0; i < n; i++) {

        // One sample = 3 bytes Red + 3 bytes IR
        Wire.beginTransmission(MAX30102_ADDR);
        Wire.write(0x07);
        Wire.endTransmission(false);
        Wire.requestFrom((uint8_t)MAX30102_ADDR, (uint8_t)6);

        long red = 0;
        long ir = 0;

        for (byte b = 0; b < 3; b++) red = (red << 8) | Wire.read();
        for (byte b = 0; b < 3; b++) ir = (ir << 8) | Wire.read();

        max30102_processSample(ir & 0x3FFFF);
    }
}


// Measure heart rate continuously for N seconds
void max30102_measure(float sec) {

    if (!max30102_ready || sec <= 0) {
        return;
    }

    unsigned long start = millis();

    unsigned long duration =
        (unsigned long)(sec * 1000.0);

    while (millis() - start < duration) {

        max30102_update();

        delay(20);
    }
}


// Get IR value
long max30102_getIR() {

    max30102_update();

    return max30102_ir;
}


// Get current BPM
float max30102_getBPM() {

    max30102_update();

    return max30102_bpm;
}


// Get average BPM
int max30102_getAvg() {

    max30102_update();

    return max30102_avg;
}


// Check finger detection
bool max30102_getFinger() {

    max30102_update();

    return max30102_finger;
}


// Check heartbeat detection
bool max30102_getBeat() {

    max30102_update();

    bool detected = max30102_beat;

    max30102_beat = false;

    return detected;
}
`;

        // ESP32: SDA = D21, SCL = D22
        // Nano:  SDA = A4,  SCL = A5

        return `
#if defined(ARDUINO_ARCH_ESP32)

max30102_busRecover(21, 22);
Wire.begin(21, 22);

#else

max30102_busRecover(A4, A5);
Wire.begin();
#if defined(ARDUINO_ARCH_AVR)
// never wait forever on the I2C bus (ESP32 Wire already has a 50 ms timeout)
Wire.setWireTimeout(25000, true);
#endif

#endif

max30102_ready = false;

max30102_reset();

max30102_ir = 0;

max30102_lastSample = 0;

bool max30102_found = max30102.begin(Wire, I2C_SPEED_FAST);

if (!max30102_found) {
    // second try after a short pause
    delay(100);
    max30102_found = max30102.begin(Wire, I2C_SPEED_FAST);
}

if (!max30102_found) {

    Serial.println("MAX30102 not found!");

} else {

    max30102.setup(
        ${ledBrightness},
        4,
        2,
        100,
        411,
        16384
    );

    max30102.clearFIFO();

    max30102_ready = true;
}
`;
    };


    // Read Heart Rate Sensor
    Blockly.Arduino.max30102_update = function () {

        return 'max30102_update();\\n'.replace('\\n', '\n');
    };


    // Measure Heart Rate for N seconds
    Blockly.Arduino.max30102_measure = function (block) {

        const sec = Blockly.Arduino.valueToCode(
            block,
            'SEC',
            Blockly.Arduino.ORDER_ATOMIC
        ) || '5';

        return `max30102_measure(${sec});\n`;
    };


    // Finger detected?
    Blockly.Arduino.max30102_fingerDetected = function () {

        return [
            'max30102_getFinger()',
            Blockly.Arduino.ORDER_ATOMIC
        ];
    };


    // Heartbeat detected?
    Blockly.Arduino.max30102_beatDetected = function () {

        return [
            'max30102_getBeat()',
            Blockly.Arduino.ORDER_ATOMIC
        ];
    };


    // Existing dropdown values
    const VALUES = {

        max30102_bpm: 'max30102_getBPM()',

        max30102_avg: 'max30102_getAvg()',

        max30102_ir: 'max30102_getIR()'
    };


    // BPM, Average BPM and IR value
    Blockly.Arduino.max30102_value = function (block) {

        const type = block.getFieldValue('TYPE') ||
            'max30102_bpm';

        return [
            VALUES[type] || 'max30102_getBPM()',
            Blockly.Arduino.ORDER_ATOMIC
        ];
    };


    return Blockly;
}

exports = addGenerator;

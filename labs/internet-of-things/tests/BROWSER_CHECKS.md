# Browser smoke checks

The following browser interactions were exercised with headless Chromium using locally loaded HTML/CSS/JS (inlining assets for the browser's restricted navigation environment):

- Home displays all 16 lessons.
- Practical 2 starts the sketch and serial monitor alternates LED ON/OFF.
- Disconnect all wires; rebuild the three connections by clicking six pins; run successfully.
- Open observation record; edit student name; return to simulator and edit sketch; new output appears.
- Mini project 6 produces local MQTT temperature and humidity messages.
- Free workbench adds button and LED components.
- No uncaught browser errors in these checks.

Run the full site via a local HTTP server or GitHub Pages to verify browser persistence, downloads, sound, print and device-specific layouts. Real hardware and Arduino library compilation are outside these tests.

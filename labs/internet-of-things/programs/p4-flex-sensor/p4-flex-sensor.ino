// Internet of Things Virtual Lab | Sanjay Makwana
// Educational reference: verify module ratings, wiring and libraries before physical use.

void setup() {
  Serial.begin(9600);
  pinMode(9, OUTPUT);
}

void loop() {
  int value = analogRead(A0);
  int brightness = map(value, 511, 749, 0, 255);
  brightness = constrain(brightness, 0, 255);
  analogWrite(9, brightness);
  Serial.println(value);
  delay(200);
}

// Internet of Things Virtual Lab | Sanjay Makwana
// Educational reference: verify module ratings, wiring and libraries before physical use.

void setup() {
  Serial.begin(9600);
}

void loop() {
  float x = (analogRead(A0) * 5.0 / 1023 - 1.65) / 0.33;
  float y = (analogRead(A1) * 5.0 / 1023 - 1.65) / 0.33;
  float z = (analogRead(A2) * 5.0 / 1023 - 1.65) / 0.33;
  Serial.print(x);
  Serial.print(", ");
  Serial.print(y);
  Serial.print(", ");
  Serial.println(z);
  delay(250);
}

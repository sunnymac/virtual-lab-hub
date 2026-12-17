// Internet of Things Virtual Lab | Sanjay Makwana
// Educational reference: verify module ratings, wiring and libraries before physical use.

void setup() {
  Serial.begin(9600);
}

void loop() {
  int value = analogRead(A0);
  Serial.println(value);
  if (value > 450) {
    tone(8, 1000);
  } else {
    noTone(8);
  }
  delay(100);
}

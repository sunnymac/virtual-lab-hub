// Internet of Things Virtual Lab | Sanjay Makwana
// Educational reference: verify module ratings, wiring and libraries before physical use.

void setup() {
  Serial.begin(9600);
  pinMode(2, INPUT);
}

void loop() {
  if (digitalRead(2) == LOW) {
    tone(8, 1400);
    Serial.println("Flame warning");
  } else {
    noTone(8);
    Serial.println("No flame detected");
  }
  delay(250);
}

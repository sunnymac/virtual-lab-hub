// Internet of Things Virtual Lab | Sanjay Makwana
// Educational reference: verify module ratings, wiring and libraries before physical use.

void setup() {
  Serial.begin(9600);
  pinMode(2, INPUT_PULLUP);
  pinMode(7, OUTPUT);
}

void loop() {
  if (digitalRead(2) == LOW) { digitalWrite(7, HIGH); } else { digitalWrite(7, LOW); }
  delay(50);
}

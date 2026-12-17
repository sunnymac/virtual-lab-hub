// Internet of Things Virtual Lab | Sanjay Makwana
// Educational reference: verify module ratings, wiring and libraries before physical use.

void setup() {
  Serial.begin(9600);
  pinMode(7, OUTPUT);
}

void loop() {
  tone(8, 440);
  digitalWrite(7, HIGH);
  delay(400);
  noTone(8);
  digitalWrite(7, LOW);
  delay(200);
  tone(8, 880);
  delay(400);
  noTone(8);
  delay(600);
}

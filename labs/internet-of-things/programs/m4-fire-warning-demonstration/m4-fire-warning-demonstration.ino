// Internet of Things Virtual Lab | Sanjay Makwana
// Educational reference: verify module ratings, wiring and libraries before physical use.

void setup() {
  Serial.begin(9600);
  pinMode(2, INPUT);
  pinMode(7, OUTPUT);
}

void loop() {
  if (digitalRead(2) == LOW) {
    digitalWrite(7, HIGH); tone(8, 1200); Serial.println("ALERT");
  } else {
    digitalWrite(7, LOW); noTone(8); Serial.println("Normal");
  }
  delay(250);
}

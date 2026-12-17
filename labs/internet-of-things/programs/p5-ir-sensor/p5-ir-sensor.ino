// Internet of Things Virtual Lab | Sanjay Makwana
// Educational reference: verify module ratings, wiring and libraries before physical use.

void setup() {
  Serial.begin(9600);
  pinMode(2, INPUT);
  pinMode(7, OUTPUT);
}

void loop() {
  int state = digitalRead(2);
  if (state == LOW) {
    digitalWrite(7, HIGH);
    Serial.println("Obstacle detected");
  } else {
    digitalWrite(7, LOW);
    Serial.println("Clear");
  }
  delay(250);
}

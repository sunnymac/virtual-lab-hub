// Internet of Things Virtual Lab | Sanjay Makwana
// Educational reference: verify module ratings, wiring and libraries before physical use.

void setup() {
  Serial.begin(9600);
  pinMode(9, OUTPUT);
}

void loop() {
  int brightness = map(analogRead(A0), 0, 1023, 0, 255);
  analogWrite(9, brightness);
  Serial.println(brightness);
  delay(100);
}

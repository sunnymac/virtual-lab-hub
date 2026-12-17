// Internet of Things Virtual Lab | Sanjay Makwana
// Educational reference: verify module ratings, wiring and libraries before physical use.
#include <Servo.h>
Servo motor;
void servoWrite(int pin, int angle) { static int attached=-1; if(attached!=pin) { motor.attach(pin); attached=pin; } motor.write(angle); }

void setup() {
  Serial.begin(9600);
  pinMode(2, INPUT);
  pinMode(7, OUTPUT);
}

void loop() {
  if (digitalRead(2) == LOW) {
    digitalWrite(7, HIGH); servoWrite(6, 90); Serial.println("Occupied");
  } else {
    digitalWrite(7, LOW); servoWrite(6, 0); Serial.println("Available");
  }
  delay(250);
}

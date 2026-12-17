// Internet of Things Virtual Lab | Sanjay Makwana
// Educational reference: verify module ratings, wiring and libraries before physical use.
#include <SPI.h>
#include <MFRC522.h>
MFRC522 reader(10, 9);
int readRFID() {
  static bool initialized=false;
  if (!initialized) { SPI.begin(); reader.PCD_Init(); initialized=true; }
  if (!reader.PICC_IsNewCardPresent() || !reader.PICC_ReadCardSerial()) return -1;
  int uid=reader.uid.uidByte[0];
  reader.PICC_HaltA(); reader.PCD_StopCrypto1(); return uid;
}
#include <Servo.h>
Servo motor;
void servoWrite(int pin, int angle) { static int attached=-1; if(attached!=pin) { motor.attach(pin); attached=pin; } motor.write(angle); }

void setup() {
  Serial.begin(9600);
  servoWrite(6, 0);
}

void loop() {
  int uid = readRFID();
  if (uid == 42) {
    servoWrite(6, 90); Serial.println("Unlocked"); delay(1500);
    servoWrite(6, 0); Serial.println("Locked");
  } else {
    if (uid >= 0) { Serial.println("Denied"); }
  }
  delay(200);
}

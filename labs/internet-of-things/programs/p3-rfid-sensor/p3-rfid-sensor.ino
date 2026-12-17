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

void setup() {
  Serial.begin(9600);
  pinMode(7, OUTPUT);
}

void loop() {
  int uid = readRFID();
  if (uid >= 0) {
    Serial.println(uid);
    if (uid == 42) {
      digitalWrite(7, HIGH);
      Serial.println("Access granted");
    } else {
      digitalWrite(7, LOW);
      Serial.println("Access denied");
    }
    delay(800);
    digitalWrite(7, LOW);
  }
  delay(200);
}

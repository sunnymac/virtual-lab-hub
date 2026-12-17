// Internet of Things Virtual Lab | Sanjay Makwana
// Educational reference: verify module ratings, wiring and libraries before physical use.
#include <DHT.h>
DHT dht(2, DHT11);
void initDHT() { static bool ready=false; if (!ready) { dht.begin(); ready=true; } }
float readTemperature(int pin) { if(pin!=2)return -999; initDHT(); float t=dht.readTemperature(); return isnan(t)?-999:t; }
float readHumidity(int pin) { if(pin!=2)return -999; initDHT(); float h=dht.readHumidity(); return isnan(h)?-999:h; }

void setup() {
  Serial.begin(9600);
  pinMode(7, OUTPUT);
}

void loop() {
  float t = readTemperature(2);
  float h = readHumidity(2);
  Serial.print(t); Serial.print(", "); Serial.println(h);
  if (h > 70) { digitalWrite(7, HIGH); } else { digitalWrite(7, LOW); }
  delay(2000);
}

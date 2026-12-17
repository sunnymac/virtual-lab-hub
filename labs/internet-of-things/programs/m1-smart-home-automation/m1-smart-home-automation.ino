// Internet of Things Virtual Lab | Sanjay Makwana
// Educational reference: verify module ratings, wiring and libraries before physical use.
#include <DHT.h>
DHT dht(2, DHT11);
void initDHT() { static bool ready=false; if (!ready) { dht.begin(); ready=true; } }
float readTemperature(int pin) { if(pin!=2)return -999; initDHT(); float t=dht.readTemperature(); return isnan(t)?-999:t; }
float readHumidity(int pin) { if(pin!=2)return -999; initDHT(); float h=dht.readHumidity(); return isnan(h)?-999:h; }

void setup() {
  Serial.begin(9600);
  pinMode(9, OUTPUT);
  pinMode(6, OUTPUT);
}

void loop() {
  int light = analogRead(A0);
  float temp = readTemperature(2);
  if (light < 400) { digitalWrite(9, HIGH); } else { digitalWrite(9, LOW); }
  if (temp > 30) { digitalWrite(6, HIGH); } else { digitalWrite(6, LOW); }
  Serial.print("Light: "); Serial.println(light);
  Serial.print("Temp: "); Serial.println(temp);
  delay(2000);
}

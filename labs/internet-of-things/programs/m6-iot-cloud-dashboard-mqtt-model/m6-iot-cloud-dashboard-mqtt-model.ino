// Internet of Things Virtual Lab | Sanjay Makwana
// Educational reference: verify module ratings, wiring and libraries before physical use.
#include <DHT.h>
DHT dht(2, DHT11);
void initDHT() { static bool ready=false; if (!ready) { dht.begin(); ready=true; } }
float readTemperature(int pin) { if(pin!=2)return -999; initDHT(); float t=dht.readTemperature(); return isnan(t)?-999:t; }
float readHumidity(int pin) { if(pin!=2)return -999; initDHT(); float h=dht.readHumidity(); return isnan(h)?-999:h; }
// Serial-only demonstration: replace this adapter with a configured MQTT client on network-capable hardware.
void publish(const char* topic, float value) { Serial.print(topic); Serial.print(": "); Serial.println(value); }

void setup() {
  Serial.begin(9600);
}

void loop() {
  float t = readTemperature(2);
  float h = readHumidity(2);
  publish("lab/temperature", t);
  publish("lab/humidity", h);
  Serial.println("Sample published");
  delay(2000);
}

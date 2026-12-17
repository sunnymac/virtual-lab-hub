// Internet of Things Virtual Lab | Sanjay Makwana
// Educational reference: verify module ratings, wiring and libraries before physical use.
#include <DHT.h>
DHT dht(2, DHT11);
void initDHT() { static bool ready=false; if (!ready) { dht.begin(); ready=true; } }
float readTemperature(int pin) { if(pin!=2)return -999; initDHT(); float t=dht.readTemperature(); return isnan(t)?-999:t; }
float readHumidity(int pin) { if(pin!=2)return -999; initDHT(); float h=dht.readHumidity(); return isnan(h)?-999:h; }

void setup() {
  Serial.begin(9600);
}

void loop() {
  float t = readTemperature(2);
  float h = readHumidity(2);
  if (t < -100) {
    Serial.println("Sensor disconnected");
  } else {
    Serial.print("Temperature C: ");
    Serial.print(t);
    Serial.print("  Humidity %: ");
    Serial.println(h);
  }
  delay(2000);
}

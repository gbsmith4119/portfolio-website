import { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

import diagram1 from "@/assets/images/TempSensorServer/OLEDclient.png";
import diagram2 from "@/assets/images/TempSensorServer/SensorServer.png";
import circuit from "@/assets/images/TempSensorServer/Hardware.jpeg";

// Simple code block with copy functionality
function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative mb-4">
      <button
        onClick={handleCopy}
        className="absolute top-2 right-2 z-10 rounded bg-white/10 px-2 py-1 text-sm text-white hover:bg-white/20"
      >
        {copied ? "Copied!" : "Copy"}
      </button>
      <SyntaxHighlighter language="c" style={oneDark} showLineNumbers>
        {code}
      </SyntaxHighlighter>
    </div>
  );
}

export default function TrafficlightProject() {
  return (
    <section className="p-4">
      <h3 className="mb-2 text-xl font-bold">Temperature Sensor Server and Client - Microcontroller Interfacing - Lab 7</h3>
      <p className="mb-4">Grayson Smith and Mason Crenshaw</p>

      <h4 className="mb-2 text-lg font-semibold">Abstract</h4>
      <p className="mb-4">
        In this lab, we worked on combining hardware, including a DHT22 sensor, a digital display, and two ESP32s, to communicate humidity and temperature across two separate ESP32 microcontrollers.
      </p>

      <h4 className="mb-2 text-lg font-semibold">Objective</h4>
      <p className="mb-4">
        The purpose of this lab is to understand server and client communication. To do this we created a web server that can broadcast the current temperature using the ESP32 and a DHT22 temperature and humidity sensor. The temperature is read by another ESP32 acting as a web client and displayed using an OLED module.
      </p>

      <h4 className="mb-2 text-lg font-semibold">Experimental Procedures</h4>
      <p className="mb-4">
        The hardware components used were a 0.96-inch OLED display, two ESP32 microcontrollers, a DHT22 temperature and humidity sensor, two breadboards, and jumper wires. These components were chosen because they were defined in the instructions and provided to us. The same pin connections were used from Lab 6. The instructions call for a 10K ohm resistor that we chose not to use. Each component was connected to ground and 5 volts. Then, the GPIO4 and GPIO5 pins of the EPS32 were connected to the SDA and SCK pins of the display, respectively. A jumper wire was then run from the GPIO14 pin into the data pin of the DHT22 sensor.
      </p>

      <p className="mb-4">
        The image below on the left shows the circuit diagram for the OLED Client ESP32. The image below on the right shows the circuit diagram for the Temperature Sensor Server ESP32.
      </p>

      <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-3">
        <img src={diagram1} alt="LEDs Off" className="object-cover" />
        <img src={diagram2} alt="LEDs On" className="object-cover" />
      </div>

      <h4 className="mb-2 text-lg font-semibold">Results</h4>
      <p className="mb-4">
        The final results yielded a working circuit that communicated humidity (%) and temperature (°F) to a separate circuit that displayed the values on a digital display. 
      </p>

      <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-3">
        <img src={circuit} alt="Circuit Schematic" className="object-cover" />
      </div>

      <h4 className="mb-2 text-lg font-semibold">Challenges Faced</h4>
      <p>
        The provided circuit diagram did not match our pins exactly, so we had to modify where we made our connections. Once this was done, the code worked perfectly. Another issue we had was that our code displayed temperature in Celsius, so we added an equation in the code that converted to Fahrenheit. This made it possible to compare the temperature value from our display to the value on the thermometer of the room.
      </p>
     

      <h4 className="mb-2 text-lg font-semibold">Client Device Code</h4>

      <CodeBlock
        code={`#include <WiFi.h> 
#include <HTTPClient.h> 
#include <Wire.h> 
#include <Adafruit_GFX.h> 
#include <Adafruit_SSD1306.h> 

const char* ssid = "ESP32-Access-Point-G&M"; 
const char* password = "123456789"; 

//Your IP address or domain name with URL path 
const char* serverNameTemp = "http://192.168.4.1/temperature"; 
const char* serverNameHumi = "http://192.168.4.1/humidity"; 

#define SCREEN_WIDTH 128 // OLED display width, in pixels 
#define SCREEN_HEIGHT 64 // OLED display height, in pixels 
 
// Declaration for an SSD1306 display connected to I2C (SDA, SCL pins) 
#define OLED_RESET     4 // Reset pin # (or -1 if sharing Arduino reset pin) 
Adafruit_SSD1306 display(SCREEN_WIDTH, SCREEN_HEIGHT, &Wire, OLED_RESET); 

String temperature; 
String humidity; 

unsigned long previousMillis = 0; 
const long interval = 5000;  
 
void setup() { 
  Serial.begin(115200); 
   
  // Address 0x3C for 128x64, you might need to change this value (use an I2C scanner) 
  if(!display.begin(SSD1306_SWITCHCAPVCC, 0x3C)) { 
    Serial.println(F("SSD1306 allocation failed")); 
    for(;;); // Don't proceed, loop forever 
  } 
  display.clearDisplay(); 
  display.setTextColor(WHITE); 
   
  WiFi.begin(ssid, password); 
  Serial.println("Connecting"); 
  while(WiFi.status() != WL_CONNECTED) {  
    delay(500); 
    Serial.print("."); 
  } 
  Serial.println(""); 
  Serial.print("Connected to WiFi network with IP Address: "); 
  Serial.println(WiFi.localIP()); 
} 

void loop() { 
  unsigned long currentMillis = millis(); 
  if(currentMillis - previousMillis >= interval) {
    // Check WiFi connection status 
    if(WiFi.status()== WL_CONNECTED ){  
      temperature = httpGETRequest(serverNameTemp); 
      humidity = httpGETRequest(serverNameHumi); 
      Serial.println("Temperature: " + temperature + " *C - Humidity: " + humidity + " %"); 
      display.clearDisplay(); 

      // display temperature 
      display.setTextSize(2); 
      display.setTextColor(WHITE); 
      display.setCursor(0,0); 
      display.print("T: "); 
      display.print(temperature); 
      display.print(" "); 
      display.setTextSize(1); 
      display.cp437(true); 
      display.write(248); 
      display.setTextSize(2); 
      display.print("F"); 

      // display humidity 
      display.setTextSize(2); 
      display.setCursor(0, 25); 
      display.print("H: "); 
      display.print(humidity); 
      display.print(" %"); 
      display.display(); 
       
      // save the last HTTP GET Request 
      previousMillis = currentMillis; 
    } 
    else { 
      Serial.println("WiFi Disconnected"); 
    } 
  } 
} 
String httpGETRequest(const char* serverName) { 
  WiFiClient client; 
  HTTPClient http; 

  // Your Domain name with URL path or IP address with path 
  http.begin(client, serverName); 

  // Send HTTP POST request 
  int httpResponseCode = http.GET(); 
  String payload = "--";  

  if (httpResponseCode>0) { 
    Serial.print("HTTP Response code: "); 
    Serial.println(httpResponseCode); 
    payload = http.getString(); 
  } 
  else { 
    Serial.print("Error code: "); 
    Serial.println(httpResponseCode); 
  } 

  // Free resources 
  http.end(); 
  return payload; 
}`}
                />

       <h4 className="mb-2 text-lg font-semibold">Server Device Code</h4>

      <CodeBlock
        code={`#include "WiFi.h" 
#include "ESPAsyncWebServer.h" 
#include <Wire.h> 
#include <Adafruit_Sensor.h> 
#include <DHT.h> 

#define DHTPIN 14     // Digital pin connected to the DHT sensor 
#define DHTTYPE    DHT22     // DHT 22 (AM2302) 

// Set your access point network credentials 
const char* ssid = "ESP32-Access-Point-G&M"; 
const char* password = "123456789"; 

// Create a DHT Sensor Object
DHT dht(DHTPIN, DHTTYPE); 

// Create AsyncWebServer object on port 80 
AsyncWebServer server(80); 

String readTemp() { 
  return String((9.0/5.0)*dht.readTemperature()+32); 
} 

String readHumi() { 
  return String(dht.readHumidity()); 
} 

void setup(){ 

  // Serial port for debugging purposes 
  Serial.begin(115200); 
  Serial.println(); 

  // Setting the ESP as an access point 
  Serial.print("Setting AP (Access Point)…"); 

  // Remove the password parameter, if you want the AP (Access Point) to be open 
  WiFi.softAP(ssid, password); 

  IPAddress IP = WiFi.softAPIP(); 
  Serial.print("AP IP address: "); 
  Serial.println(IP); 

  server.on("/temperature", HTTP_GET, [](AsyncWebServerRequest *request){ 
    request->send(200, "text/plain", readTemp().c_str()); 
  }); 

  server.on("/humidity", HTTP_GET, [](AsyncWebServerRequest *request){ 
    request->send(200, "text/plain", readHumi().c_str()); 
  }); 

  // default settings 
  dht.begin(); 

  // Start server 
  server.begin(); 
} 

void loop() { 

}`}
                />
    </section>
  );
}

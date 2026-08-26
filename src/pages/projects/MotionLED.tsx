import { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

import diagram from "@/assets/images/MotionLED/motion_circuit.png";
import esp32 from "@/assets/images/MotionLED/motionLED.png";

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
      <h3 className="mb-2 text-xl font-bold">Web Server LEDs - Microcontroller Interfacing - Lab 2</h3>
      <p className="mb-4">Grayson Smith and Mason Crenshaw</p>

      <h4 className="mb-2 text-lg font-semibold">Abstract</h4>
      <p className="mb-4">
        This lab demonstrates the use of sensors to trigger interrupts on the ESP32 microcontroller. The goal is to gain a deeper understanding of how interrupts are used in microcontrollers.
      </p>

      <h4 className="mb-2 text-lg font-semibold">Objective</h4>
      <p className="mb-4">
        The purpose of this lab was to implement a motion triggered LED using interrupts. To do this, we used an ESP32, a HiLetgo Pyroelectric Sensor, an LED, and a 330Ω resistor. The ESP32 was programmed using the Arduino IDE.
      </p>

      <h4 className="mb-2 text-lg font-semibold">Experimental Procedures</h4>
      <p className="mb-4">
        Our first step involved building the circuit. We connected a pull-down resistor to the cathode of a green LED. The LED requires between 2.8v and 3.3v with at a maximum recommended current of 20mA. Since the ESP32 pins have a digital write voltage of 3.3v, we chose a 330Ω resistor to limit the current to 10mA, safely under the maximum 20mA. The anode of the LED was connected to GPIO pin 26. Next, we connected the ground and voltage supply pins of the motion sensor to the ESP32’s ground and 3.3v pins respectively. Then we connected the data pin of the motion sensor to GPIO pin 27. Once the circuit was complete, we implemented a program to turn on the LED when motion was detected using the Arduino IDE. The program has an interrupt attached to the motion detector on GPIO pin 27. The interrupt sets GPIO pin 26 high, powering the LED, until 5 seconds after the most recent detection. The program also writes “MOTION DETECTED!!!” when the interrupt is triggered and “Motion stopped...” after 5 seconds have passed.
      </p>

      {/* Code Section in Multiple Snippets */}
      <h4 className="mb-2 text-lg font-semibold">Code</h4>

      <CodeBlock
        code={`#include <WiFi.h>
#include <WebServer.h>

// Replace with your network credentials
const char* ssid = "Gray_Phone";
const char* password = "Password";

// Assign output variables to GPIO pins
const int output26 = 26;
const int output27 = 27;
String output26State = "off";
String output27State = "off";

// Create a web server object
WebServer server(80);

// Function to handle turning GPIO 26 on
void handleGPIO26On() {
output26State = "on";
digitalWrite(output26, HIGH);
handleRoot();
}

// Function to handle turning GPIO 26 off
void handleGPIO26Off() {
output26State = "off";
digitalWrite(output26, LOW);
handleRoot();
}

// Function to handle turning GPIO 27 on
void handleGPIO27On() {
output27State = "on";
digitalWrite(output27, HIGH);
handleRoot();
}

// Function to handle turning GPIO 27 off
void handleGPIO27Off() {
output27State = "off";
digitalWrite(output27, LOW);
handleRoot();
}

// Function to handle the root URL and show the current states
void handleRoot() {
String html = "<!DOCTYPE html><html><head><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">";
html += "<link rel=\"icon\" href=\"data:,\">";
html += "<style>html { font-family: Helvetica; display: inline-block; margin: 0px auto; text-align: center;}";
html += ".button { background-color: #4CAF50; border: none; color: white; padding: 16px 40px; text-decoration: none; font-size: 30px; margin: 2px; cursor: pointer;}";
html += ".button2 { background-color: #555555; }</style></head>";
html += "<body><h1>ESP32 Web Server</h1>";

// Display GPIO 26 controls
html += "<p>GPIO 26 - State " + output26State + "</p>";
if (output26State == "off") {
    html += "<p><a href=\"/26/on\"><button class=\"button\">ON</button></a></p>";
} else {
    html += "<p><a href=\"/26/off\"><button class=\"button button2\">OFF</button></a></p>";
}

// Display GPIO 27 controls
html += "<p>GPIO 27 - State " + output27State + "</p>";
if (output27State == "off") {
    html += "<p><a href=\"/27/on\"><button class=\"button\">ON</button></a></p>";
} else {
    html += "<p><a href=\"/27/off\"><button class=\"button button2\">OFF</button></a></p>";
}

html += "</body></html>";
server.send(200, "text/html", html);
}

void setup() {
Serial.begin(115200);

// Initialize the output variables as outputs
pinMode(output26, OUTPUT);
pinMode(output27, OUTPUT);
// Set outputs to LOW
digitalWrite(output26, LOW);
digitalWrite(output27, LOW);

// Connect to Wi-Fi network
Serial.print("Connecting to ");
Serial.println(ssid);
WiFi.begin(ssid, password);
while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
}
Serial.println("");
Serial.println("WiFi connected.");
Serial.println("IP address: ");
Serial.println(WiFi.localIP());

// Set up the web server to handle different routes
server.on("/", handleRoot);
server.on("/26/on", handleGPIO26On);
server.on("/26/off", handleGPIO26Off);
server.on("/27/on", handleGPIO27On);
server.on("/27/off", handleGPIO27Off);

// Start the web server
server.begin();
Serial.println("HTTP server started");
}

void loop() {
// Handle incoming client requests
server.handleClient();
}`}
      />

      {/* Reference your images. Replace src with actual paths */}
      <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-3">
        <img src={diagram} alt="Circuit Schematic" className="object-cover" />
      </div>

      <h4 className="mb-2 text-lg font-semibold">Results</h4>
      <p className="mb-4">
        The LED was activated once motion was detected. We set the LED to be active for five seconds so we could more easily test if LED would turn off after motion stopped.
      </p>

      <p className="mb-4">
        The image below shows the LED being activated after we waved our hand over the sensor.
      </p>

      <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-3">
        <img src={esp32} alt="esp32-circuit" className="object-cover" />
      </div>


      <h4 className="mb-2 text-lg font-semibold">Challenges Faced</h4>
      <p>
        It was difficult to tell if the code was working properly because we originally set the turn off time to 20 seconds. We felt that this was too long for the waiting period, so we modified the code so that the LED would turn off after 5 seconds once detecting motion. We faced minimal challenges throughout this lab and were able to complete it with minimal resistance.
      </p>
    </section>
  );
}

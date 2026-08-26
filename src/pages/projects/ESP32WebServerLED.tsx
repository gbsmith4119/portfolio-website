import { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

import diagram from "@/assets/images/WebLED/circuit_diagram.png";
import led_off from "@/assets/images/WebLED/LED_off.png";
import led_on from "@/assets/images/WebLED/LED_on.png";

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
      <h3 className="mb-2 text-xl font-bold">Web Server LEDs - Microcontroller Interfacing - Lab 3</h3>
      <p className="mb-4">Grayson Smith and Mason Crenshaw</p>

      <h4 className="mb-2 text-lg font-semibold">Abstract</h4>
      <p className="mb-4">
        In this lab we experimented with ESP32 web servers. We used the web servers to allow the toggling of two LEDs.
      </p>

      <h4 className="mb-2 text-lg font-semibold">Objective</h4>
      <p className="mb-4">
        The purpose of this lab was to learn how the ESP32's WIFI capabilities can be utilized. To do this we aimed to create and run a web server that can toggle two LEDs.
      </p>

      <h4 className="mb-2 text-lg font-semibold">Experimental Procedures</h4>
      <p className="mb-4">
        To set up the experiment, we first built the circuit on a breadboard. We connected one side of a 470Ω resistor to an ESP32’s GPIO pin 26 and the other side to the anode of a green LED. Then we connected another 470Ω resistor to GPIO pin 27 and the anode of a blue LED. Both of the LED cathodes were connected to the ground pin of the ESP32. After building the circuit we implemented a program through the Arduino IDE. The program hosts a webserver with two buttons which allow for remote control of the LEDs. Clicking a button will toggle the corresponding LED.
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
        We were able to activate and deactivate two different LEDs by using a web server hosted on the ESP32. Once the hardware was assembled, we followed the instructions provided to us and were able to connect the ESP32 to our personal hotspot in order to connect the board to our device through WIFI and blink the LEDs. 
      </p>

      <p className="mb-4">
        The image below on the left shows the web interface and the LEDs before they are toggled on. The image on the right shows the interface and LEDs after being toggled.
      </p>

      <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-3">
        <img src={led_off} alt="LEDs Off" className="object-cover" />
        <img src={led_on} alt="LEDs On" className="object-cover" />
      </div>


      <h4 className="mb-2 text-lg font-semibold">Challenges Faced</h4>
      <p>
        One of the challenges that we faced was being unable to connect to the Wi-fi network. The issue was caused by an apostrophe in the network's SSID. Once removed, we were able to successfully connect and toggle the LEDs.
      </p>
    </section>
  );
}

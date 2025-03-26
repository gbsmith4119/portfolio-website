import { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

import Wiring from "@/pages/projects/TrafficlightProject/Wiring.png";
import Board from "@/pages/projects/TrafficlightProject/Board.jpg";
import BoardAbove from "@/pages/projects/TrafficlightProject/BoardAbove.jpg";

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
      <h2 className="mb-2 text-xl font-bold">LAB 6 - ENEE 211</h2>
      <p className="mb-4">Grayson Smith and Gabrielle Rodriguez</p>

      <h3 className="mb-2 text-lg font-semibold">Abstract</h3>
      <p className="mb-4">
        Using the PIC32MX150F128D, MPLAB X IDE, PICkit debugger, three LEDs, and
        a 10kΩ resistor, we simulated a stop light embedded system.
      </p>

      <h3 className="mb-2 text-lg font-semibold">Objective</h3>
      <p className="mb-4">
        Design a stop light using programming and circuit knowledge. The system
        should cycle between red, yellow, and green lights on a breadboard.
      </p>

      <h3 className="mb-2 text-lg font-semibold">Process</h3>
      <p className="mb-4">
        We began by picking three adjacent digital pins on the PIC32 (pins 36,
        37, and 38) to drive each LED’s anode. The LEDs share a common pull-down
        resistor (10kΩ) connected to ground. We also placed a button on pin 33,
        which can trigger an interrupt to switch states. After building the
        circuit, we wrote C code in MPLAB X, flashed it via PICkit, and verified
        the stop light sequence (red → yellow → green).
      </p>

      {/* Code Section in Multiple Snippets */}
      <h3 className="mb-2 text-lg font-semibold">Code</h3>

      <CodeBlock
        code={`#pragma config FWDTEN = OFF      // Disable Watchdog Timer
#pragma config JTAGEN = OFF      // Disable JTAG
#pragma config ICESEL = ICS_PGx2 // ICE/ICD Comm Channel

#include <stdio.h>
#include <stdlib.h>
#include <xc.h>
#include <sys/attribs.h>`}
      />

      <CodeBlock
        code={`#define Red_Light PORTBbits.RB6     // Pin 36
#define Yellow_Light PORTBbits.RB7  // Pin 37
#define Green_Light PORTBbits.RB8   // Pin 38
#define Button PORTCbits.RC4        // Pin 33

int state = 0;`}
      />

      <CodeBlock
        code={`void setup() {
    ANSELB = 0x0000;        
    ANSELC = 0x0000;        
    TRISBbits.TRISB6 = 0;   
    TRISBbits.TRISB7 = 0;   
    TRISBbits.TRISB8 = 0;   
    TRISCbits.TRISC4 = 1;

    INT1Rbits.INT1R = 0b0111; // Interrupt on Button pin
    PORTB = 0; // Initialize LEDs off
}`}
      />

      <CodeBlock
        code={`// Interrupt Service Routine
void __attribute__((vector(7), interrupt(ipl7srs), nomips16)) somethinConnect() {
    if (IFS0bits.INT1IF) {
        state++;
        if (state == 3) {
            state = 0;
        }
        IFS0bits.INT1IF = 0; // Clear Interrupt Flag
    }
}`}
      />

      <CodeBlock
        code={`#define _XTAL_FREQ 400000
#define TICK_PER_MS (_XTAL_FREQ/2/1000)

void delay(uint32_t ms) {
    uint32_t start = _CP0_GET_COUNT();
    uint32_t duration = TICK_PER_MS * ms;
    while((_CP0_GET_COUNT() - start) < duration);
}

void loop() {
    switch (state) {
        case 0:
            Red_Light = 1; Yellow_Light = 0; Green_Light = 0;
            delay(10000); // 10s
            state = 2;
            break;
        case 1:
            Red_Light = 0; Yellow_Light = 1; Green_Light = 0;
            delay(10000);
            state = 0;
            break;
        case 2:
            Red_Light = 0; Yellow_Light = 0; Green_Light = 1;
            delay(10000);
            state = 0;
            break;
    }
}

int main(int argc, char** argv) {
    setup();
    while (1) {
        loop();
    }
    return (EXIT_SUCCESS);
}`}
      />

      <h3 className="mb-2 text-lg font-semibold">Circuit Diagram</h3>
      <p className="mb-4">
        The schematic below shows three LEDs connected to pins 36, 37, and 38
        (through a 10kΩ pull-down resistor to ground) and a push button
        connected to pin 33.
      </p>

      {/* Reference your images. Replace src with actual paths */}
      <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-3">
        <img src={Wiring} alt="Circuit Schematic" className="object-cover" />
        <img src={Board} alt="Breadboard Angle" className="object-cover" />
        <img src={BoardAbove} alt="Breadboard Front" className="object-cover" />
      </div>

      <h3 className="mb-2 text-lg font-semibold">Results</h3>
      <p className="mb-4">
        The traffic light cycles through red, yellow, and green states one at a
        time, with no overlap or “off” gap. The button interrupt can also move
        it between states. This successfully simulates a basic stop light
        system.
      </p>

      <h3 className="mb-2 text-lg font-semibold">Challenges Faced</h3>
      <p>
        We encountered syntax errors (missing semicolons, wrong interrupt flags)
        and an incorrect state transition causing only two lights to toggle. By
        consulting the PIC32 datasheet and carefully debugging, we resolved
        these issues.
      </p>
    </section>
  );
}

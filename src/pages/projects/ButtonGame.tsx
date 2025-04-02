import { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

import ButtonGame from "@/assets/images/ButtonGameCircuit.png"
import SegDisplayPins from "@/assets/images/ButtonMashing/7SegDisplayPins.png";
import SegLogic from "@/assets/images/ButtonMashing/7SegLogic.png";
import SegTruthTable from "@/assets/images/ButtonMashing/7SegTruthTable.png";
import Bin2BCD from "@/assets/images/ButtonMashing/Bin2BCD.png";
import Count from "@/assets/images/ButtonMashing/Count.png";
import Timer from "@/assets/images/ButtonMashing/Timer.png";
import UI from "@/assets/images/ButtonMashing/UI.png";


// A simple CodeBlock component that allows code copying
function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => {
          navigator.clipboard.writeText(code);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        }}
        className="absolute top-2 right-2 z-10 rounded bg-white/10 px-2 py-1 text-sm text-white hover:bg-white/20"
      >
        {copied ? "Copied!" : "Copy"}
      </button>
      <SyntaxHighlighter language="python" style={oneDark} showLineNumbers>
        {code}
      </SyntaxHighlighter>
    </div>
  );
}

export default function ButtonMashingGame() {
  return (
    <section className="p-4">
      <h3 className="mb-2 text-xl font-bold">Button Mashing Game</h3>
      <p className="mb-4">
        A logism circuit design for a button mashing game where a user competes to press
        their button more times than the other user.
      </p>

      {/* Main Section */}
      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <h4 className="mb-1 text-lg font-semibold">Main Circuit</h4>
          <p>
            The main circuit consists of 5 subcircuits which control the user input, timers,
            counters, data manipulation, and the 7 segment displays. After each button press,
            the value stored in an asynchronous count register is increased by 1. The binary
            values stored in each of these registers is then converted into binary coded
            decimal and converted again into the signals needed to display each digit on a
            7 segment display. Running in parallel to this process is a timer register which
            counts down from 30. This counter follows the same sequence as the button presses
            going from binary to binary coded decimal to the 7 segment displays. There are two
            conditions in which the game will stop. Either one player reaches the maximum score
            of 200 button presses or the timer reaches 0. Upon either condition a LED light is
            illuminated to indicate a winner and all values are reset to their initial state.
          </p>
        </div>
        <div>
          <img src={ButtonGame} className="w-full h-auto rounded-lg border-4 border-black" />
        </div>
      </div>

      {/* Count Register Section */}
      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <h4 className="mb-1 text-lg font-semibold">Count Register Subcircuit</h4>
          <p>
            The count register subcircuit is a MOD-200 asynchronous count register.
            Both flip flop inputs J and K are set to logic 1 so that they toggle on a clock pulse.
            The first flip flop has its clock input connected to the button output while each
            subsequent flip flop has it's clock connected to the previous flip flop's inverted output.
            An AND gate connected to the flip flops containing bits 3, 6, and 7 sets the maximum value
            of 200. If this value is reached the gate sets win condition bit for this player to logic 1.
          </p>
        </div>
        <div>
          <img src={Count} className="w-full h-auto rounded-lg border-4 border-black" />
        </div>
      </div>

      {/* Timer Register Section */}
      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <h4 className="mb-1 text-lg font-semibold">Timer Register Subcircuit</h4>
          <p>
            This subcircuit is a MOD-30 synchronous count register. The AND gates above the
            flip flops control the synchronous count logic. The AND gate to the left of the
            flip flops controls the enable logic and the AND gate on the right side controls
            the win condition logic.
          </p>
        </div>
        <div>
          <img src={Timer} className="w-full h-auto rounded-lg border-4 border-black" />
        </div>
      </div>

      {/* UI Section */}
      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <h4 className="mb-1 text-lg font-semibold">User Interface Subcircuit</h4>
          <p>
            The user interface subcircuit consists of 8 Seven Segment Displays which show each player’s score as
            well as the time remaining. One button input in the center starts the game. Then the buttons on either
            side are pressed to increase that players score.
          </p>
        </div>
        <div>
          <img src={UI} className="w-full h-auto rounded-lg border-4 border-black" />
        </div>
      </div>

      {/* Binary to BCD Section */}
      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <h4 className="mb-1 text-lg font-semibold">Binary to BCD Subcircuit</h4>
          <p>
            This subcircuit models the Double Dabble algorithm to covert binary numbers into binary coded decimal
            numbers. This simplifies the 7 segment display logic and allows for less components per display.
          </p>
        </div>
        <div>
          <img src={Bin2BCD} className="w-full h-auto rounded-lg border-4 border-black" />
        </div>
      </div>

      {/* 7 Segment Display Section */}
      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <h4 className="mb-1 text-lg font-semibold">7 Segment Display Logic Subcircuit</h4>
          <p>
            The 7 segment display has 8 pins which each control 1 light on the display. The logic subcircuit has been
            simplified by the truth table below so that each pin only goes high when it is used to make the BCD digit
            on the display.
          </p>
        </div>
        <div>
          <img src={SegLogic} className="w-full h-auto rounded-lg border-4 border-black" />
        </div>
      </div>

    </section>
  );
}

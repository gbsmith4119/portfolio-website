import { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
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

export default function LogicProject() {
  return (
    <section className="p-4">
      <h3 className="mb-2 text-xl font-bold">Arduino Music Box</h3>
      <p className="mb-4">
        An Arduino based music box that uses a PWM signal to drive speakers that play audio 
        from an SD card.
      </p>

      {/* Problem Section */}
      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <h4 className="mb-1 text-lg font-semibold">Inspiration</h4>
          <p>
            While christmas shopping for my girlfriend I found a music box which played a song 
            from La La Land, one of her favorite movies. It seemed like the perfect gift until I 
            realized the specific song it played was her least favorite from the movie. I continued 
            shopping around but never found one with her favorite song from La La Land.
          </p>
        </div>
        <div>
          <CodeBlock
            code={``}
          />
        </div>
      </div>

      {/* Solution Section */}
      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <h4 className="mb-1 text-lg font-semibold">Solution</h4>
          <p>
            Taking matters into my own hands I decided to create a digital music box 
            that could be loaded with all of her favorite songs. I integrated an Arduino 
            Uno R3, speakers, and an SD card module to read songs from an SD card and translate 
            them to a PWM signal. I designed a case for the components in solidworks and used 
            my 3D printer to bring the designs to life. The last thing it needed was a fresh coat
            of paint which I knew she would love to paint herself. I gifted her the music box as well as 
            some acrylic paint and we completed the project together.
          </p>
        </div>
        <div>
          <CodeBlock
            code={``}
          />
        </div>
      </div>

      {/* Approach Section */}
      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <h4 className="mb-1 text-lg font-semibold">Arduino Code</h4>
          <p>
            The code uses the TMRpcm and SPI libraries to assist with PWM signal generation and SD card 
            communication. After setting up all values, the main loop sets the speaker pin low if no audio is playing.
            Upon a button press an interrupt it triggered which prompts the TMRpcm object 'sound' to play the next song 
            on the SD card.
          </p>
        </div>
        <div>
          <CodeBlock
            code={`#include <TMRpcm.h>
#include <SPI.h>

#define SD_ChipSelectPin 4
#define button 2

TMRpcm sound;                     // TMRpcm object

int curr_song = 5;
int debounce = 500;
long last_updated = 0;
long curr_time;

void button_ISR() {
  
  curr_time = millis();

  if ((curr_time - last_updated) > debounce)
  {
    sound.stopPlayback();

    curr_song += -1;
    switch (curr_song)
    {
      case 0:
        curr_song = 4;
        sound.play("04.wav");
        break;

      case 1:
        sound.play("01.wav");
        break;
      
      case 2:
        sound.play("02.wav");
        break;
      
      case 3:
        sound.play("03.wav");
        break;
      
      case 4:
        sound.play("04.wav");
        break;
    }

    Serial.println("Playing Song");
    Serial.println(curr_song);
  }

  last_updated = curr_time;
}


void setup() {
  // Setup Interupt ======================================
  pinMode(button, INPUT_PULLUP);
  attachInterrupt(0, button_ISR, FALLING);
  // -----------------------------------------------------  

  // Serial Communication ================================
  Serial.begin(9600);
  Serial.print("Powered On!!");
  // -----------------------------------------------------

  // SD Card Reader Setup ================================
  pinMode(SD_ChipSelectPin, OUTPUT);
  Serial.print("Initializing SD Card Reader...");
  if (!SD.begin(SD_ChipSelectPin)) 
  {
    Serial.println("Initialization Failed! :(");
    return;
  }
  else
  {
    Serial.println("Successfully Initialized!!");
  }
  // -----------------------------------------------------

  // Sound Setup =========================================
  pinMode(9, OUTPUT);
  sound.speakerPin = 9;

  sound.quality(1);               // 0 or 1   -- 1 = 2x oversampling
  sound.setVolume(5);             // 0 to 7 for volume level
  // -----------------------------------------------------
}

void loop() {
  
  delay(5);
  if(!sound.isPlaying())
  {
    digitalWrite(sound.speakerPin, LOW);
  }
}`}
          />
        </div>
      </div>

      {/* Object Section */}
      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <h4 className="mb-1 text-lg font-semibold">Demonstration</h4>
          <p>
            
          </p>
        </div>
        <div>
          <CodeBlock
            code={``}
          />
        </div>
      </div>
    </section>
  );
}

interface ProjectInfo {
  name: string;
  path: string;
  image: string;
  component: string;
  description: string;
}

import TruthTableImg from "@/assets/images/TruthTable.png"; // Make sure to replace with the actual path to your image
import SolidworksProjectsImg from "@/assets/images/Solidworks.png"; // Replace with the actual path to your image
import TrafficlightProjectImg from "@/assets/images/Board.jpg"; // Replace with the actual path to your image
import ButtonGameImg from "@/assets/images/ButtonGameCircuit.png"
import RaindropSimulatorImg from "@/assets/images/MATLABsim.png"
import MusicBoxImg from "@/assets/images/MusicBox.png"
<<<<<<< HEAD
<<<<<<< Updated upstream
=======
import NeuralNetworkImg from "@/assets/images/NeuralNetwork/3Blue1Brown_NeuralNetwork_IMG.png"
>>>>>>> Stashed changes
=======
import NeuralNetworkImg from "@/assets/images/NeuralNetwork/3Blue1Brown_NeuralNetwork_IMG.png"
import ESP32WebServerImg from "@/assets/images/WebLED/ESP32_Circuit.jpg"
import MotionLEDImg from "@/assets/images/MotionLED/motionLED.png"
import TempServer from "@/assets/images/TempSensorServer/Hardware.jpeg"
>>>>>>> 3b479a7a84d1a465d4ef3eeb7daa8ba868315c2e

export const projectList: ProjectInfo[] = [
  {
    name: "Temperature Sensor Server",
    path: "temp-server",
    image: TempServer,
    component: "ESP32TempSensorServer",
    description:
      "An ESP32 server that sends temperature sensor information to a client device.",
  },
  {
    name: "Arduino Music Box",
    path: "music-box",
    image: MusicBoxImg,
    component: "ArduinoMusicBox",
    description:
      "An Arduino based music box that uses a PWM signal to drive speakers that play audio from an SD card.",
  },
  {
    name: "Python Neural Network",
    path: "neural-network",
    image: NeuralNetworkImg,
    component: "NeuralNetwork",
    description:
      "A neural network capable of classifying handwritten numbers.",
  },
  {
    name: "Motion Activated LED",
    path: "motion-led",
    image: MotionLEDImg,
    component: "MotionLED",
    description:
      "An ESP32 microcontroller that turns on an LED when motion is detected.",
  },
  {
    name: "Web Server Controlled LEDs",
    path: "web-led",
    image: ESP32WebServerImg,
    component: "ESP32WebServerLED",
    description:
      "A web server running on an ESP32 microcontroller that can control LEDs.",
  },
  {
    name: "Truth Table Generator",
    path: "truth-table",
    image: TruthTableImg,
    component: "LogicProject",
    description:
      "A Python-based tool that automates the creation of truth tables for logical expressions, eliminating the exponential headache of manual table generation.",
  },
  {
    name: "Solidworks Projects",
    path: "solidworks",
    image: SolidworksProjectsImg,
    component: "SolidworksProjects",
    description:
      "A collection of SolidWorks projects showcasing design and engineering skills.",
  },
  {
    name: "Trafficlight Simulation",
    path: "stoplight",
    image: TrafficlightProjectImg,
    component: "TrafficlightProject",
    description:
      "A C-based project that simulates a traffic light system, demonstrating embedded systems design and implementation.",
  },
  {
    name: "Button Mashing Game",
    path: "button-game",
    image: ButtonGameImg,
    component: "ButtonGame",
    description:
      "A Logism circuit design for a button mashing game where a user competes to press their button more times than the other user.",
  },
  {
    name: "MATLAB Raindrop Simulator",
    path: "raindrop",
    image: RaindropSimulatorImg,
    component: "MATLABRaindropSimulator",
    description:
      "A MATLAB project that simulates raindrops falling on a car windshield.",
  },
];

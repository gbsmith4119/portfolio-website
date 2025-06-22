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
import NeuralNetworkImg from "@/assets/images/NeuralNetwork/3Blue1Brown_NeuralNetwork_IMG.png"

export const projectList: ProjectInfo[] = [
  {
    name: "Python Neural Network",
    path: "neural-network",
    image: NeuralNetworkImg,
    component: "NeuralNetwork",
    description:
      "A neural network capable of classifying handwritten numbers.",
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
    name: "Arduino Music Box",
    path: "music-box",
    image: MusicBoxImg,
    component: "ArduinoMusicBox",
    description:
      "An Arduino based music box that uses a PWM signal to drive speakers that play audio from an SD card.",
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

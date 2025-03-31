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


export const projectList: ProjectInfo[] = [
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
];

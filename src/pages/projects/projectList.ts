interface ProjectInfo {
  name: string;
  path: string;
  image: string;
  component: string;
  description: string;
}

export const projectList: ProjectInfo[] = [
  {
    name: "Logic Project",
    path: "logic",
    image: "@/assets/images/Mountain2.jpg",
    component: "LogicProject/LogicProject",
    description:
      "A Python-based tool that automates the creation of truth tables for logical expressions, eliminating the exponential headache of manual table generation.",
  },
  {
    name: "Solidwork Projects",
    path: "solidworks",
    image: "@/assets/images/Mountain.jpg",
    component: "SolidworksProjects/SolidworksProjects",
    description:
      "A collection of SolidWorks projects showcasing design and engineering skills.",
  },
  {
    name: "Trafficlight Project",
    path: "stoplight",
    image: "@/assets/images/Mountain2.jpg",
    component: "TrafficlightProject/TrafficlightProject",
    description:
      "A Python-based project that simulates a traffic light system, demonstrating control flow and state management.",
  },
];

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
    component: "LogicProject",
    description:
      "A Python-based tool that automates the creation of truth tables for logical expressions, eliminating the exponential headache of manual table generation.",
  },
  {
    name: "Solidworks Projects",
    path: "solidworks",
    image: "@/assets/images/Mountain.jpg",
    component: "SolidworksProjects",
    description:
      "A collection of SolidWorks projects showcasing design and engineering skills.",
  },
  {
    name: "Trafficlight Project",
    path: "stoplight",
    image: "@/assets/images/Mountain2.jpg",
    component: "TrafficlightProject",
    description:
      "A C-based project that simulates a traffic light system, demonstrating embedded systems design and implementation.",
  },
];

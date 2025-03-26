import { useState } from "react";

const Tabs = [
  { name: "Project 1", component: <Project1 /> },
  { name: "Project 2", component: <Project2 /> },
];

export default function SolidworksProjects() {
  const [currentTab, setCurrentTab] = useState(Tabs[0]);
  return (
    <>
      <h1>Solidworks Projects</h1>
      {/* Tabs for different projects */}
      <div className="mb-4 flex space-x-2">
        {Tabs.map((tab) => (
          <button
            key={tab.name}
            className={`rounded px-4 py-2 ${
              currentTab === tab ? "bg-blue-500 text-white" : "bg-gray-400"
            }`}
            onClick={() => setCurrentTab(tab)}
          >
            {tab.name}
          </button>
        ))}
      </div>
      {/* Render the current tab's component */}
      {currentTab.component}
    </>
  );
}

function Project1() {
  return (
    <div>
      <h2 className="text-2xl font-bold">Project 1</h2>
      <p>This project is about...</p>
    </div>
  );
}

function Project2() {
  return (
    <div>
      <h2 className="text-2xl font-bold">Project 2</h2>
      <p>This project is about...</p>
    </div>
  );
}

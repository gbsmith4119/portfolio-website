import { Link, Outlet, useParams } from "react-router-dom";
import { Suspense, lazy } from "react";
import { projectList } from "./projectList";

const ProjectDetail = () => {
  const { projectName } = useParams();
  const project = projectList.find((p) => p.path === projectName);

  if (!project) return <div>Project not found</div>;

  const Component = lazy(() => import(`./${project.component}`));

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Link to="/projects">← Back to projects</Link>
      <Component />
    </Suspense>
  );
};

const ProjectShell = () => (
  <>
    <div className="mx-auto mt-20 mb-10 max-w-6xl px-6 md:px-20">
      <Outlet /> {/* Will render either <Projects /> or <ProjectDetail /> */}
    </div>
  </>
);

// Export layout and dynamic loader
ProjectShell.ProjectDetail = ProjectDetail;
export default ProjectShell;

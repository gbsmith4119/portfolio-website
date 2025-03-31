import { Link, Outlet, useParams } from "react-router-dom";
import { Suspense, lazy } from "react";
import { projectList } from "./projects/projectList";

const ProjectDetail = () => {
  const { projectName } = useParams();
  const project = projectList.find((p) => p.path === projectName);

  if (!project) return <div>Project not found</div>;

  const Component = lazy(() => import(`./projects/${project.component}.tsx`));

  return (
    <Suspense fallback={<div>Loading...</div>}>

      <div className="mx-auto mt-20 mb-10 px-6 md:px-20">
        <Link to="/projects">← Back to projects</Link>
        <Component />
      </div>
    </Suspense>
  );
};

const ProjectShell = () => (
  <>
    <Outlet /> {/* Will render either <Projects /> or <ProjectDetail /> */}
  </>
);

// Export layout and dynamic loader
ProjectShell.ProjectDetail = ProjectDetail;
export default ProjectShell;

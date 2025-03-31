import { Link } from "react-router-dom";
import { projectList } from "./projectList";
import { motion } from "framer-motion";


const containerVariants = {
  animate: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function Projects() {
  return (
    <div className="min-h-full flex flex-col">

      {/* Subheader component to display the title */}
      <h2 className="text-center mt-5">My Projects</h2>

      {/* Scrollable Projects Container */}
      <div className=" flex-1 overflow-y-auto bg-light  max-w-7xl self-center">
        <div>
          <motion.div
            className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-3 px-10 sm:px-20 py-10"
            initial="initial"
            animate="animate"
            variants={containerVariants}
          >
            {projectList.map((project) => (
              <motion.div
                key={project.name}
                variants={itemVariants}
                className="flex flex-col justify-between bg-white shadow border border-black rounded-lg p-4 transition hover:shadow-lg hover:border-accent"
              >
                <Link to={project.path} className="flex flex-col h-full">
                  <h3 className="text-lg font-bold mb-2 text-black">
                    {project.name}
                  </h3>
                  <div className="relative h-40 w-full overflow-hidden rounded shadow-sm group">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="h-full w-full object-cover transition duration-300 group-hover:opacity-80"
                    />
                  </div>
                  <div className="bg-primary mt-2 min-h-[2px] w-full" />
                  <p className="mt-2 text-sm flex-1 text-gray-800">
                    {project.description}
                  </p>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

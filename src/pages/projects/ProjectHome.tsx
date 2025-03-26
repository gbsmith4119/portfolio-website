import Mountain from "@/assets/images/Mountain.jpg";
import { Link } from "react-router-dom";
import { projectList } from "./projectList";
import { motion } from "framer-motion";

const containerVariants = {
  animate: {
    transition: {
      staggerChildren: 0.15, // delay between items
    },
  },
};

const itemVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function Projects() {
  return (
    <div className="bg-sand min-h-screen py-10">
      <div className="max-w-8xl mx-auto px-5">
        <h1 className="text-richblack mb-4 text-4xl font-bold md:text-6xl">
          My Projects
        </h1>
        <p className="text-chao mb-8 text-lg">
          A collection of projects that blend creativity and functionality.
        </p>
      </div>
      <motion.div
        className="max-w-8xl mx-auto grid grid-cols-1 gap-6 px-5 sm:grid-cols-2 md:grid-cols-3"
        initial="initial"
        animate="animate"
        variants={containerVariants}
      >
        {projectList.map((project) => (
          <motion.div key={project.name} variants={itemVariants}>
            <Link to={project.path}>
              <h3 className="h-10 text-lg font-bold">{project.name}</h3>

              <div className="group relative block h-64 transform overflow-hidden border border-gray-300 shadow-sm transition duration-300 hover:scale-105 hover:shadow-lg">
                <img
                  src={Mountain}
                  alt={project.name}
                  className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-80"
                />
                <div className="relative z-10 flex h-full items-center justify-center bg-white/40"></div>
                {/* Line + Read more -> */}
              </div>
              <div className="bg-richblack mt-1 min-h-[2px] w-full" />
              <p className="text-richblack mt-2 text-sm">
                {project.description}
              </p>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

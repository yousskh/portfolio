"use client";
import { motion } from "framer-motion";
import { getAllProjects } from "@/lib/projects";
import ProjectCard from "@/components/ui/project-card";

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h1 className="text-4xl font-bold md:text-5xl">Mes projets</h1>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-primary" />
          <p className="mx-auto mt-6 max-w-2xl text-muted-foreground">
            Découvrez l&apos;ensemble de mes projets et travaux de recherche personnels et académiques.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}

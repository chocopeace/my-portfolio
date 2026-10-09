"use client";

import { motion } from "motion/react";

import Container from "@/components/ui/Container";
import ProjectCard from "@/components/ui/ProjectCard";
import { PROJECTS } from "@/constants/projects";

export default function Projects() {
return ( <section
         id="projects"
         className="scroll-mt-24 py-24"
     > <Container>
{/* Heading */} <div className="mx-auto max-w-3xl text-center"> <p className="font-semibold text-blue-400">
Projects </p>

                <h2 className="mt-4 text-4xl font-bold">
                    Featured Projects
                </h2>

                <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">
                    A selection of backend systems and enterprise
                    applications I have worked on, covering API
                    development, database integration, payment systems,
                    and electric billing solutions.
                </p>
            </div>

            {/* Projects Grid */}
            <div className="mt-16 grid gap-8 lg:grid-cols-2">
                {PROJECTS.map((project, index) => (
                    <motion.div
                        key={project.id}
                        initial={{
                            opacity: 0,
                            y: 40,
                        }}
                        whileInView={{
                            opacity: 1,
                            y: 0,
                        }}
                        transition={{
                            duration: 0.6,
                            delay: index * 0.15,
                        }}
                        viewport={{
                            once: true,
                        }}
                    >
                        <ProjectCard
                            title={project.title}
                            description={project.description}
                            image={project.image}
                            technologies={project.technologies}
                            github={project.github}
                            demo={project.demo}
                            caseStudy={project.caseStudy}
                            // repository={project.repository}
                        />
                    </motion.div>
                ))}
            </div>
        </Container>
    </section>
);

}

"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import ProjectCard from "@/components/ui/ProjectCard";
import ProjectGallery from "@/components/ui/ProjectGallery";
import type { ProjectWithImages } from "@/constants/projects";

export default function Projects({ projects }: { projects: ProjectWithImages[] }) {
    const [selected, setSelected] = useState<ProjectWithImages | null>(null);

    return (
        <section id="projects" className="scroll-mt-24 py-24">
            <Container>
                <div className="mx-auto max-w-3xl text-center">
                    <h2 className="text-4xl font-bold">Featured Projects</h2>
                    <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">
                        A selection of backend systems and enterprise applications I have worked on.
                    </p>
                </div>

                <div className="mt-16 grid gap-8 lg:grid-cols-2">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.folder}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: (index % 2) * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <ProjectCard {...project} cover={project.images[0]} onOpenGallery={() => setSelected(project)} />
                        </motion.div>
                    ))}
                </div>
            </Container>

            {selected && (
                <ProjectGallery
                    key={selected.folder}
                    title={selected.title}
                    description={selected.description}
                    images={selected.images}
                    onClose={() => setSelected(null)}
                />
            )}
        </section>
    );
}

"use client";

import Image from "next/image";
import Button from "./Button";

type ProjectCardProps = {
    title: string;
    description: string;
    image: string;
    technologies: string[];

    github?: string;
    demo?: string;
    caseStudy?: string;

    repository?: "public" | "private";
};

export default function ProjectCard({
    title,
    description,
    image,
    technologies,
    github,
    demo,
    caseStudy,
    repository = "public",
}: ProjectCardProps) {
    return (
        <div
            className="group overflow-hidden rounded-3xl border border-slate-700 bg-slate-900/60 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/50 hover:shadow-2xl " >
            {/* Project Image */}
            <div className="relative h-56 overflow-hidden">

            <Image
                src={image}
                alt={title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
            />

            </div>

            {/* Content */}
            <div className="space-y-5 p-6">

                <h3 className="text-2xl font-bold">
                    {title}
                </h3>

                <p className="leading-7 text-slate-400">
                    {description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">

                {technologies.map((tech) => (
                <span
                    key={tech}
                    className="rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-300"
                >
                    {tech}
                </span>
                ))} 

                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-2">

                    {repository === "private" ? (

                        <span
                            className="rounded-full border border-slate-700 bg-slate-800 px-4 py-2 text-sm text-slate-300 " >
                            🔒 Private Repository
                        </span>

                    ) : github ? (

                        <Button href={github}>
                            GitHub
                        </Button>

                    ) : null}

                    {caseStudy && (

                        <Button
                            href={caseStudy}
                            variant="outline"
                        >
                            Case Study
                        </Button>

                    )}

                    {demo && (

                        <Button
                            href={demo}
                            variant="outline"
                        >
                            Live Demo
                        </Button>

                    )}

                </div>

            </div>

        </div>
    );
}
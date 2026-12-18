import Image from "next/image";
import type { ProjectGalleryImage } from "@/constants/projects";
import Button from "./Button";

type ProjectCardProps = {
    title: string;
    description: string;
    cover?: ProjectGalleryImage;
    onOpenGallery: () => void;
    technologies: string[];
    highlights?: string[];
    github?: string;
    demo?: string;
    caseStudy?: string;
    repository?: "public" | "private";
};

export default function ProjectCard({
    title,
    description,
    cover,
    onOpenGallery,
    technologies,
    highlights,
    github,
    demo,
    caseStudy,
    repository = "public",
}: ProjectCardProps) {
    return (
        <article className="group relative h-full overflow-hidden rounded-3xl border border-slate-700 bg-slate-900/60 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/50 hover:shadow-2xl">
            {cover && (
                <div className="relative h-56 overflow-hidden">
                    <Image
                        src={cover.src}
                        alt=""
                        fill
                        sizes="(max-width: 1023px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                </div>
            )}

            <div className="space-y-5 p-6">
                <h3 className="text-2xl font-bold">
                    <button
                        type="button"
                        aria-haspopup="dialog"
                        onClick={onOpenGallery}
                        className="cursor-pointer text-left after:absolute after:inset-0 after:z-10 focus-visible:outline-none after:focus-visible:rounded-3xl after:focus-visible:ring-2 after:focus-visible:ring-inset after:focus-visible:ring-blue-500"
                    >
                        {title}
                    </button>
                </h3>
                <p className="leading-7 text-slate-400">{description}</p>

                {highlights && (
                    <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-slate-300 marker:text-blue-500" aria-label="Project features">
                        {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                    </ul>
                )}

                <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                    {technologies.map((tech) => (
                        <li key={tech} className="rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-300">
                            {tech}
                        </li>
                    ))}
                </ul>

                {(repository === "private" || github || demo || caseStudy) && (
                    <div className="pointer-events-none relative z-20 flex flex-wrap items-center gap-3 pt-2 [&_a]:pointer-events-auto">
                        {repository === "private" ? (
                            <span className="text-sm text-slate-400">Private repository</span>
                        ) : github && (
                            <Button href={github}>GitHub</Button>
                        )}
                        {caseStudy && <Button href={caseStudy} variant="outline">Case Study</Button>}
                        {demo && <Button href={demo} variant="outline">Live Demo</Button>}
                    </div>
                )}
            </div>
        </article>
    );
}

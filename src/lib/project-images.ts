import { readdir } from "node:fs/promises";
import { join, parse } from "node:path";
import { PROJECTS, type ProjectWithImages } from "@/constants/projects";

const imageExtension = /\.(?:avif|gif|jpe?g|png|webp)$/i;
const coverName = /^cover\./i;
const fileOrder = new Intl.Collator("en", { numeric: true });

export function getProjectsWithImages(): Promise<ProjectWithImages[]> {
    return Promise.all(PROJECTS.map(async (project) => {
        const directory = join(process.cwd(), "public", "projects", project.folder);
        const entries = await readdir(directory, { withFileTypes: true }).catch((error: NodeJS.ErrnoException) => {
            if (error.code === "ENOENT") return [];
            throw error;
        });
        const filenames = entries
            .filter((entry) => entry.isFile() && !entry.name.startsWith(".") && imageExtension.test(entry.name))
            .map((entry) => entry.name)
            .sort((a, b) =>
                Number(coverName.test(b)) - Number(coverName.test(a)) || fileOrder.compare(a, b),
            );

        return {
            ...project,
            images: filenames.map((filename) => ({
                src: `/projects/${project.folder}/${encodeURIComponent(filename)}`,
                label: coverName.test(filename)
                    ? `${project.title} cover`
                    : parse(filename).name.replace(/[-_]+/g, " ").trim() || project.title,
            })),
        };
    }));
}

"use client";

import { motion } from "motion/react";
import Container from "@/components/ui/Container";

const skillGroups = [
    {
        title: "Application Development",
        skills: ["C#", ".NET / .NET Core", "ASP.NET Core", "REST APIs", "Angular", "Blazor"],
    },
    {
        title: "Database & Storage",
        skills: ["PostgreSQL", "SQL Server", "MySQL", "Redis", "Entity Framework Core", "LINQ", "Dapper"],
    },
    {
        title: "DevOps & Tools",
        skills: ["Docker", "Docker Compose", "IIS", "Postman", "Swagger / OpenAPI", "WinSCP", "PuTTY"],
    },
    {
        title: "Architecture & Security",
        skills: ["JWT Authentication", "Role-Based Authorization", "Clean Architecture", "SOLID Principles", "Microservices", "System Design", "Database Design"],
    },
];

export default function Skills() {
return ( <section
         id="skills"
         className="scroll-mt-24 py-24"
     > <Container>
{/* Section Header */} <div className="mx-auto max-w-3xl text-center"> <p className="font-semibold text-blue-400">
Skills </p>

                <h2 className="mt-4 text-4xl font-bold">
                    Technologies I Work With
                </h2>

                <p className="mt-6 text-lg leading-8 text-slate-400">
                    Technologies and engineering practices I use to build
                    reliable backend applications, integrate APIs, manage
                    data, and support enterprise systems.
                </p>
            </div>

            {/* Skills Grid */}
            <div className="mt-16 grid gap-6 md:grid-cols-2">
                {skillGroups.map((group, index) => (
                    <motion.div
                        key={group.title}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.5,
                            delay: index * 0.1,
                        }}
                        className="rounded-2xl border border-slate-700 bg-slate-900/60 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/50 hover:shadow-xl"
                    >
                        <h3 className="text-xl font-semibold text-white">
                            {group.title}
                        </h3>

                        <div className="mt-5 flex flex-wrap gap-3">
                            {group.skills.map((skill) => (
                                <span
                                    key={skill}
                                    className="rounded-full bg-slate-800 px-4 py-2 text-sm text-slate-300 transition-colors duration-300 hover:bg-blue-500 hover:text-white"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </Container>
    </section>
);
}

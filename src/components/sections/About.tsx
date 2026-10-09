"use client";

import Container from "@/components/ui/Container";
import { motion } from "motion/react";

export default function About() {
return ( <section id="about" className="scroll-mt-24 py-24" > <Container> <div className="grid gap-12 lg:grid-cols-2">
            {/* Left Content */}
            <motion.div
            initial={{
            opacity: 0,
            x: -40,
            }}
            whileInView={{
            opacity: 1,
            x: 0,
            }}
            transition={{
            duration: 0.7,
            }}
            viewport={{
            once: true,
            }}
            > <p className="font-semibold text-blue-400">
            About Me </p>


                    <h2 className="mt-4 text-4xl font-bold">
                        Building reliable backend systems
                        with modern technologies
                    </h2>

                    <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">
                        I am a Backend Software Engineer specializing
                        in building scalable and maintainable applications.
                        My main expertise is the .NET ecosystem,
                        PostgreSQL, Docker, Redis and API-driven systems.
                    </p>

                    <p className="mt-4 text-lg leading-8 text-slate-400">
                        I enjoy designing clean architectures,
                        improving system performance, and solving
                        complex business problems through technology.
                    </p>
                </motion.div>

                {/* Right Stats */}
                <motion.div
                    initial={{
                        opacity: 0,
                        x: 40,
                    }}
                    whileInView={{
                        opacity: 1,
                        x: 0,
                    }}
                    transition={{
                        duration: 0.7,
                    }}
                    viewport={{
                        once: true,
                    }}
                    className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2"
                >
                    <StatCard
                        number="8+"
                        label="Years Professional Experience"
                    />

                    <StatCard
                        number="5+"
                        label="Years Coding"
                    />

                    <StatCard
                        number="10+"
                        label="Projects"
                    />

                    <StatCard
                        number="8+"
                        label="Technologies"
                    />
                </motion.div>
            </div>
        </Container>
    </section>
);

}

function StatCard({
number,
label,
}: {
number: string;
label: string;
}) {
return ( <div className="group rounded-2xl border border-slate-700 bg-slate-900/60 p-6 backdrop-blur transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/50 hover:shadow-xl"> <h3 className="text-4xl font-bold text-blue-400 transition-transform duration-300 group-hover:scale-110">
{number} </h3>

```
        <p className="mt-3 text-slate-400">
            {label}
        </p>
    </div>
);

}

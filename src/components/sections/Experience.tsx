"use client";

import Container from "@/components/ui/Container";
import { motion } from "motion/react";
import { EXPERIENCES } from "@/constants/experience";


export default function Experience() {

    return (
        <section
            id="experience"
            className="scroll-mt-24 py-24"
        >

            <Container>

                {/* Header */}
                <div className="text-center">

                    <p className="font-semibold text-blue-400">
                        Experience
                    </p>


                    <h2 className="mt-4 text-4xl font-bold">
                        Professional Journey
                    </h2>


                    <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-400">
                        Building scalable backend systems,
                        payment platforms and enterprise applications.
                    </p>

                </div>


                {/* Experience List */}
                <div className="mt-12 space-y-8">


                    {EXPERIENCES.map((experience, index) => (

                        <motion.div
                            key={experience.role + index}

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

                            className="rounded-3xl border border-slate-700 bg-slate-900/60 p-8 backdrop-blur transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/50 hover:shadow-2xl " >


                            {/* Top */}
                            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">


                                <h3 className="text-2xl font-bold">
                                    {experience.role}
                                </h3>


                                <span
                                    className="w-fit rounded-full bg-blue-500/10 px-4 py-2 text-sm text-blue-300 " >
                                    {experience.period}
                                </span>


                            </div>



                            {experience.focus && (
                                <p className="mt-3 font-medium text-slate-200">{experience.focus}</p>
                            )}

                            {/* Description */}
                            <p className="mt-5 leading-8 text-slate-400">

                                {experience.description}

                            </p>



                            {/* Achievements */}
                            <div className="mt-6">


                                <h4 className="font-semibold text-slate-200">
                                    Key Contributions
                                </h4>


                                <ul className="mt-4 space-y-3">

                                    {experience.achievements.map((item) => (

                                        <li
                                            key={item}
                                            className="flex gap-3 text-slate-400 " >

                                            <span className="text-blue-400">
                                                ✓
                                            </span>


                                            {item}

                                        </li>

                                    ))}

                                </ul>


                            </div>




                            {/* Technologies */}
                            <div className="mt-6 flex flex-wrap gap-3">

                                {experience.technologies.map((tech) => (

                                    <span
                                        key={tech}
                                        className="rounded-full bg-slate-800 px-4 py-2 text-sm text-slate-300 " >

                                        {tech}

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
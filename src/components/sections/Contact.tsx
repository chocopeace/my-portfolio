"use client";

import Container from "@/components/ui/Container";
import { motion } from "motion/react";
import {
FaEnvelope,
FaLinkedin,
FaGithub,
FaGlobe,
FaArrowUpRightFromSquare,
} from "react-icons/fa6";
import { CONTACT_INFO } from "@/constants/contact";

const CONTACT_ICONS: Record<string, React.ElementType> = {
email: FaEnvelope,
linkedin: FaLinkedin,
github: FaGithub,
website: FaGlobe,
};

export default function Contact() {
return ( <section
         id="contact"
         className="scroll-mt-24 relative overflow-hidden py-24 sm:py-28"
     > <Container>
{/* Section Heading */}
<motion.div
initial={{ opacity: 0, y: 20 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.6 }}
viewport={{ once: true }}
className="mx-auto max-w-2xl text-center"
> <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
Contact </p>

                <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
                    Let&apos;s work together
                </h2>

                <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-400 sm:text-lg">
                    Have a project, an opportunity, or just want to
                    connect? I&apos;d love to hear from you.
                </p>
            </motion.div>

            {/* Contact Cards */}
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                viewport={{ once: true }}
                className="mx-auto mt-12 grid max-w-4xl gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
                {CONTACT_INFO.map((item) => {
                    const key = item.label.toLowerCase();
                    const Icon =
                        CONTACT_ICONS[key] ?? FaGlobe;

                    const isEmail = item.href.startsWith("mailto:");
                    const isPhone = item.href.startsWith("tel:");
                    const isExternal = !isEmail && !isPhone;

                    return (
                        <motion.a
                            key={item.label}
                            href={item.href}
                            target={isExternal ? "_blank" : undefined}
                            rel={isExternal ? "noopener noreferrer" : undefined}
                            aria-label={`${item.label}: ${item.value}`}
                            whileHover={{ y: -5 }}
                            transition={{ duration: 0.2 }}
                            className="group rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition-colors duration-300 hover:border-blue-500/50 hover:bg-slate-900/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                        >
                            <div className="flex items-start justify-between">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-xl text-blue-400 transition-colors duration-300 group-hover:bg-blue-500/20">
                                    <Icon aria-hidden="true" />
                                </div>

                                {isExternal && (
                                    <FaArrowUpRightFromSquare
                                        aria-hidden="true"
                                        className="text-sm text-slate-500 transition-colors group-hover:text-blue-400"
                                    />
                                )}
                            </div>

                            <h3 className="mt-5 font-semibold text-white">
                                {item.label}
                            </h3>

                            <p className="mt-2 break-words text-sm leading-6 text-slate-400 transition-colors group-hover:text-slate-300">
                                {item.value}
                            </p>
                        </motion.a>
                    );
                })}
            </motion.div>

            {/* Closing Message */}
            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                viewport={{ once: true }}
                className="mt-12 text-center text-sm text-slate-500"
            >
                Open to meaningful projects and new opportunities.
            </motion.p>
        </Container>
    </section>
);

}

"use client";
import Image from "next/image";
import { motion } from "motion/react";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import SocialLinks from "@/components/ui/SocialLinks";

export default function User() {
    return (
        <section
            id="home"
            className="relative flex min-h-[calc(100vh-80px)] scroll-mt-20 items-center overflow-hidden py-20" >

            {/* Background Glow */}
            <div
                className="absolute left-1/2 top-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-3xl " />

            <Container>
                <div className="grid items-center gap-20 lg:grid-cols-2">

                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                            duration: 0.8,
                            ease: "easeOut",
                        }}
                        className="space-y-6"
                    >
                        <span className="font-semibold text-blue-400">
                            Hi, I'm
                        </span>

                        <h1 className="text-5xl font-bold leading-tight md:text-6xl">
                            Zin Thwe Soe
                        </h1>

                        <h2 className="text-3xl text-slate-300">
                            Backend Software Engineer
                        </h2>

                        <p className="max-w-2xl text-lg leading-8 text-slate-400">
                            I build scalable backend applications using
                            <span className="text-slate-200"> .NET</span>,
                            <span className="text-slate-200"> PostgreSQL</span>,
                            <span className="text-slate-200"> Docker</span>,
                            <span className="text-slate-200"> Redis</span> and
                            modern cloud technologies. I enjoy solving complex
                            problems and creating reliable, maintainable software
                            that delivers real business value.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <Button href="#projects">
                                View Projects
                            </Button>

                            <Button
                                href="/Bachelor-S.jpg"
                                variant="outline"
                            >
                                Download Resume
                            </Button>
                        </div>

                        <div className="pt-4">
                            <SocialLinks />
                        </div>
                    </motion.div>

                    {/* Right Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                            duration: 0.8,
                            delay: 0.2,
                            ease: "easeOut",
                        }}
                        className="flex justify-center lg:justify-end"
                    >
                        <motion.div
                            animate={{
                                y: [0, -12, 0],
                            }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="relative"
                        >
                            {/* Glow */}
                            <div className="absolute inset-0 scale-110 rounded-[40px] bg-gradient-to-r from-blue-500/30 via-purple-500/20 to-cyan-500/30 blur-3xl " />

                            {/* Card */}
                            <div className="relative overflow-hidden rounded-[32px] border border-slate-700 bg-slate-900/70 p-5 shadow-2xl backdrop-blur-xl">

                                <div className="relative h-[420px] w-[min(360px,calc(100vw-4rem))]">

                                    <Image
                                        src="/profile_image.png"
                                        alt="Zin Thwe Soe"
                                        fill
                                        sizes="(max-width: 768px) 100vw, 360px"
                                        className="object-contain"
                                        priority
                                    />

                                </div>

                                <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-300">

                                    <motion.span
                                        animate={{
                                            opacity: [1, 0.4, 1],
                                        }}
                                        transition={{
                                            duration: 2,
                                            repeat: Infinity,
                                        }}
                                        className="h-2 w-2 rounded-full bg-emerald-400"
                                    />

                                    Available for Work

                                </div>

                            </div>

                        </motion.div>
                    </motion.div>

                </div>
            </Container>
        </section>
    );
}
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaXmark } from "react-icons/fa6";
import type { ProjectGalleryImage } from "@/constants/projects";

type ProjectGalleryProps = {
    title: string;
    description: string;
    images: readonly ProjectGalleryImage[];
    onClose: () => void;
};

const controlClass = "grid size-11 shrink-0 place-items-center rounded-full border border-white/25 bg-white/15 text-[#fff] backdrop-blur-md transition-colors hover:bg-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

function wrapIndex(index: number, length: number) {
    return (index + length) % length;
}

export default function ProjectGallery({ title, description, images, onClose }: ProjectGalleryProps) {
    const dialog = useRef<HTMLDialogElement>(null);
    const stage = useRef<HTMLDivElement>(null);
    const thumbnails = useRef<HTMLDivElement>(null);
    const touchStart = useRef<{ x: number; y: number } | null>(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const reduceMotion = useReducedMotion();
    const activeImage = images[activeIndex];
    const canBrowse = images.length > 1;

    useEffect(() => {
        const element = dialog.current;
        if (element && !element.open) element.showModal();
    }, []);

    useEffect(() => {
        const element = stage.current;
        if (!element || images.length < 2) return;

        let distance = 0;
        let lastWheel = 0;
        let lastMove = -Infinity;

        const handleWheel = (event: WheelEvent) => {
            if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY) || !event.deltaY) return;
            event.preventDefault();

            const now = performance.now();
            const scale = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? element.clientHeight : 1;
            const delta = event.deltaY * scale;
            if (now - lastWheel > 160 || Math.sign(delta) !== Math.sign(distance)) distance = 0;
            lastWheel = now;
            distance += delta;

            if (Math.abs(distance) < 32 || now - lastMove < 300) return;
            const direction = Math.sign(distance);
            distance = 0;
            lastMove = now;
            setActiveIndex((index) => wrapIndex(index + direction, images.length));
        };

        element.addEventListener("wheel", handleWheel, { passive: false });
        return () => element.removeEventListener("wheel", handleWheel);
    }, [images.length]);

    useEffect(() => {
        const strip = thumbnails.current;
        const selected = strip?.querySelector("[aria-current='true']");
        if (!strip || !selected) return;

        const frame = strip.getBoundingClientRect();
        const thumb = selected.getBoundingClientRect();
        const inset = 4;
        if (thumb.left < frame.left + inset) {
            strip.scrollLeft += thumb.left - frame.left - inset;
        } else if (thumb.right > frame.right - inset) {
            strip.scrollLeft += thumb.right - frame.right + inset;
        }
    }, [activeIndex]);

    function moveSlide(direction: number) {
        if (canBrowse) setActiveIndex((index) => wrapIndex(index + direction, images.length));
    }

    return (
        <dialog
            ref={dialog}
            onClose={onClose}
            onClick={(event) => {
                if (event.target === event.currentTarget) event.currentTarget.close();
            }}
            onKeyDown={(event) => {
                if (!canBrowse || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
                event.preventDefault();
                moveSlide(event.key === "ArrowRight" ? 1 : -1);
            }}
            aria-labelledby="project-gallery-title"
            className="project-gallery fixed inset-0 m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-6xl overflow-y-auto rounded-[1.75rem] border border-white/20 bg-[#111827]/90 p-0 text-[#fff] shadow-2xl shadow-black/50 backdrop-blur-2xl backdrop:bg-slate-950/75 backdrop:backdrop-blur-sm sm:max-h-[calc(100dvh-3rem)] sm:w-[calc(100%-3rem)]"
        >
            <div className="relative">
                <button
                    type="button"
                    aria-label="Close gallery"
                    className={`absolute right-3 top-3 z-10 ${controlClass}`}
                    onClick={() => dialog.current?.close()}
                >
                    <FaXmark aria-hidden="true" />
                </button>

                <div ref={stage} className="relative isolate grid overflow-hidden bg-[#111319] lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
                    {activeImage && (
                        <>
                            <Image
                                src={activeImage.src}
                                alt=""
                                fill
                                sizes="192px"
                                draggable={false}
                                className="pointer-events-none -z-20 scale-110 object-cover opacity-45 blur-xl"
                            />
                            <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-black/95 via-black/15 to-black/10 lg:bg-linear-to-r lg:from-black/90 lg:via-black/40 lg:to-transparent" />
                        </>
                    )}

                    <header className="row-start-2 px-5 pb-4 pt-3 sm:px-8 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-end lg:pb-10 lg:pl-10">
                        <h2 id="project-gallery-title" className="text-2xl font-bold leading-tight text-[#fff] sm:text-3xl lg:text-4xl">
                            {title}
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                            {description}
                        </p>
                        {!activeImage && <p className="mt-4 text-sm text-white/65">No project images yet.</p>}
                    </header>

                    {activeImage && (
                        <div
                            role="region"
                            aria-label="Project images"
                            className="relative row-start-1 h-[min(38dvh,21rem)] [touch-action:pan-y_pinch-zoom] sm:h-[min(48dvh,25rem)] lg:col-start-2 lg:row-start-1 lg:h-[min(53dvh,32rem)]"
                            onPointerDown={(event) => {
                                if (!canBrowse || !event.isPrimary || event.pointerType !== "touch") return;
                                touchStart.current = { x: event.clientX, y: event.clientY };
                                event.currentTarget.setPointerCapture(event.pointerId);
                            }}
                            onPointerUp={(event) => {
                                if (!event.isPrimary) return;
                                const start = touchStart.current;
                                touchStart.current = null;
                                if (!start) return;

                                const dx = event.clientX - start.x;
                                const dy = event.clientY - start.y;
                                if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) moveSlide(dx < 0 ? 1 : -1);
                            }}
                            onPointerCancel={() => { touchStart.current = null; }}
                        >
                            <motion.div
                                key={activeImage.src}
                                initial={reduceMotion ? false : { opacity: 0.45, x: 8 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: reduceMotion ? 0 : 0.24 }}
                                className="absolute inset-0"
                            >
                                <Image
                                    src={activeImage.src}
                                    alt={activeImage.label}
                                    fill
                                    sizes="(min-width: 1200px) 690px, (min-width: 1024px) 60vw, 100vw"
                                    loading="eager"
                                    draggable={false}
                                    className="pointer-events-none object-contain"
                                />
                            </motion.div>
                        </div>
                    )}

                    {canBrowse && (
                        <div className="row-start-3 min-w-0 px-4 pb-4 lg:col-start-2 lg:row-start-2 lg:px-5 lg:pb-5">
                            <div
                                ref={thumbnails}
                                role="group"
                                aria-label="Gallery thumbnails"
                                style={{ scrollbarWidth: "none" }}
                                className="project-gallery-track flex gap-2 overflow-x-auto overscroll-x-contain p-1 sm:gap-3"
                            >
                                {images.map((image, index) => (
                                    <button
                                        key={image.src}
                                        type="button"
                                        aria-label={`Show image ${index + 1}: ${image.label}`}
                                        aria-current={index === activeIndex ? "true" : undefined}
                                        onClick={() => setActiveIndex(index)}
                                        className="relative aspect-[4/5] w-14 shrink-0 overflow-hidden rounded-xl border border-white/30 bg-black/45 shadow-lg shadow-black/35 aria-[current=true]:border-white aria-[current=true]:ring-2 aria-[current=true]:ring-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 sm:w-20"
                                    >
                                        <Image src={image.src} alt="" fill sizes="80px" className="object-cover" draggable={false} />
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {canBrowse && (
                    <footer className="flex items-center justify-center gap-4 border-t border-white/15 bg-[#0e1425]/85 px-4 py-2.5">
                        <button type="button" className={controlClass} aria-label="Previous image" onClick={() => moveSlide(-1)}>
                            <FaChevronLeft aria-hidden="true" />
                        </button>
                        <p aria-live="polite" className="min-w-16 text-center text-sm tabular-nums text-white/85">
                            {activeIndex + 1} / {images.length}
                        </p>
                        <button type="button" className={controlClass} aria-label="Next image" onClick={() => moveSlide(1)}>
                            <FaChevronRight aria-hidden="true" />
                        </button>
                    </footer>
                )}
            </div>
        </dialog>
    );
}

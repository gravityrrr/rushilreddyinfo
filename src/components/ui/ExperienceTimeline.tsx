"use client";

import { motion } from "framer-motion";

const EDUCATION = [
    {
        year: "2024 — Present",
        role: "B.Tech (Hons) in AI & ML",
        company: "RV University, Bangalore",
        client: "~9.0 CGPA • 4th Sem Completed",
    },
    {
        year: "2022 — 2024",
        role: "Class XII — CBSE",
        company: "Allen Indranagar, Bangalore",
        client: "83%",
    },
    {
        year: "Till 2022",
        role: "Schooling (Till Class XI)",
        company: "New Horizon Gurukul",
        client: "",
    },
    {
        year: "2022",
        role: "Class X — CBSE",
        company: "New Horizon Gurukul",
        client: "97% • 99 in Math • 98 in Science",
    },
];

const PROJECTS_TIMELINE = [
    { year: "2026", role: "Family Tree", company: "Next.js · Supabase · SVG Canvas", client: "" },
    { year: "2026", role: "Poker & Cabo", company: "React 19 · Supabase Realtime · PostgreSQL RPCs", client: "" },
    { year: "2026", role: "Vantage", company: "Kotlin · MVVM · Supabase · WorkManager", client: "" },
    { year: "2025", role: "SKILL_CORE_OS", company: "React · TypeScript · Supabase · Custom CSS", client: "" },
];

const TECH_STACK = [
    "Python",
    "Java (OOP)",
    "C",
    "React & Next.js",
    "Kotlin & Android",
    "TypeScript",
    "Supabase & PostgreSQL",
    "Tailwind CSS",
    "Framer Motion",
    "Vite",
    "MVVM Architecture",
];

const INTERESTS = [
    "AI/ML",
    "Calculus & Linear Algebra",
    "System Design",
    "Real-Time Systems",
    "UI/UX Engineering",
    "Game Development",
    "Open Source",
];

export default function ExperienceTimeline() {
    return (
        <section className="w-full max-w-5xl mx-auto px-6 py-24 pb-48">
            {/* Education + Projects */}
            <div className="grid md:grid-cols-2 gap-16">
                {/* Education & Project Timeline */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-xl md:text-2xl font-mono text-neutral-500 uppercase tracking-widest block mb-12">
                        Education
                    </span>
                    <div className="border-l border-white/10 pl-8 space-y-12 mb-16">
                        {EDUCATION.map((item, index) => (
                            <div key={index} className="relative flex flex-col items-start">
                                <span className="absolute -left-[37.5px] top-[2px] w-3 h-3 rounded-full bg-neutral-900 border border-white/20 shadow-[0_0_10px_rgba(255,255,255,0.1)]" />
                                <span className="text-xs font-mono text-neutral-400 block mb-2 tracking-widest leading-none">{item.year}</span>
                                <h4 className="text-xl md:text-2xl font-bold text-white transition-colors hover:text-purple-400 mb-1">{item.role}</h4>
                                <p className="text-sm md:text-base text-neutral-400">{item.company} {item.client && <span className="text-neutral-300">• {item.client}</span>}</p>
                            </div>
                        ))}
                    </div>

                    <span className="text-xl md:text-2xl font-mono text-neutral-500 uppercase tracking-widest block mb-12">
                        Build Log
                    </span>
                    <div className="border-l border-white/10 pl-8 space-y-12">
                        {PROJECTS_TIMELINE.map((item, index) => (
                            <div key={index} className="relative flex flex-col items-start">
                                <span className="absolute -left-[37.5px] top-[2px] w-3 h-3 rounded-full bg-neutral-900 border border-white/20 shadow-[0_0_10px_rgba(255,255,255,0.1)]" />
                                <span className="text-xs font-mono text-neutral-400 block mb-2 tracking-widest leading-none">{item.year}</span>
                                <h4 className="text-xl md:text-2xl font-bold text-white transition-colors hover:text-emerald-400 mb-1">{item.role}</h4>
                                <p className="text-sm md:text-base text-neutral-400">{item.company}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Tech Stack & Interests */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <span className="text-xl md:text-2xl font-mono text-neutral-500 uppercase tracking-widest block mb-12">
                        Tech Stack
                    </span>
                    <div className="flex flex-wrap gap-4 mb-16">
                        {TECH_STACK.map((skill, index) => (
                            <span
                                key={index}
                                className="px-5 py-2.5 rounded-full border border-white/10 bg-white/5 text-sm md:text-base text-neutral-300 hover:bg-white/10 hover:border-white/20 transition-colors"
                            >
                                {skill}
                            </span>
                        ))}
                    </div>

                    <span className="text-xl md:text-2xl font-mono text-neutral-500 uppercase tracking-widest block mb-12">
                        Interests
                    </span>
                    <div className="flex flex-wrap gap-4">
                        {INTERESTS.map((interest, index) => (
                            <span
                                key={index}
                                className="px-5 py-2.5 rounded-full border border-white/10 bg-white/5 text-sm md:text-base text-neutral-300 hover:bg-white/10 hover:border-white/20 transition-colors"
                            >
                                {interest}
                            </span>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

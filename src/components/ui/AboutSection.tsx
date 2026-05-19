"use client";

import { motion } from "framer-motion";

interface AboutSectionProps {
    showSummary?: boolean;
}

export default function AboutSection({ showSummary = true }: AboutSectionProps) {
    return (
        <section className="w-full max-w-5xl mx-auto px-6 py-24 md:py-32">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
            >
                <span className="text-xl md:text-2xl font-mono text-neutral-500 uppercase tracking-widest block mb-8">
                    The Manifesto
                </span>
                <h2 className="text-4xl md:text-6xl font-bold text-heading mb-10 leading-tight">
                    Where Code <br />
                    <span className="text-white">Meets Craft.</span>
                </h2>
                <p className="text-base md:text-lg text-neutral-300 leading-relaxed font-light mb-14 max-w-3xl">
                    I&apos;m a full-stack developer and AIML undergraduate who builds products — not prototypes. From native Android apps to real-time multiplayer platforms to interactive data visualizations, I ship complete systems with hand-crafted interfaces, production databases, and zero placeholder content. I believe great software should feel intentional — every interaction deliberate, every pixel purposeful.
                </p>

                {showSummary && (
                    <div className="space-y-8">
                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">What I Bring to the Table</h3>
                        <ul className="space-y-3 text-sm md:text-base text-neutral-400 font-light list-disc pl-6 leading-relaxed">
                            <li>Ship full-stack products end-to-end — from database schema design to polished front-end interfaces.</li>
                            <li>Build across platforms: React web apps, Next.js sites, native Android (Kotlin), and real-time multiplayer systems.</li>
                            <li>Design custom UI systems from scratch — no reliance on component libraries or generic templates.</li>
                            <li>Implement production-grade authentication, row-level security, and role-based access control via Supabase.</li>
                            <li>Write server-side game logic using PostgreSQL stored procedures for provably fair real-time gaming.</li>
                            <li>Build background services (WorkManager, cron) for automated workflows that run without user intervention.</li>
                            <li>Work comfortably with TypeScript, Kotlin, SQL, and modern toolchains (Vite, Gradle, Next.js).</li>
                            <li>Create interactive SVG visualizations with pan, zoom, and touch support for complex data structures.</li>
                            <li>Understand and implement MVVM, repository patterns, and clean architecture in production codebases.</li>
                            <li>Collaborate effectively — I communicate clearly, document thoroughly, and ship consistently.</li>
                        </ul>
                    </div>
                )}
            </motion.div>
        </section>
    );
}

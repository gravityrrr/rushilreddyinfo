"use client";

import Footer from "@/components/ui/Footer";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Phone } from "lucide-react";
import InteractiveIcon from "@/components/ui/InteractiveIcon";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-background pt-32 pb-0 flex flex-col justify-between">
            <section className="w-full max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 md:gap-24 items-start mb-20 md:mb-0 flex-grow">
                {/* Visual / Text Column */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-xl md:text-2xl font-mono text-neutral-600 uppercase tracking-widest block mb-8">
                        Contact
                    </span>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-heading leading-[0.9] tracking-tighter mb-12">
                        Let&apos;s <br />
                        <span className="text-white">Build Together.</span>
                    </h1>
                </motion.div>

                {/* Details Column */}
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="space-y-8 md:pt-4 flex flex-col items-start"
                >
                    {/* Email */}
                    <InteractiveIcon
                        icon={<Mail size={32} />}
                        label="Email"
                        value="rushilravireddy@gmail.com"
                        isEmail={true}
                    />

                    {/* Phone */}
                    <InteractiveIcon
                        icon={<Phone size={32} />}
                        label="Phone"
                        value="6362703819"
                        href="tel:6362703819"
                    />

                    {/* GitHub */}
                    <InteractiveIcon
                        icon={<Github size={32} />}
                        label="GitHub"
                        value="gravityrrr"
                        href="https://github.com/gravityrrr"
                    />

                    {/* LinkedIn */}
                    <InteractiveIcon
                        icon={<Linkedin size={32} />}
                        label="LinkedIn"
                        value="Rushil Reddy"
                        href="https://www.linkedin.com/in/rushil-reddy-5a9048373/"
                    />
                </motion.div>
            </section>

            <Footer />
        </main>
    );
}

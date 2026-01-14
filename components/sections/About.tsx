"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export function About() {
    return (
        <section id="about" className="py-24 bg-slate-900 overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="flex-1"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold font-display text-white mb-6">
                            Building Africa&apos;s <span className="text-emerald-500">Digital Backbone</span>
                        </h2>
                        <p className="text-slate-400 text-lg leading-relaxed mb-8">
                            At TechBridge, we don&apos;t just manage servers; we architect the foundation of your future business.
                            Our team of elite Kenyan engineers combines local insight with global standards to deliver
                            infrastructure that scales as fast as your ambition.
                        </p>

                        <div className="space-y-4 mb-8">
                            {["Pan-African Reach", "24/7 Local Support", "Enterprise-Grade Security"].map((item) => (
                                <div key={item} className="flex items-center gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                                    <span className="text-slate-300 font-medium">{item}</span>
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-3 gap-8 py-8 border-y border-slate-800">
                            {[
                                { label: "Clients", value: "150+" },
                                { label: "Uptime", value: "99.9%" },
                                { label: "Projects", value: "300+" },
                            ].map((stat) => (
                                <div key={stat.label}>
                                    <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                                    <div className="text-sm text-slate-500">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Graphical Element */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="flex-1 w-full max-w-lg lg:max-w-none"
                    >
                        <div className="relative aspect-square rounded-2xl bg-gradient-to-br from-emerald-500/20 to-indigo-500/20 p-8 border border-slate-800 backdrop-blur-3xl">
                            <div className="absolute inset-0 bg-slate-950/50 rounded-2xl" />
                            <div className="relative z-10 grid grid-cols-2 gap-4 h-full">
                                <div className="bg-slate-900/80 rounded-xl p-4 border border-slate-800 animate-pulse" style={{ animationDuration: '3s' }} />
                                <div className="bg-emerald-500/10 rounded-xl p-4 border border-emerald-500/20" />
                                <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700" />
                                <div className="bg-indigo-500/10 rounded-xl p-4 border border-indigo-500/20 animate-pulse" style={{ animationDuration: '4s' }} />
                            </div>

                            {/* Floating Badge */}
                            <div className="absolute -bottom-6 -right-6 bg-slate-900 p-4 rounded-xl border border-slate-800 shadow-xl">
                                <div className="flex items-center gap-3">
                                    <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                                    <span className="text-sm font-medium text-white">Systems Operational</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

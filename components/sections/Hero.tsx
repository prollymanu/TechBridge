"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

const techs = ["AWS", "Azure", "Google Cloud", "Kubernetes", "Docker", "Terraform", "Next.js", "React", "Node.js", "PostgreSQL"];

export function Hero() {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20 pb-20">
            {/* Background Elements */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] mix-blend-screen animate-pulse" />
                <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px] mix-blend-screen" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(15,23,42,0)_0%,rgba(15,23,42,1)_100%)] z-10" />
            </div>

            <div className="container relative z-10 px-4 md:px-6 mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 px-3 py-1 mb-8 rounded-full bg-emerald-500/10 border border-emerald-500/20 backdrop-blur-sm text-sm text-emerald-400"
                >
                    <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    Status: Available for New Contracts
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="max-w-4xl mx-auto text-5xl md:text-7xl font-bold font-display tracking-tight text-white mb-6 leading-tight"
                >
                    Scalable <span className="text-emerald-500">Cloud</span> & <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
                        Intelligent
                    </span>{" "}
                    Infrastructure
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 mb-10 leading-relaxed"
                >
                    We architect, build, and manage secure cloud environments for forward-thinking African enterprises.
                    Move faster, scale smarter, and secure your digital future.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
                >
                    <Link href="#contact">
                        <Button size="lg" className="group min-w-[240px] h-14 text-lg shadow-emerald-900/40 hover:scale-105 transition-transform">
                            Book a Consultation
                            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </Link>
                </motion.div>

                {/* Tech Stack Ticker */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="border-t border-slate-800 pt-10"
                >
                    <p className="text-sm font-medium text-slate-500 mb-6 uppercase tracking-widest">Powered by Modern Tech</p>
                    <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 opacity-70">
                        {techs.map((tech) => (
                            <span key={tech} className="text-slate-400 font-medium hover:text-white transition-colors cursor-default">
                                {tech}
                            </span>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Abstract Grid/Lines */}
            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-opacity-20"></div>
        </section>
    );
}

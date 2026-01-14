"use client";

import { motion } from "framer-motion";
import { Cloud, Server, Shield, BrainCircuit, ArrowUpRight, Code2, Briefcase } from "lucide-react";

const services = [
    {
        icon: Briefcase,
        title: "IT Consultancy & Strategy",
        description: "Expert guidance on digital transformation, roadmap planning, and technology stack selection for high-impact results.",
    },
    {
        icon: Code2,
        title: "Full Stack Development",
        description: "End-to-end web and mobile application development using modern frameworks (Next.js, React, Node.js).",
    },
    {
        icon: Cloud,
        title: "Cloud Migration",
        description: "Seamlessly transition your legacy infrastructure to AWS, Azure, or Google Cloud with zero downtime strategies.",
    },
    {
        icon: Server,
        title: "DevOps & Automation",
        description: "Accelerate deployment cycles with CI/CD pipelines, containerization (Docker/K8s), and Infrastructure as Code.",
    },
    {
        icon: Shield,
        title: "Cyber Security",
        description: "Fortify your digital assets with bank-grade security protocols, threat monitoring, and compliance auditing.",
    },
    {
        icon: BrainCircuit,
        title: "Data Analytics & AI",
        description: "Leverage machine learning and big data to unlock actionable insights and drive business growth.",
    },
];

export function Services() {
    return (
        <section id="services" className="py-24 bg-slate-950 relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-3xl md:text-5xl font-bold font-display text-white mb-4"
                    >
                        Our Core <span className="text-emerald-500">Expertise</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-slate-400 max-w-2xl mx-auto text-lg"
                    >
                        Available for contracts and long-term partnerships. Delivering enterprise-grade solutions for the African market.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group relative p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-emerald-500/50 transition-colors backdrop-blur-sm"
                        >
                            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                            <div className="relative z-10">
                                <div className="w-12 h-12 rounded-lg bg-emerald-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                    <service.icon className="w-6 h-6 text-emerald-500" />
                                </div>

                                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">
                                    {service.title}
                                </h3>

                                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                                    {service.description}
                                </p>

                                <div className="flex items-center text-sm font-medium text-emerald-500 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                                    Learn more <ArrowUpRight className="w-4 h-4 ml-1" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

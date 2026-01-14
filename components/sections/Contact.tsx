"use client";

import { Button } from "@/components/ui/button";
import { Send, Mail, CheckCircle2 } from "lucide-react";

export function Contact() {
    return (
        <section id="contact" className="py-24 bg-slate-950">
            <div className="container mx-auto px-4 md:px-6">
                <div className="max-w-4xl mx-auto bg-slate-900 rounded-3xl overflow-hidden border border-slate-800">
                    <div className="grid grid-cols-1 md:grid-cols-2">

                        {/* Contact Info / Decor */}
                        <div className="p-10 bg-gradient-to-br from-emerald-900/20 to-slate-900 flex flex-col justify-between relative overflow-hidden">
                            {/* Decorative blob */}
                            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.1)_0%,transparent_50%)]" />

                            <div className="relative z-10">
                                <h3 className="text-2xl font-bold font-display text-white mb-4">Partner with Excellence</h3>
                                <p className="text-slate-400 mb-8 leading-relaxed">
                                    Ready to transform your infrastructure? Whether you need a full-scale cloud migration or a dedicated DevOps team, we deliver results that matter.
                                </p>

                                <div className="space-y-4 mb-8">
                                    <div className="flex items-center gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                                        <span className="text-slate-300 text-sm">Response within 24 hours</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                                        <span className="text-slate-300 text-sm">NDA Protected Consultations</span>
                                    </div>
                                </div>
                            </div>

                            <div className="relative z-10">
                                <p className="text-sm text-slate-500 mb-2 font-medium uppercase tracking-wider">Direct Email Channel</p>
                                <a
                                    href="mailto:projects@techbridge.africa"
                                    className="flex items-center gap-3 text-white hover:text-emerald-400 transition-colors group"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center group-hover:scale-105 transition-transform">
                                        <Mail className="w-6 h-6 text-emerald-500" />
                                    </div>
                                    <span className="text-lg font-medium">projects@techbridge.africa</span>
                                </a>
                            </div>
                        </div>

                        {/* Form */}
                        <div className="p-10">
                            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-300">First Name</label>
                                        <input
                                            type="text"
                                            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                                            placeholder="John"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-300">Last Name</label>
                                        <input
                                            type="text"
                                            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                                            placeholder="Doe"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-300">Email</label>
                                    <input
                                        type="email"
                                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                                        placeholder="john@company.com"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-300">Project Details</label>
                                    <textarea
                                        rows={4}
                                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500 transition-colors resize-none"
                                        placeholder="Tell us about your goals, timeline, and requirements..."
                                    />
                                </div>

                                <Button className="w-full gap-2 h-12 text-base">
                                    Send Inquiry
                                    <Send className="w-4 h-4" />
                                </Button>
                                <p className="text-xs text-slate-500 text-center mt-4">
                                    By contacting us, you agree to our privacy policy. Your data is secure.
                                </p>
                            </form>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}

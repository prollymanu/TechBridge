import Link from "next/link";
import { Cloud, Twitter, Linkedin, Facebook, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-slate-950 border-t border-slate-800 pt-16 pb-8">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand Column */}
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500/10">
                                <Cloud className="w-5 h-5 text-emerald-500" />
                            </div>
                            <span className="text-xl font-bold font-display tracking-tight text-white">
                                TechBridge<span className="text-emerald-500">.</span>
                            </span>
                        </Link>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Empowering African enterprises with next-generation cloud infrastructure,
                            scalable architecture, and robust DevOps practices.
                        </p>
                        <div className="flex items-center gap-4 pt-2">
                            <SocialLink href="#" icon={<Twitter size={18} />} />
                            <SocialLink href="#" icon={<Linkedin size={18} />} />
                            <SocialLink href="#" icon={<Facebook size={18} />} />
                        </div>
                    </div>

                    {/* Solutions */}
                    <div>
                        <h3 className="text-white font-bold mb-6">Solutions</h3>
                        <ul className="space-y-3">
                            <FooterLink href="#">Cloud Migration</FooterLink>
                            <FooterLink href="#">DevOps Automation</FooterLink>
                            <FooterLink href="#">Cyber Security</FooterLink>
                            <FooterLink href="#">Data Analytics</FooterLink>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h3 className="text-white font-bold mb-6">Company</h3>
                        <ul className="space-y-3">
                            <FooterLink href="#">About Us</FooterLink>
                            <FooterLink href="#">Careers</FooterLink>
                            <FooterLink href="#">Blog</FooterLink>
                            <FooterLink href="#">Contact</FooterLink>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-white font-bold mb-6">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-slate-400 text-sm">
                                <MapPin size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                                <span>Nairobi Garage, Pinetree Plaza,<br />Nairobi, Kenya</span>
                            </li>
                            <li className="flex items-center gap-3 text-slate-400 text-sm">
                                <Mail size={18} className="text-emerald-500 shrink-0" />
                                <span>hello@techbridge.africa</span>
                            </li>
                            <li className="flex items-center gap-3 text-slate-400 text-sm">
                                <Phone size={18} className="text-emerald-500 shrink-0" />
                                <span>+254 700 123 456</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-slate-500 text-sm">
                        &copy; {new Date().getFullYear()} TechBridge Africa. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <Link href="#" className="text-slate-500 hover:text-white text-sm transition-colors">Privacy Policy</Link>
                        <Link href="#" className="text-slate-500 hover:text-white text-sm transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}

function SocialLink({ href, icon }: { href: string; icon: React.ReactNode }) {
    return (
        <Link
            href={href}
            className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-emerald-500 hover:bg-emerald-500/10 transition-all duration-300"
        >
            {icon}
        </Link>
    );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
    return (
        <li>
            <Link href={href} className="text-slate-400 hover:text-emerald-400 text-sm transition-colors">
                {children}
            </Link>
        </li>
    );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Lock, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
    { label: "Home", href: "#home" },
    { label: "Service", href: "#services" },
    { label: "API", href: "#stats" },
    { label: "About Us", href: "#stats" },
    { label: "Contact Us", href: "#contact" },
    { label: "Blog", href: "#blog" },
];

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [isLightAccent, setIsLightAccent] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full bg-[#050505]/80 backdrop-blur-md border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                {/* Brand Logo */}
                <Link href="#home" className="text-xl font-bold tracking-tight text-white">
                    Inforisen
                </Link>

                {/* Desktop Nav Links */}
                <nav className="hidden md:flex items-center gap-8">
                    {NAV_LINKS.map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className="text-sm text-neutral-300 hover:text-[#ff7a2f] transition-colors duration-200"
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                {/* Right Actions */}
                <div className="hidden md:flex items-center gap-4">
                    <button
                        type="button"
                        className="flex items-center gap-2 text-sm text-neutral-200 hover:text-[#ff7a2f] transition-colors cursor-pointer"
                    >
                        <Lock className="w-4 h-4 text-neutral-400" />
                        <span>Sign Up</span>
                    </button>

                    {/* Interactive Toggle Graphic */}
                    <motion.button
                        type="button"
                        aria-label="Toggle theme"
                        whileTap={{ scale: 0.92 }}
                        onClick={() => setIsLightAccent((prev) => !prev)}
                        className="relative rounded-full overflow-hidden border border-orange-400/30 shadow-[0_0_15px_rgba(255,140,59,0.25)] cursor-pointer"
                    >
                        <Image
                            src="/assets/Toggle.png"
                            alt="Theme Toggle"
                            width={52}
                            height={28}
                            className={`object-cover transition-all duration-300 ${isLightAccent ? "brightness-110 hue-rotate-15" : ""
                                }`}
                        />
                    </motion.button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    type="button"
                    aria-label="Toggle menu"
                    onClick={() => setMobileOpen((prev) => !prev)}
                    className="md:hidden p-2 text-neutral-200 hover:text-[#ff7a2f]"
                >
                    {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Drawer */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-[#0b0b0b] border-b border-white/10 overflow-hidden"
                    >
                        <div className="px-6 py-5 flex flex-col gap-4">
                            {NAV_LINKS.map((item) => (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="text-base text-neutral-300 hover:text-[#ff7a2f] transition-colors"
                                >
                                    {item.label}
                                </Link>
                            ))}
                            <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                                <button
                                    type="button"
                                    className="flex items-center gap-2 text-sm text-neutral-200"
                                >
                                    <Lock className="w-4 h-4" />
                                    <span>Sign Up</span>
                                </button>
                                <Image
                                    src="/images/Toggle.png"
                                    alt="Theme Toggle"
                                    width={48}
                                    height={26}
                                    className="rounded-full"
                                />
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
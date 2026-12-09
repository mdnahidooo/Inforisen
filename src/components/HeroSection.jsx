"use client";

import Image from "next/image";
import { Button } from "@heroui/react";
import { Lock } from "lucide-react";
import { motion } from "framer-motion";
import GlowButton from "./ui/GlowButton";

export default function HeroSection() {
    return (
        <section
            id="home"
            className="relative min-h-[calc(100vh-5rem)] flex items-center overflow-hidden bg-[#050505] py-12 lg:py-20"
        >
            {/* Dotted Globe Background */}
            <div className="absolute inset-0 pointer-events-none select-none">
                <Image
                    src="/assets/bg.png"
                    alt="Global SMM Network"
                    fill
                    priority
                    className="object-cover object-center opacity-90"
                />
                {/* Smooth fade into the next section */}
                <div className="absolute inset-0 bg-linear-to-t from-[#050505] via-transparent to-[#050505]/60" />
            </div>

            {/* Main Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                {/* Left Copy */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="lg:col-span-6 space-y-6 text-center lg:text-left"
                >
                    <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#1a110b]/90 border border-[#ff7a2f]/30 text-[11px] font-medium tracking-wider uppercase text-[#ff8c3b]">
                        World&apos;s #1 SMM PANEL
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.12] tracking-tight text-white">
                        World&apos;s Best and{" "}
                        <span className="text-[#ff7a2f]">Cheapest SMM Panel</span>{" "}
                        Services Provider
                    </h1>

                    <div className="space-y-2 text-sm sm:text-base text-neutral-300 max-w-xl mx-auto lg:mx-0">
                        <p>
                            4,562+ services across 12 platforms. 2.4M+ orders delivered.
                            Starting at $0.01/1K. Orders begin in 1 minute.
                        </p>
                        <p className="text-neutral-200 font-medium">
                            Special Offer: Deposit $100 and get a 5% Bonus Instantly.
                        </p>
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                        <GlowButton>
                            <span className="flex items-center gap-2">
                                <Lock className="w-4 h-4" />
                                Sign In
                            </span>
                        </GlowButton>

                        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                            <Button
                                variant="bordered"
                                className="rounded-xl px-6 py-3 h-auto text-sm font-medium text-white border border-orange-500/40 bg-[#0d0d0d]/80 hover:border-[#ff7a2f] hover:bg-[#17120e] transition-colors cursor-pointer"
                            >
                                Create An Account
                            </Button>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Right Visual */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
                    className="lg:col-span-6 flex justify-center lg:justify-end"
                >
                    <motion.div
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                        className="relative w-full max-w-130"
                    >
                        <Image
                            src="/assets/Hero-Image.png"
                            alt="Inforisen Growth Analytics"
                            width={620}
                            height={640}
                            priority
                            className="w-full h-auto object-contain mix-blend-lighten [mask-image:radial-gradient(ellipse_at_center,black_70%,transparent_100%)]"
                        />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
} 
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import GlowButton from "./ui/GlowButton";

export default function StorySection() {
    return (
        <section className="relative py-20 lg:py-28 bg-[#050505] overflow-hidden">
            {/* Subtle Top-Right Diagonal Warm Light */}
            <div className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-[#ff6b1a]/15 blur-[140px]" />

            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                {/* Left Story Copy */}
                <motion.div
                    initial={{ opacity: 0, x: -24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="lg:col-span-6 space-y-5"
                >
                    <Image
                        src="/assets/sparkling.png"
                        alt=""
                        width={80}
                        height={20}
                        className="h-4 w-auto object-contain mix-blend-screen"
                    />

                    <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#1a110b] border border-[#ff7a2f]/30 text-[11px] font-medium text-[#ff8c3b]">
                        SMM Panel Services Provider
                    </div>

                    <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-white leading-tight">
                        The Story Behind{" "}
                        <span className="text-[#ff7a2f]">Inforisen</span>
                    </h2>

                    <div className="space-y-4 text-xs sm:text-sm text-neutral-300 leading-relaxed max-w-lg">
                        <p>
                            Inforisen started in 2020 after our founder experienced overpriced
                            panels, frequent scams, slow delivery, and poor refunds firsthand.
                            So we built what the market was missing.
                        </p>
                        <p>
                            Today, a team of 10 runs the platform 24/7, delivering 2.4M+
                            orders across 20+ countries, including the USA, UK, India,
                            Thailand, Philippines, and Nigeria. We never ask for your password
                            or bank details. Our Trade License is publicly listed, and every
                            transaction runs through verified payment gateways.
                        </p>
                        <p className="text-neutral-200">
                            We exist because resellers, creators, and businesses deserve a
                            panel they can actually trust.
                        </p>
                    </div>

                    <div className="pt-2">
                        <GlowButton>
                            <span className="flex items-center gap-2">
                                <Lock className="w-4 h-4" />
                                Sign Up for Free
                            </span>
                        </GlowButton>
                    </div>
                </motion.div>

                {/* Right BitCoin Graphic + Grid Backdrop */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.94 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="lg:col-span-6 relative flex items-center justify-center"
                >
                    {/* Subtle Square Grid Behind the Rings */}
                    <div
                        className="pointer-events-none absolute inset-0 opacity-20 [mask-image:radial-gradient(circle_at_center,black_40%,transparent_75%)]"
                        style={{
                            backgroundImage:
                                "linear-gradient(to right, rgba(255,122,47,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,122,47,0.25) 1px, transparent 1px)",
                            backgroundSize: "36px 36px",
                        }}
                    />

                    <motion.div
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                        className="relative z-10 w-full max-w-[440px]"
                    >
                        <Image
                            src="/assets/BitCoin.png"
                            alt="Inforisen Trusted Payments"
                            width={480}
                            height={440}
                            className="w-full h-auto object-contain"
                        />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
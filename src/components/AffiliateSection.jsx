"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import GlowButton from "./ui/GlowButton";

export default function AffiliateSection() {
    return (
        <section className="relative py-20 lg:py-24 bg-[#050505] overflow-hidden">
            {/* Subtle Top-Right Warm Diagonal Glow */}
            <div className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-[#ff6b1a]/15 blur-[140px]" />

            {/* Center Grid Backdrop (Vector (2).png) */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center select-none">
                <Image
                    src="/assets/Vector (2).png"
                    alt=""
                    fill
                    className="object-contain object-center opacity-70 mix-blend-screen"
                />
            </div>

            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                {/* Left Copy */}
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
                        Affiliate &amp; Child Panel
                    </div>

                    <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-white leading-snug">
                        Want To Earn Money With{" "}
                        <span className="font-mono text-[#ff7a2f]">
                            Affiliate &amp; Child Panel In Bangladesh?
                        </span>
                    </h2>

                    <div className="space-y-3 text-xs sm:text-sm text-neutral-300 leading-relaxed max-w-lg">
                        <p>
                            If you&apos;re interested in partnering with us and starting to
                            earn through our Affiliate or Child Panel program, this is the
                            perfect opportunity for you. We provide high profit margins, a
                            private child panel setup, and a super easy earning system — even
                            if you have no technical skills.
                        </p>
                        <p className="text-neutral-200 font-medium">
                            Contact Us Now &amp; Start Earning Instantly (Limited Offer).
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

                {/* Right Illustration */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="lg:col-span-6 flex justify-center lg:justify-end"
                >
                    <motion.div
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                        className="relative w-full max-w-[440px]"
                    >
                        <Image
                            src="/assets/Want-to-Earn-Money-with-Affiliate -&-Child-Panel-in-Bangladesh_.png"
                            alt="Affiliate & Child Panel Program"
                            width={480}
                            height={500}
                            className="w-full h-auto object-contain mix-blend-lighten [mask-image:radial-gradient(ellipse_at_center,black_75%,transparent_100%)]"
                        />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
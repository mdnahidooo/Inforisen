"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import GlowButton from "./ui/GlowButton";

// Adjust filenames to match your exact files in public/assets/
const PAYMENT_NODES = [
    // Inner Ring
    { id: "amex", name: "American Express", src: "/assets/american-express.png", pos: "left-[21%] top-[24%]" },
    { id: "nexus", name: "DBBL Nexus", src: "/assets/Nexus pay.png", pos: "left-1/2 -translate-x-1/2 top-[43%]" },
    { id: "mastercard", name: "Mastercard", src: "/assets/mastercard.png", pos: "right-[21%] top-[24%]" },
    // Middle Ring
    { id: "bkash", name: "bKash", src: "/assets/Bkash.png", pos: "left-[32%] top-[59%]" },
    { id: "nagad", name: "Nagad", src: "/assets/Nagad.png", pos: "right-[32%] top-[59%]" },
    // Outer Ring
    { id: "visa", name: "Visa", src: "/assets/Visa.png", pos: "left-[10%] top-[69%]" },
    { id: "unionpay", name: "UnionPay", src: "/assets/UnionPay.png", pos: "left-1/2 -translate-x-1/2 top-[80%]" },
    { id: "upay", name: "Upay", src: "/assets/Upay.png", pos: "right-[10%] top-[69%]" },
];

const ORBIT_DOTS = [
    "left-[28%] top-[41%]",
    "right-[40%] top-[41%]",
    "left-[15%] top-[49%]",
    "left-1/2 top-[65%]",
    "right-[22%] top-[55%]",
    "left-[25%] top-[81%]",
    "right-[38%] top-[85%]",
];

export default function PaymentMethodsSection() {
    return (
        <section
            id="payment-methods"
            className="relative py-16 lg:py-20 bg-[#050505] overflow-hidden"
        >
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mx-auto space-y-3 mb-8">
                    <div className="flex justify-center">
                        <Image
                            src="/assets/sparkling.png"
                            alt=""
                            width={80}
                            height={20}
                            className="h-4 w-auto object-contain mix-blend-screen"
                        />
                    </div>

                    <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#1a110b] border border-[#ff7a2f]/30 text-[11px] font-medium text-[#ff8c3b]">
                        Payment Methods
                    </div>

                    <h2 className="font-mono text-xl sm:text-2xl lg:text-3xl font-bold text-[#ff7a2f]">
                        10+ Payment Methods Available
                        <span className="block font-sans text-white mt-1 font-semibold">
                            For International User and Local Users
                        </span>
                    </h2>

                    <p className="text-[11px] sm:text-xs text-neutral-400 leading-relaxed max-w-2xl mx-auto">
                        Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket,
                        Upay, OK Wallet, Tap, Islamic Wallet, CellFin, MTB, CityTouch,
                        Dmoney, MCash, DBL Nexus, and MeghnaPlay — all accepted. Every
                        transaction is verified through Pay Station and EPS gateways.
                    </p>

                    <div className="pt-3">
                        <GlowButton>
                            <span className="flex items-center gap-2">
                                Create An Account
                                <ArrowUpRight className="w-4 h-4" />
                            </span>
                        </GlowButton>
                    </div>
                </div>

                {/* Desktop / Tablet 3-Ring Elliptical Orbit Vector */}
                <div className="hidden sm:block relative w-full max-w-4xl mx-auto h-[360px] md:h-[400px] mt-4 select-none">
                    {/* Outer Ellipse Ring (Ring 3) */}
                    <div
                        className="absolute left-1/2 -translate-x-1/2 bottom-4 w-[92%] h-[250px] rounded-[100%] border border-[#ff7a2f]/15 pointer-events-none"
                        style={{
                            background:
                                "radial-gradient(ellipse at 50% 100%, rgba(255, 122, 47, 0.14) 0%, rgba(28, 18, 12, 0.45) 55%, transparent 85%)",
                        }}
                    />

                    {/* Middle Ellipse Ring (Ring 2) */}
                    <div
                        className="absolute left-1/2 -translate-x-1/2 bottom-[72px] w-[72%] h-[200px] rounded-[100%] border border-[#ff7a2f]/15 pointer-events-none"
                        style={{
                            background:
                                "radial-gradient(ellipse at 50% 100%, rgba(255, 122, 47, 0.16) 0%, rgba(24, 16, 11, 0.45) 55%, transparent 85%)",
                        }}
                    />

                    {/* Inner Ellipse Ring (Ring 1) */}
                    <div
                        className="absolute left-1/2 -translate-x-1/2 bottom-[140px] w-[52%] h-[155px] rounded-[100%] border border-[#ff7a2f]/20 pointer-events-none"
                        style={{
                            background:
                                "radial-gradient(ellipse at 50% 100%, rgba(255, 122, 47, 0.2) 0%, rgba(20, 14, 10, 0.5) 60%, transparent 90%)",
                        }}
                    />

                    {/* Subtle Glowing Orbit Dots */}
                    {ORBIT_DOTS.map((dotPos, idx) => (
                        <motion.span
                            key={idx}
                            animate={{ opacity: [0.4, 1, 0.4], scale: [0.9, 1.2, 0.9] }}
                            transition={{ duration: 2.5, repeat: Infinity, delay: idx * 0.3 }}
                            className={`absolute ${dotPos} w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)] pointer-events-none`}
                        />
                    ))}

                    {/* 8 Payment Method Badges */}
                    {PAYMENT_NODES.map((item, idx) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: idx * 0.06 }}
                            whileHover={{ scale: 1.14, y: -4 }}
                            className={`absolute ${item.pos} z-10`}
                        >
                            <div
                                title={item.name}
                                className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white p-2 flex items-center justify-center shadow-[0_0_24px_rgba(255,255,255,0.35)] border border-white/80 cursor-pointer"
                            >
                                <Image
                                    src={item.src}
                                    alt={item.name}
                                    width={44}
                                    height={44}
                                    className="w-full h-full object-contain"
                                />
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Mobile Clean Grid Fallback */}
                <div className="sm:hidden grid grid-cols-4 gap-4 mt-8 justify-items-center">
                    {PAYMENT_NODES.map((item) => (
                        <div
                            key={item.id}
                            className="w-12 h-12 rounded-full bg-white p-2 flex items-center justify-center shadow-[0_0_16px_rgba(255,255,255,0.25)]"
                        >
                            <Image
                                src={item.src}
                                alt={item.name}
                                width={40}
                                height={40}
                                className="w-full h-full object-contain"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
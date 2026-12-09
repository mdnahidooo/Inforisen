"use client";

import Image from "next/image";
import { Card } from "@heroui/react";
import { motion } from "framer-motion";
import {
    ArrowUpRight,
    Star,
    BarChart3,
    Rocket,
    CircleDollarSign,
    Smartphone,
    Clock,
    PhoneCall,
    Coins,
    Globe,
} from "lucide-react";
import GlowButton from "./ui/GlowButton";

const ADVANTAGES = [
    {
        title: "High-Quality Engagements",
        icon: Star,
        iconColor: "text-amber-400",
        description:
            "Every service on our panel delivers real-looking engagement backed by both real accounts and bot-based sources, whichever fits your goal. Drop rates stay below 5% across most services, meaning the numbers you order hold after delivery. Whether you need volume at speed or quality that lasts, both options are available on the same panel.",
    },
    {
        title: "Wide Range of Services",
        icon: BarChart3,
        iconColor: "text-emerald-400",
        description:
            "From Instagram and TikTok to LinkedIn, Spotify, Discord, Threads, and even website traffic, our SMM panel covers every major platform in one place. No need to juggle multiple providers for different campaigns.",
    },
    {
        title: "User-Friendly Dashboard",
        icon: Rocket,
        iconColor: "text-sky-400",
        description:
            "Everything runs from one dashboard: add funds, place orders, track deliveries, check refunds, raise support tickets, and stay updated on announcements, all from desktop or mobile. No complicated navigation, no switching between pages. First-time users find their way around without any guidance.",
    },
    {
        title: "Cost-Effective SMM Services (From $0.01)",
        icon: CircleDollarSign,
        iconColor: "text-green-400",
        description:
            "You do not need a big budget to grow on social media. Every service on our panel starts at just $0.01, with a minimum order of 100 units, so you can test any service without overspending. Regular buyers get exclusive discounts, and bulk orders run at wholesale rates, meaning the more you order, the more you save.",
    },
    {
        title: "10+ methods Payment Systems",
        icon: Smartphone,
        iconColor: "text-orange-400",
        description:
            "Pay your way with Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, CellFin, MTB, Dmoney, MCash, and more. Whether you are paying from Bangladesh or anywhere internationally, a familiar option is always available. Every deposit is instant and fee-free, verified through Pay Station and EPS gateways.",
    },
    {
        title: "Orders start in 1 minute",
        icon: Clock,
        iconColor: "text-purple-400",
        description:
            "Most orders start within 1 minute of placement. Every service page lists its own delivery speed upfront, so you always know what to expect before ordering. No guessing, no waiting around for updates, just place your order and watch it run live from your dashboard.",
    },
    {
        title: "Avg response under 5 minutes (24/7 Support)",
        icon: PhoneCall,
        iconColor: "text-blue-400",
        description:
            "Our support team is available around the clock across Telegram and Facebook. Reach us on Telegram, and most responses come back instantly—maximum wait time is 5 minutes. Whether you are troubleshooting an order at midnight or managing a campaign over the weekend, someone is always ready. Support is available in English, Bangla, Hindi, and Urdu.",
    },
    {
        title: "Refund Opportunity",
        icon: Coins,
        iconColor: "text-yellow-400",
        description:
            "Every order on our panel is covered. If your order fails, delivers partially, or runs into a payment issue, you are eligible for a refund, no exceptions. Submit your request directly from the dashboard or contact our support team, and the amount gets credited to your panel balance within 12 hours. Every service qualifies, no fine print.",
    },
    {
        title: "Country-Specific Services",
        icon: Globe,
        iconColor: "text-cyan-400",
        description:
            "Not all engagement is equal. Our panel offers country-specific services across 20+ countries, including the USA, UK, India, Brazil, the Arab, and more. So, your followers, likes, and views come from the audience that actually matters to your campaign.",
    },
];

export default function AdvantagesSection() {
    return (
        <section className="relative py-20 lg:py-28 bg-[#050505] overflow-hidden">
            {/* Vector 3.jpg Bow-Tie Glow Backdrop */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center select-none">
                <Image
                    src="/assets/Vector3.png"
                    alt=""
                    fill
                    className="object-cover object-center opacity-85 mix-blend-screen"
                />
            </div>

            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mx-auto space-y-3 mb-14">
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
                        The key Power
                    </div>

                    <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-white leading-tight">
                        Advantages of Using{" "}
                        <span className="font-mono text-[#ff7a2f]">
                            Our Top SMM Panels Services
                        </span>
                    </h2>

                    <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-xl mx-auto">
                        Every order you place on our premium SMM panel comes backed by
                        quality delivery, competitive pricing, and support that keeps your
                        campaigns running without interruption.
                    </p>
                </div>

                {/* 3x3 Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {ADVANTAGES.map((item, idx) => {
                        const Icon = item.icon;
                        return (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 18 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.35, delay: idx * 0.05 }}
                                whileHover={{ y: -4 }}
                            >
                                <Card className="h-full rounded-2xl bg-[#0e0c0a]/80 backdrop-blur-sm border border-[#ff7a2f]/25 hover:border-[#ff7a2f]/60 transition-colors">
                                    <Card.Content className="p-6 flex flex-col gap-4">
                                        <div className="w-11 h-11 rounded-xl bg-[#1a1613] border border-[#ff7a2f]/30 flex items-center justify-center">
                                            <Icon className={`w-5 h-5 ${item.iconColor}`} />
                                        </div>

                                        <div className="space-y-2">
                                            <h3 className="text-sm sm:text-base font-bold text-[#ff7a2f]">
                                                {item.title}
                                            </h3>
                                            <p className="text-xs text-neutral-300 leading-relaxed">
                                                {item.description}
                                            </p>
                                        </div>
                                    </Card.Content>
                                </Card>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Bottom CTA */}
                <div className="mt-12 flex justify-center">
                    <GlowButton>
                        <span className="flex items-center gap-2">
                            Buy Now
                            <ArrowUpRight className="w-4 h-4" />
                        </span>
                    </GlowButton>
                </div>
            </div>
        </section>
    );
}
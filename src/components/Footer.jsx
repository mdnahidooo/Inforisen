"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const SOCIAL_LINKS = [
    { name: "Facebook", src: "/assets/fb.jpg", href: "#" },
    { name: "Instagram", src: "/assets/instagram.jpg", href: "#" },
    { name: "LinkedIn", src: "/assets/linkedin.jpg", href: "#" },
    { name: "X (Twitter)", src: "/assets/twitter.jpg", href: "#" },
    { name: "TikTok", src: "/assets/tiktok.jpg", href: "#" },
    { name: "Telegram", src: "/assets/telegram.jpg", href: "#" },
];

const FOOTER_COLUMNS = [
    {
        title: "Quick Links",
        links: [
            { label: "Home", href: "#home" },
            { label: "Services", href: "#services" },
            { label: "Sign Up", href: "#home" },
        ],
    },
    {
        title: "Help",
        links: [
            { label: "API", href: "#features" },
            { label: "Payment Method", href: "#payment-methods" },
            { label: "Blog", href: "#blog" },
            { label: "Tutorial Video", href: "#how-it-works" },
        ],
    },
    {
        title: "Our Services",
        links: [
            { label: "Facebook SMM Panel", href: "#services" },
            { label: "Youtube SMM Channel", href: "#services" },
            { label: "TikTok SMM Channel", href: "#services" },
            { label: "X(Twitter) SMM Channel", href: "#services" },
            { label: "Telegram SMM Channel", href: "#services" },
            { label: "Spotify SMM Channel", href: "#services" },
        ],
    },
    {
        title: "Service Area",
        links: [
            { label: "SMM Panel BD", href: "#countries" },
            { label: "SMM Panel UK", href: "#countries" },
            { label: "SMM Panel India", href: "#countries" },
            { label: "SMM Panel Indonesia", href: "#countries" },
            { label: "SMM Panel Thailand", href: "#countries" },
            { label: "SMM Panel Pakistan", href: "#countries" },
        ],
    },
];

export default function Footer() {
    return (
        <footer className="relative pt-16 bg-[#050505] overflow-hidden border-t border-white/5">
            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Top Row: Logo + Description & Social Icons */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8">
                    <div className="space-y-3 max-w-sm">
                        <Image
                            src="/assets/Inforisen logo.png"
                            alt="Inforisen"
                            width={160}
                            height={40}
                            className="h-9 w-auto object-contain"
                        />
                        <p className="text-xs text-neutral-400 leading-relaxed">
                            We are the World&apos;s best and cheapest wholesale SMM Panel
                            services provider. All of our panels are cost-effective and
                            genuine, with no bots or fake content.
                        </p>
                    </div>

                    <div className="space-y-2.5">
                        <p className="text-xs font-medium text-[#ff7a2f]">
                            Follow Us On Social Media
                        </p>
                        <div className="flex items-center gap-2">
                            {SOCIAL_LINKS.map((social) => (
                                <motion.a
                                    key={social.name}
                                    href={social.href}
                                    aria-label={social.name}
                                    whileHover={{ y: -2, scale: 1.06 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="w-8 h-8 rounded-lg bg-[#120e0b] border border-[#ff7a2f]/35 hover:border-[#ff7a2f] flex items-center justify-center p-1.5 transition-colors"
                                >
                                    <Image
                                        src={social.src}
                                        alt={social.name}
                                        width={20}
                                        height={20}
                                        className="w-full h-full object-contain rounded-full mix-blend-lighten"
                                    />
                                </motion.a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Orange Divider */}
                <div className="h-px w-full bg-gradient-to-r from-[#ff7a2f]/40 via-[#ff7a2f]/60 to-[#ff7a2f]/20 mb-10" />

                {/* 5-Column Links Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-12">
                    {/* Address & Email */}
                    <div className="lg:col-span-4 space-y-5">
                        <div className="space-y-1.5">
                            <h3 className="text-xs font-semibold text-[#ff7a2f]">Address</h3>
                            <p className="text-xs text-neutral-300 leading-relaxed max-w-[240px]">
                                Daffodil Smart City, Birulia, Savar, Dhaka-1216, Bangladesh
                            </p>
                        </div>

                        <div className="space-y-1.5">
                            <h3 className="text-xs font-semibold text-[#ff7a2f]">Email</h3>
                            <a
                                href="mailto:info@dummy.com"
                                className="text-xs text-neutral-300 hover:text-[#ff7a2f] transition-colors"
                            >
                                info@dummy.com
                            </a>
                        </div>
                    </div>

                    {/* Link Columns */}
                    {FOOTER_COLUMNS.map((col) => (
                        <div key={col.title} className="lg:col-span-2 space-y-3">
                            <h3 className="text-xs font-semibold text-[#ff7a2f]">
                                {col.title}
                            </h3>
                            <ul className="space-y-2">
                                {col.links.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            className="text-xs text-neutral-300 hover:text-[#ff7a2f] transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Copyright Row */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 text-[11px] text-neutral-400">
                    <p className="text-center sm:text-left">
                        &copy; Copyright 2026 Inforisen | Owned and Operated by IT ORM |
                        Trade License (TRAD/CHTG/001212/2025)
                    </p>
                    <div className="flex items-center gap-6 shrink-0">
                        <Link href="#" className="hover:text-[#ff7a2f] transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="#" className="hover:text-[#ff7a2f] transition-colors">
                            Terms &amp; Conditions
                        </Link>
                    </div>
                </div>
            </div>

            {/* Bottom Sunrise Glow + Oversized Wordmark + Taller Translucent Ribbed Glass */}
            <div className="relative w-full pt-12 pb-0 flex justify-center items-end select-none pointer-events-none overflow-hidden">
                {/* Soft Bottom Sunrise Glow */}
                <div className="absolute inset-x-0 bottom-0 h-52 sm:h-60 z-0">
                    <Image
                        src="/assets/bg bottom.jpg"
                        alt=""
                        fill
                        className="object-cover object-bottom mix-blend-screen opacity-50 [mask-image:linear-gradient(to_top,black_25%,transparent_100%)]"
                    />
                </div>

                {/* Oversized Glowing Wordmark */}
                <div className="relative z-10 w-full max-w-4xl px-6 pb-14 sm:pb-16 flex justify-center">
                    <Image
                        src="/assets/bottom Inforisen.png"
                        alt="Inforisen"
                        width={900}
                        height={180}
                        className="w-full h-auto object-contain opacity-95"
                    />
                </div>

                {/* Taller, More Transparent & Lowered Ribbed Glass Effect */}
                <div className="absolute inset-x-0 -bottom-4 h-36 sm:h-44 z-20 backdrop-blur-[1.5px]">
                    <Image
                        src="/assets/glass effect.png"
                        alt=""
                        fill
                        className="object-cover object-bottom mix-blend-screen opacity-45"
                    />
                </div>
            </div>
        </footer>
    );
}
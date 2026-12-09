"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import GlowButton from "./ui/GlowButton";

const BLOG_POSTS = [
    {
        image: "/assets/Photo.png",
        tag: "Smm Panel",
        date: "Sunday, 08 Mar 2026",
        title: "What is SMM Panel? Why SMM Panels are important in 2024?",
        excerpt:
            "In today's digital age, Social Media Marketing (SMM) is a fundamental part of any marketing strategy. A Social Media Marketing panel (SMM Panel) is a...",
    },
    {
        image: "/assets/Photo (1).png",
        tag: "Marketing",
        date: "Sunday, 08 Mar 2026",
        title:
            "Buy the Best and Cheapest TikTok SMM Panel Service in Thailand from",
        excerpt:
            "Welcome to the most complete guide on TikTok SMM Panels! If you want to improve your TikTok presence, gain more followers, likes, views, and comments...",
    },
    {
        image: "/assets/nenad-novakovic-L2QB-rG5NM0-unsplash 1.png",
        tag: "Smm Panel",
        date: "Sunday, 08 Mar 2026",
        title:
            "Complete Guideline to Buy the Best and Cheapest Facebook SMM Panel Service in Bangladesh",
        excerpt:
            "Are you struggling to make your Facebook posts viral? A Facebook SMM panel might be your secret weapon! Here is the most complete guidance about the F...",
    },
];

export default function BlogSection() {
    return (
        <section id="blog" className="relative py-20 lg:py-24 bg-[#050505]">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mx-auto space-y-3 mb-12">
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
                        Our Blogs
                    </div>

                    <h2 className="font-mono text-2xl sm:text-3xl font-bold text-white">
                        Recently Posted <span className="text-[#ff7a2f]">Blog</span>
                    </h2>

                    <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-xl mx-auto">
                        This section addresses frequently asked questions to help you better
                        understand our services, timelines, and how we deliver consistent,
                        high-quality results.
                    </p>
                </div>

                {/* 3-Column Blog Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                    {BLOG_POSTS.map((post, idx) => (
                        <motion.article
                            key={post.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: idx * 0.1 }}
                            className="group flex flex-col"
                        >
                            {/* Thumbnail with Bottom-Right Pill Tag */}
                            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-4">
                                <Image
                                    src={post.image}
                                    alt={post.title}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-white text-[#ff6b1a] text-[10px] font-semibold shadow-md">
                                    {post.tag}
                                </span>
                            </div>

                            {/* Meta & Copy */}
                            <div className="flex flex-col flex-1 space-y-2.5">
                                <p className="text-[11px] font-medium text-[#ff7a2f]">
                                    {post.date}
                                </p>

                                <h3 className="text-base sm:text-lg font-bold text-white leading-snug group-hover:text-[#ff8c3b] transition-colors">
                                    {post.title}
                                </h3>

                                <p className="text-xs text-neutral-400 leading-relaxed flex-1">
                                    {post.excerpt}
                                </p>

                                <div className="pt-1">
                                    <Link
                                        href="#blog"
                                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#ff7a2f] hover:text-[#ff944d] transition-colors"
                                    >
                                        <span>Read More</span>
                                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                    </Link>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="mt-12 flex justify-center">
                    <GlowButton>
                        <span className="flex items-center gap-2">
                            View Our All Blog Post
                            <ArrowUpRight className="w-4 h-4" />
                        </span>
                    </GlowButton>
                </div>
            </div>
        </section>
    );
}
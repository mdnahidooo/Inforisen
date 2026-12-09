// "use client";

// import { useEffect, useRef, useState } from "react";
// import { Card } from "@heroui/react";
// import { motion, useInView } from "framer-motion";
// import {
//     ArrowUpRight,
//     Users,
//     Settings,
//     UserRound,
//     ClipboardList,
//     PackageCheck,
//     Ticket,
// } from "lucide-react";
// import GlowButton from "./ui/GlowButton";
// import { STATS_DATA } from "@/data/servicesData";

// const ICON_MAP = {
//     users: Users,
//     settings: Settings,
//     user: UserRound,
//     clipboard: ClipboardList,
//     package: PackageCheck,
//     ticket: Ticket,
// };

// function AnimatedCounter({ target, formatted }) {
//     const ref = useRef(null);
//     const isInView = useInView(ref, { once: true, margin: "-50px" });
//     const [display, setDisplay] = useState("0");

//     useEffect(() => {
//         if (!isInView) return;

//         const duration = 1200;
//         const startTime = performance.now();

//         const step = (now) => {
//             const progress = Math.min((now - startTime) / duration, 1);
//             const eased = 1 - Math.pow(1 - progress, 3);
//             const current = Math.floor(eased * target);

//             if (progress >= 1) {
//                 setDisplay(formatted);
//             } else {
//                 setDisplay(current.toLocaleString("en-IN"));
//             }

//             if (progress < 1) requestAnimationFrame(step);
//         };

//         requestAnimationFrame(step);
//     }, [isInView, target, formatted]);

//     return <span ref={ref}>{display}</span>;
// }

// export default function StatsSection() {
//     const topRow = STATS_DATA.slice(0, 4);
//     const bottomRow = STATS_DATA.slice(4, 6);

//     return (
//         <section
//             id="stats"
//             className="relative py-20 lg:py-28 bg-[#050505] overflow-hidden"
//         >
//             {/* Side Ambient Orange Glows */}
//             <div className="pointer-events-none absolute -left-40 top-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full bg-[#ff6b1a]/25 blur-[130px]" />
//             <div className="pointer-events-none absolute -right-40 top-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full bg-[#ff6b1a]/25 blur-[130px]" />

//             <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
//                 {/* Top Two-Column Header */}
//                 <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
//                     <motion.div
//                         initial={{ opacity: 0, y: 20 }}
//                         whileInView={{ opacity: 1, y: 0 }}
//                         viewport={{ once: true }}
//                         transition={{ duration: 0.5 }}
//                         className="lg:col-span-6 space-y-4"
//                     >
//                         <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#1a110b] border border-[#ff7a2f]/30 text-[11px] font-medium text-[#ff8c3b]">
//                             Global Leader in SMM
//                         </div>

//                         <h2 className="text-2xl sm:text-3xl font-bold text-[#ff7a2f]">
//                             #1 Global Growth Platform
//                         </h2>

//                         <p className="font-mono text-lg sm:text-xl leading-relaxed text-neutral-100 max-w-md">
//                             Join us today, and let&apos;s take your social media expertise to
//                             the next level!
//                         </p>
//                     </motion.div>

//                     <motion.div
//                         initial={{ opacity: 0, y: 20 }}
//                         whileInView={{ opacity: 1, y: 0 }}
//                         viewport={{ once: true }}
//                         transition={{ duration: 0.5, delay: 0.1 }}
//                         className="lg:col-span-6 lg:pl-12 space-y-6"
//                     >
//                         <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-lg">
//                             We started as a wholesale SMM panel built for resellers. We grew
//                             into a platform trusted by creators, agencies, and brands across
//                             20+ countries, with one dashboard, fast delivery, and pricing that
//                             actually leaves room for profit.
//                         </p>

//                         <GlowButton>
//                             <span className="flex items-center gap-2">
//                                 Get In Touch
//                                 <ArrowUpRight className="w-4 h-4" />
//                             </span>
//                         </GlowButton>
//                     </motion.div>
//                 </div>

//                 {/* 4 + 2 Stat Cards Grid */}
//                 <div className="space-y-5">
//                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
//                         {topRow.map((stat, idx) => (
//                             <StatCard key={stat.id} stat={stat} delay={idx * 0.08} />
//                         ))}
//                     </div>

//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl mx-auto">
//                         {bottomRow.map((stat, idx) => (
//                             <StatCard key={stat.id} stat={stat} delay={0.32 + idx * 0.08} />
//                         ))}
//                     </div>
//                 </div>

//                 {/* Bottom CTA */}
//                 <div className="mt-12 flex justify-center">
//                     <GlowButton>
//                         <span className="flex items-center gap-2">
//                             Starting Prices
//                             <ArrowUpRight className="w-4 h-4" />
//                         </span>
//                     </GlowButton>
//                 </div>
//             </div>
//         </section>
//     );
// }

// function StatCard({ stat, delay }) {
//     const Icon = ICON_MAP[stat.icon] || Users;

//     return (
//         <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.45, delay }}
//             whileHover={{ y: -4 }}
//         >
//             <Card className="relative overflow-hidden rounded-2xl bg-[#111111]/90 border border-white/10 hover:border-[#ff7a2f]/40 transition-colors">
//                 <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#ff6b1a]/20 to-transparent" />
//                 <Card.Content className="relative z-10 py-7 px-5 flex flex-col items-center text-center gap-2">
//                     <div className="p-2.5 rounded-xl bg-[#ff7a2f]/10 text-[#ff7a2f] mb-1">
//                         <Icon className="w-6 h-6 stroke-[1.75]" />
//                     </div>
//                     <p className="text-xs text-neutral-400 font-medium">{stat.label}</p>
//                     <p className="text-2xl sm:text-[26px] font-bold text-[#ff7a2f] tracking-tight">
//                         <AnimatedCounter target={stat.value} formatted={stat.formatted} />
//                     </p>
//                 </Card.Content>
//             </Card>
//         </motion.div>
//     );
// }













"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Card } from "@heroui/react";
import { motion, useInView } from "framer-motion";
import {
    ArrowUpRight,
    Users,
    Settings,
    UserRound,
    ClipboardList,
    PackageCheck,
    Ticket,
} from "lucide-react";
import GlowButton from "./ui/GlowButton";
import { STATS_DATA } from "@/data/servicesData";

const ICON_MAP = {
    users: Users,
    settings: Settings,
    user: UserRound,
    clipboard: ClipboardList,
    package: PackageCheck,
    ticket: Ticket,
};

function AnimatedCounter({ target, formatted }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });
    const [display, setDisplay] = useState("0");

    useEffect(() => {
        if (!isInView) return;

        const duration = 1200;
        const startTime = performance.now();

        const step = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(eased * target);

            if (progress >= 1) {
                setDisplay(formatted);
            } else {
                setDisplay(current.toLocaleString("en-IN"));
            }

            if (progress < 1) requestAnimationFrame(step);
        };

        requestAnimationFrame(step);
    }, [isInView, target, formatted]);

    return <span ref={ref}>{display}</span>;
}

export default function StatsSection() {
    const topRow = STATS_DATA.slice(0, 4);
    const bottomRow = STATS_DATA.slice(4, 6);

    return (
        <section
            id="stats"
            className="relative py-20 lg:py-28 bg-[#050505] overflow-hidden"
        >
            {/* Top 4-Point Star Sparkles Overlay */}
            <motion.div
                animate={{ opacity: [0.65, 1, 0.65] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute top-4 inset-x-0 flex justify-center select-none"
            >
                <Image
                    src="/assets/star.png"
                    alt=""
                    width={1400}
                    height={260}
                    className="w-full max-w-7xl h-auto object-contain opacity-90"
                />
            </motion.div>

            {/* Left Angled Orange Light Beam (Star 3.png) */}
            <div className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 w-[320px] sm:w-[480px] lg:w-[620px] select-none opacity-80">
                <Image
                    src="/assets/Star 3.png"
                    alt=""
                    width={620}
                    height={720}
                    className="w-full h-auto object-contain"
                />
            </div>

            {/* Right Angled Orange Light Beam (Star 2.png) */}
            <div className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-[320px] sm:w-[480px] lg:w-[620px] select-none opacity-80">
                <Image
                    src="/assets/Star 2.png"
                    alt=""
                    width={620}
                    height={720}
                    className="w-full h-auto object-contain"
                />
            </div>

            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Top Two-Column Header */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="lg:col-span-6 space-y-4"
                    >
                        <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#1a110b] border border-[#ff7a2f]/30 text-[11px] font-medium text-[#ff8c3b]">
                            Global Leader in SMM
                        </div>

                        <h2 className="text-2xl sm:text-3xl font-bold text-[#ff7a2f]">
                            #1 Global Growth Platform
                        </h2>

                        <p className="font-mono text-lg sm:text-xl leading-relaxed text-neutral-100 max-w-md">
                            Join us today, and let&apos;s take your social media expertise to
                            the next level!
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="lg:col-span-6 lg:pl-12 space-y-6"
                    >
                        <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-lg">
                            We started as a wholesale SMM panel built for resellers. We grew
                            into a platform trusted by creators, agencies, and brands across
                            20+ countries, with one dashboard, fast delivery, and pricing that
                            actually leaves room for profit.
                        </p>

                        <GlowButton>
                            <span className="flex items-center gap-2">
                                Get In Touch
                                <ArrowUpRight className="w-4 h-4" />
                            </span>
                        </GlowButton>
                    </motion.div>
                </div>

                {/* 4 + 2 Stat Cards Grid */}
                <div className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {topRow.map((stat, idx) => (
                            <StatCard key={stat.id} stat={stat} delay={idx * 0.08} />
                        ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl mx-auto">
                        {bottomRow.map((stat, idx) => (
                            <StatCard key={stat.id} stat={stat} delay={0.32 + idx * 0.08} />
                        ))}
                    </div>
                </div>

                {/* Bottom CTA */}
                <div className="mt-12 flex justify-center">
                    <GlowButton>
                        <span className="flex items-center gap-2">
                            Starting Prices
                            <ArrowUpRight className="w-4 h-4" />
                        </span>
                    </GlowButton>
                </div>
            </div>
        </section>
    );
}

function StatCard({ stat, delay }) {
    const Icon = ICON_MAP[stat.icon] || Users;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay }}
            whileHover={{ y: -4 }}
        >
            <Card className="relative overflow-hidden rounded-2xl bg-[#111111]/90 border border-white/10 hover:border-[#ff7a2f]/40 transition-colors">
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#ff6b1a]/20 to-transparent" />
                <Card.Content className="relative z-10 py-7 px-5 flex flex-col items-center text-center gap-2">
                    <div className="p-2.5 rounded-xl bg-[#ff7a2f]/10 text-[#ff7a2f] mb-1">
                        <Icon className="w-6 h-6 stroke-[1.75]" />
                    </div>
                    <p className="text-xs text-neutral-400 font-medium">{stat.label}</p>
                    <p className="text-2xl sm:text-[26px] font-bold text-[#ff7a2f] tracking-tight">
                        <AnimatedCounter target={stat.value} formatted={stat.formatted} />
                    </p>
                </Card.Content>
            </Card>
        </motion.div>
    );
}
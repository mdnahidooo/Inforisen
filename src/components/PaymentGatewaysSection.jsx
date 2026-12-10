// "use client";

// import Image from "next/image";
// import { motion } from "framer-motion";

// // Update any filename below to match your exact file names in public/assets/
// const PAYSTATION_LOGOS = [
//     { name: "Visa", src: "/assets/visa (2).png" },
//     { name: "Mastercard", src: "/assets/mastercard (2).png" },
//     { name: "American Express", src: "/assets/amex.png" },
//     { name: "UnionPay", src: "/assets/unionpay (2).png" },
//     { name: "bKash", src: "/assets/bkash 1.png" },
//     { name: "Nagad", src: "/assets/nagad-1 1.png" },
//     { name: "Rocket", src: "/assets/rocket.png" },
//     { name: "Upay", src: "/assets/upay (2).png" },
//     { name: "OK Wallet", src: "/assets/okwallet.png" },
//     { name: "Tap", src: "/assets/tap.png" },
//     { name: "Islamic Wallet", src: "/assets/islamic-wallet.png" },
//     { name: "CellFin", src: "/assets/cellfin.png" },
//     { name: "MTB", src: "/assets/mtb.png" },
//     { name: "CityTouch", src: "/assets/citytouch.png" },
//     { name: "Dmoney", src: "/assets/dmoney.png" },
//     { name: "MCash", src: "/assets/mcash.png" },
// ];

// const EPS_LOGOS = [
//     { name: "Visa", src: "/assets/visa (2).png" },
//     { name: "Mastercard", src: "/assets/mastercard (2).png" },
//     { name: "American Express", src: "/assets/amex.png" },
//     { name: "DBBL Nexus", src: "/assets/nexus.png" },
//     { name: "UnionPay", src: "/assets/unionpay (2).png" },
//     { name: "Rocket", src: "/assets/rocket.png" },
//     { name: "OK Wallet", src: "/assets/okwallet.png" },
//     { name: "bKash", src: "/assets/bkash 1.png" },
//     { name: "Tap", src: "/assets/tap.png" },
//     { name: "MeghnaPay", src: "/assets/meghnapay.png" },
//     { name: "Nagad", src: "/assets/nagad-1 1.png" },
//     { name: "MCash", src: "/assets/mcash.png" },
//     { name: "Upay", src: "/assets/upay (2).png" },
//     { name: "CellFin", src: "/assets/cellfin.png" },
// ];

// function GatewayTile({ item }) {
//     return (
//         <motion.div
//             whileHover={{ y: -2, scale: 1.03 }}
//             transition={{ duration: 0.15 }}
//             className="h-14 rounded-lg bg-gradient-to-br from-[#19120c] via-[#0c0907] to-[#140e09] border border-[#ff7a2f]/25 hover:border-[#ff7a2f]/65 flex items-center justify-center px-3 py-2 transition-colors"
//         >
//             <Image
//                 src={item.src}
//                 alt={item.name}
//                 width={80}
//                 height={32}
//                 className="max-h-8 w-auto object-contain"
//             />
//         </motion.div>
//     );
// }

// export default function PaymentGatewaysSection() {
//     return (
//         <section className="relative py-16 lg:py-24 bg-[#050505]">
//             <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
//                 {/* Verified by PayStation Box */}
//                 <motion.div
//                     initial={{ opacity: 0, y: 20 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: true }}
//                     transition={{ duration: 0.45 }}
//                     className="relative rounded-2xl border border-[#ff7a2f]/50 bg-[#080706]/80 p-5 sm:p-7 pt-8"
//                 >
//                     {/* Top-Left Overlapping Header Logo */}
//                     <div className="absolute -top-6 left-6 sm:left-8 bg-[#050505] px-3">
//                         <Image
//                             src="/assets/Frame.png"
//                             alt="Verified by PayStation"
//                             width={130}
//                             height={44}
//                             className="h-10 w-auto object-contain"
//                         />
//                     </div>

//                     <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
//                         {PAYSTATION_LOGOS.map((item) => (
//                             <GatewayTile key={`ps-${item.name}`} item={item} />
//                         ))}
//                     </div>
//                 </motion.div>

//                 {/* Pay With EPS Box */}
//                 <motion.div
//                     initial={{ opacity: 0, y: 20 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: true }}
//                     transition={{ duration: 0.45, delay: 0.1 }}
//                     className="relative rounded-2xl border border-[#ff7a2f]/50 bg-[#080706]/80 p-5 sm:p-7 pt-8"
//                 >
//                     {/* Top-Left Overlapping Header Logo */}
//                     <div className="absolute -top-5 left-6 sm:left-8 bg-[#050505] px-3">
//                         <Image
//                             src="/assets/Group.png"
//                             alt="Pay With EPS"
//                             width={160}
//                             height={36}
//                             className="h-8 w-auto object-contain"
//                         />
//                     </div>

//                     <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
//                         {EPS_LOGOS.map((item) => (
//                             <GatewayTile key={`eps-${item.name}`} item={item} />
//                         ))}
//                     </div>
//                 </motion.div>
//             </div>
//         </section>
//     );
// }





"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const PAYSTATION_LOGOS = [
    { name: "Visa", src: "/assets/visa (2).png" },
    { name: "Mastercard", src: "/assets/mastercard (2).png" },
    { name: "American Express", src: "/assets/amex.png" },
    { name: "UnionPay", src: "/assets/unionpay (2).png" },
    { name: "bKash", src: "/assets/bkash 1.png" },
    { name: "Nagad", src: "/assets/nagad-1 1.png" },
    { name: "Rocket", src: "/assets/rocket.png" },
    { name: "Upay", src: "/assets/upay (2).png" },
    { name: "OK Wallet", src: "/assets/okwallet.png" },
    { name: "Tap", src: "/assets/tap.png" },
    { name: "Islamic Wallet", src: "/assets/islamic-wallet.png" },
    { name: "CellFin", src: "/assets/cellfin.png" },
    { name: "MTB", src: "/assets/mtb.png" },
    { name: "CityTouch", src: "/assets/citytouch.png" },
    { name: "Dmoney", src: "/assets/dmoney.png" },
    { name: "MCash", src: "/assets/mcash.png" },
];

const EPS_LOGOS = [
    { name: "Visa", src: "/assets/visa (2).png" },
    { name: "Mastercard", src: "/assets/mastercard (2).png" },
    { name: "American Express", src: "/assets/amex.png" },
    { name: "DBBL Nexus", src: "/assets/nexus.png" },
    { name: "UnionPay", src: "/assets/unionpay (2).png" },
    { name: "Rocket", src: "/assets/rocket.png" },
    { name: "OK Wallet", src: "/assets/okwallet.png" },
    { name: "bKash", src: "/assets/bkash 1.png" },
    { name: "Tap", src: "/assets/tap.png" },
    { name: "MeghnaPay", src: "/assets/meghnapay.png" },
    { name: "Nagad", src: "/assets/nagad-1 1.png" },
    { name: "MCash", src: "/assets/mcash.png" },
    { name: "Upay", src: "/assets/upay (2).png" },
    { name: "CellFin", src: "/assets/cellfin.png" },
];

function GatewayTile({ item }) {
    return (
        <motion.div
            whileHover={{ y: -2, scale: 1.03 }}
            transition={{ duration: 0.15 }}
            className="relative overflow-hidden h-14 rounded-lg bg-[#090706] border border-[#ff7a2f]/25 hover:border-[#ff7a2f]/65 flex items-center justify-center px-3 py-2 transition-colors"
        >
            {/* Zigzag Orange Glow Backdrop (Vector (3).png) */}
            <Image
                src="/assets/Vector (3).png"
                alt=""
                fill
                className="object-cover object-center opacity-35 pointer-events-none select-none"
            />

            <Image
                src={item.src}
                alt={item.name}
                width={80}
                height={32}
                className="relative z-10 max-h-8 w-auto object-contain"
            />
        </motion.div>
    );
}

export default function PaymentGatewaysSection() {
    return (
        <section className="relative py-16 lg:py-24 bg-[#050505]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
                {/* Verified by PayStation Box */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45 }}
                    className="relative rounded-2xl border border-[#ff7a2f]/50 bg-[#080706]/80 p-5 sm:p-7 pt-8"
                >
                    {/* Top-Left Overlapping Header Logo */}
                    <div className="absolute -top-6 left-6 sm:left-8 bg-[#050505] px-3">
                        <Image
                            src="/assets/Frame.png"
                            alt="Verified by PayStation"
                            width={130}
                            height={44}
                            className="h-10 w-auto object-contain"
                        />
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
                        {PAYSTATION_LOGOS.map((item) => (
                            <GatewayTile key={`ps-${item.name}`} item={item} />
                        ))}
                    </div>
                </motion.div>

                {/* Pay With EPS Box */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: 0.1 }}
                    className="relative rounded-2xl border border-[#ff7a2f]/50 bg-[#080706]/80 p-5 sm:p-7 pt-8"
                >
                    {/* Top-Left Overlapping Header Logo */}
                    <div className="absolute -top-5 left-6 sm:left-8 bg-[#050505] px-3">
                        <Image
                            src="/assets/Group.png"
                            alt="Pay With EPS"
                            width={160}
                            height={36}
                            className="h-8 w-auto object-contain"
                        />
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                        {EPS_LOGOS.map((item) => (
                            <GatewayTile key={`eps-${item.name}`} item={item} />
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
"use client";

import { Button } from "@heroui/react";
import { motion } from "framer-motion";

export default function GlowButton({
    children,
    className = "",
    onPress,
    href,
    ...props
}) {
    return (
        <motion.div
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-block"
        >
            <Button
                onPress={onPress}
                className={`btn-glow-orange text-white font-semibold rounded-xl px-6 py-3 h-auto text-sm tracking-wide cursor-pointer ${className}`}
                {...props}
            >
                {children}
            </Button>
        </motion.div>
    );
}
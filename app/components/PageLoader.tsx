"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export const PageLoader = () => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Check if this is the first visit
        const hasVisited = sessionStorage.getItem("noir-visited");

        if (hasVisited) {
            setIsLoading(false);
        } else {
            sessionStorage.setItem("noir-visited", "true");
            setTimeout(() => setIsLoading(false), 2000);
        }
    }, []);

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="fixed inset-0 z-[200] bg-black flex items-center justify-center"
                >
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 1.2, opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-6xl md:text-8xl font-bold tracking-tighter text-white"
                    >
                        NOIR<span className="text-accent-orange">.</span>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

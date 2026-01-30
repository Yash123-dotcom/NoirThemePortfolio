"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export const CustomCursor = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [hidden, setHidden] = useState(false);

    useEffect(() => {
        const moveMouse = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };

        const onMouseEnter = () => setHidden(false);
        const onMouseLeave = () => setHidden(true);

        window.addEventListener("mousemove", moveMouse);
        document.body.addEventListener("mouseenter", onMouseEnter);
        document.body.addEventListener("mouseleave", onMouseLeave);

        return () => {
            window.removeEventListener("mousemove", moveMouse);
            document.body.removeEventListener("mouseenter", onMouseEnter);
            document.body.removeEventListener("mouseleave", onMouseLeave);
        };
    }, []);

    return (
        <>
            <motion.div
                className="fixed top-0 left-0 w-4 h-4 bg-white rounded-full pointer-events-none z-[9999] mix-blend-difference"
                animate={{ x: mousePosition.x - 8, y: mousePosition.y - 8, opacity: hidden ? 0 : 1 }}
                transition={{ type: "spring", damping: 30, stiffness: 300, mass: 0.1 }}
            />
            <motion.div
                className="fixed top-0 left-0 w-12 h-12 border border-white rounded-full pointer-events-none z-[9998] mix-blend-difference"
                animate={{ x: mousePosition.x - 24, y: mousePosition.y - 24, opacity: hidden ? 0 : 1 }}
                transition={{ type: "spring", damping: 20, stiffness: 100, mass: 0.5 }}
            />
        </>
    );
};

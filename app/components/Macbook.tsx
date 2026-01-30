import { motion } from "framer-motion";
import Image from "next/image";
import React from "react";

export const Macbook = () => {
    return (
        <div className="perspective-2000 w-full max-w-4xl mx-auto flex justify-center scale-[0.6] sm:scale-75 md:scale-90 lg:scale-100 transform-gpu">
            <motion.div
                initial={{ rotateX: 10, y: 50, opacity: 0 }}
                animate={{
                    rotateX: [10, 0, 10],
                    y: [50, 20, 50]
                }}
                transition={{
                    rotateX: {
                        duration: 6,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut",
                    },
                    y: {
                        duration: 6,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut",
                    },
                    opacity: { duration: 1, delay: 0.5 },
                }}
                className="relative transform-style-3d group"
            >
                {/* Lid (Top Screen Part) */}
                <div className="relative w-[700px] h-[460px] bg-[#0f0f0f] rounded-[24px] border-[1px] border-[#2a2a2a] shadow-2xl flex items-center justify-center overflow-hidden transform-style-3d">
                    {/* Screen Reflective Gloss */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none z-20 mix-blend-overlay"></div>

                    {/* Inner Bezel */}
                    <div className="absolute inset-[2px] bg-black rounded-[22px] border-[1px] border-[#1a1a1a]"></div>

                    {/* Display Content Container */}
                    <div className="absolute inset-[14px] bg-black rounded-[10px] overflow-hidden flex items-center justify-center border border-white/5">
                        {/* Wallpaper / Content */}
                        <div className="relative w-full h-full group-hover:scale-105 transition-transform duration-[2s] ease-out">
                            <Image
                                src="/assets/noir-render.jpg"
                                alt="Noir Digital System"
                                fill
                                className="object-cover opacity-80"
                            />
                            {/* Floating Content Elements Overlay */}
                            <div className="absolute inset-0 flex flex-col items-center justify-center font-sans space-y-4 z-10">
                                <div className="w-24 h-24 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center border border-white/10 animate-pulse">
                                    <span className="text-white font-bold text-2xl">NOIR</span>
                                </div>
                            </div>
                        </div>

                        {/* Camera / Notch Area */}
                        <div className="absolute top-[12px] left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-xl flex items-center justify-center z-30">
                            <div className="w-2 h-2 rounded-full bg-[#1a1a1a] border border-[#222]"></div>
                        </div>
                    </div>
                </div>

                {/* Base (Bottom Keyboard Part) - visible via 3D transform */}
                <div className="absolute -bottom-[14px] left-1/2 -translate-x-1/2 w-[840px] h-[24px] bg-[#1a1a1a] rounded-b-[20px] rounded-t-[4px] border-t border-[#333] shadow-[0_30px_60px_rgba(0,0,0,0.8)] flex items-center justify-center">
                    {/* Notch for lifting */}
                    <div className="w-[120px] h-[10px] bg-[#0f0f0f] rounded-b-md absolute top-0 border-t border-[#111]"></div>
                </div>
            </motion.div>
        </div>
    );
};

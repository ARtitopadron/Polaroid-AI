/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const REMIX_IDEAS = [
    "para probar diferentes peinados.",
    "para convertir a tu mascota en un dibujo animado.",
    "para crear una versión fantástica de ti mismo.",
    "para diseñar un superhéroe basado en tu foto.",
    "para situarte en famosos eventos históricos.",
    "para generar un avatar de videojuego personalizado.",
];

const Footer = () => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const intervalId = setInterval(() => {
            setIndex(prevIndex => (prevIndex + 1) % REMIX_IDEAS.length);
        }, 3500); // Change text every 3.5 seconds

        return () => clearInterval(intervalId);
    }, []);

    return (
        <footer className="fixed bottom-0 left-0 right-0 bg-black/50 backdrop-blur-sm p-3 z-50 text-neutral-300 text-xs sm:text-sm border-t border-white/10">
            {/* The main container now uses justify-center for all screen sizes and wraps elements */}
            <div className="max-w-screen-xl mx-auto flex justify-center items-center flex-wrap gap-x-6 gap-y-2 px-4">
                
                {/* Info text (visible on medium screens and up) */}
                <div className="hidden md:flex items-center gap-4 text-neutral-500 whitespace-nowrap">
                    <p>Desarrollado con el modelo Gemini 2.5 Flash</p>
                    <span className="text-neutral-700" aria-hidden="true">|</span>
                    <p>
                        Desarrollado con <a href="https://www.linkedin.com/in/jorgealvaropadron/" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-yellow-400 transition-colors">Jorge Tito Padrón</a>
                    </p>
                </div>

                {/* Remix ideas (visible on large screens and up) */}
                <div className="hidden lg:flex items-center gap-2 text-neutral-400 text-right min-w-0">
                    <span className="flex-shrink-0">Remezcla esta app...</span>
                    <div className="relative w-64 h-5">
                        <AnimatePresence mode="wait">
                            <motion.span
                                key={index}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.4, ease: "easeInOut" }}
                                className="absolute inset-0 font-medium text-neutral-200 whitespace-nowrap text-left"
                            >
                                {REMIX_IDEAS[index]}
                            </motion.span>
                        </AnimatePresence>
                    </div>
                </div>

                {/* AI Studio Button - Visual Only */}
                <div className="font-permanent-marker text-sm text-center text-black bg-yellow-400 py-2 px-4 rounded-sm cursor-default select-none">
                    Apps on AI Studio
                </div>
            </div>
        </footer>
    );
};

export default Footer;
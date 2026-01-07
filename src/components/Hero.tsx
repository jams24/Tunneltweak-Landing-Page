'use client';

import { motion } from 'framer-motion';
import { Download, ShieldCheck, Zap, Globe } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
    return (
        <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-primary/20 rounded-full blur-[120px] -z-10" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-primary mb-6">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                            </span>
                            v5.0 Now Available
                        </span>

                        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/60">
                            Secure tunneling made <br />
                            <span className="text-primary">simple & powerful.</span>
                        </h1>

                        <p className="text-lg sm:text-xl text-gray-400 mb-10 leading-relaxed">
                            TunnelTweak provides advanced <b>SSH</b>, <b>SSL</b>, and <b>DNSTT</b> tunneling to bypass restrictions, secure your connection, and protect your privacy on Android.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <Link
                                href="https://play.google.com/store/apps/details?id=com.tunneltweak.loyalteams&hl=en"
                                target="_blank"
                                className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-primary rounded-full hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/30 focus:outline-none ring-offset-2 focus:ring-2 ring-primary"
                            >
                                <Download className="mr-2 h-5 w-5" />
                                Get on Google Play
                            </Link>

                            <Link
                                href="#features"
                                className="inline-flex items-center justify-center px-8 py-4 font-medium text-white transition-all duration-200 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/20"
                            >
                                Learn More
                            </Link>
                        </div>

                        <div className="mt-12 flex items-center justify-center gap-8 text-gray-500 text-sm">
                            <div className="flex items-center gap-2">
                                <ShieldCheck className="w-4 h-4 text-primary" />
                                <span>Secure SSH</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Zap className="w-4 h-4 text-primary" />
                                <span>Fast & Stable</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Globe className="w-4 h-4 text-primary" />
                                <span>Bypass Geo-blocks</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

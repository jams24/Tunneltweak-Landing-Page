import Link from 'next/link';
import { Send, Shield } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-black border-t border-white/10 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                                <Shield className="w-5 h-5 text-white" />
                            </div>
                            <span className="font-bold text-xl text-white">TunnelTweak</span>
                        </div>
                        <p className="text-gray-400 mb-6 max-w-sm">
                            Secure, fast, and reliable SSH & VPN tunneling solution for Android.
                            Protect your privacy and bypass restrictions with ease.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-white font-bold mb-4">Community</h3>
                        <ul className="space-y-3">
                            <li>
                                <Link href="https://t.me/tunneltweak" target="_blank" className="text-gray-400 hover:text-primary flex items-center gap-2 transition-colors">
                                    <Send className="w-4 h-4" /> Telegram Channel
                                </Link>
                            </li>
                            <li>
                                <Link href="https://t.me/tunneltweakgroup" target="_blank" className="text-gray-400 hover:text-primary flex items-center gap-2 transition-colors">
                                    <Send className="w-4 h-4" /> Telegram Group
                                </Link>
                            </li>
                            <li>
                                <Link href="https://t.me/jamsltn" target="_blank" className="text-gray-400 hover:text-primary flex items-center gap-2 transition-colors">
                                    <Send className="w-4 h-4" /> Developer Support
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-bold mb-4">Legal</h3>
                        <ul className="space-y-3">
                            <li>
                                <Link href="https://sites.google.com/view/tunneltweak-privacy-policy/home" target="_blank" className="text-gray-400 hover:text-white transition-colors">
                                    Privacy Policy
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                                    Terms of Service
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} Jams Tech. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}

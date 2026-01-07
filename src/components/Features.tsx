import { Shield, Zap, Lock, Smartphone, Globe, Activity } from 'lucide-react';

const features = [
    {
        name: 'Advanced Tunneling',
        description: 'Supports SSH Direct, SSH + Payload, SSH + SSL, and SSH + SSL + Payload connection modes.',
        icon: Shield,
    },
    {
        name: 'DNSTT SlowDNS',
        description: 'Bypass strict firewalls with integrated DNSTT (SlowDNS) support for reliable connectivity.',
        icon: Globe,
    },
    {
        name: 'Custom Payloads',
        description: 'Inject custom HTTP payloads to bypass network restrictions and optimize your connection.',
        icon: Zap,
    },
    {
        name: 'Privacy Focused',
        description: 'We prioritize your privacy. No logs are kept, and your traffic is encrypted end-to-end.',
        icon: Lock,
    },
    {
        name: 'Battery Efficient',
        description: 'Optimized C++ native libraries (tun2socks) ensure minimal battery drain while connected.',
        icon: Smartphone,
    },
    {
        name: 'Connection Pinger',
        description: 'Built-in diagnostic tools to monitor connection latency and stability in real-time.',
        icon: Activity,
    },
];

export default function Features() {
    return (
        <section id="features" className="py-24 bg-white/5 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                        Power in your pocket.
                    </h2>
                    <p className="mt-4 text-lg text-gray-400">
                        TunnelTweak is packed with professional-grade features for advanced users who demand control over their connection.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature) => (
                        <div key={feature.name} className="bg-white/5 border border-white/5 rounded-2xl p-8 hover:bg-white/10 transition-colors duration-300">
                            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                                <feature.icon className="w-6 h-6 text-primary" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{feature.name}</h3>
                            <p className="text-gray-400 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

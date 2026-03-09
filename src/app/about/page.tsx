import { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
    title: 'About - Ristorante Pizzeria Da Mario',
    description: 'Learn about three generations of Italian culinary heritage, our fresh ingredients, and the Da Mario story.',
};

export default function AboutPage() {
    return (
        <div className="bg-[#FAFAFA]">
            {/* Hero */}
            <div className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-70"
                    style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1974&auto=format&fit=crop")' }}
                />
                <div className="absolute inset-0 bg-black/50" />
                <div className="relative z-10 text-center px-4">
                    <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-6">La Nostra Storia</h1>
                    <p className="text-white/90 text-xl font-light tracking-wide max-w-2xl mx-auto">Three generations of passion for authentic Italian cuisine.</p>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-6 py-24">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div>
                        <span className="text-[#C41E3A] font-bold tracking-widest uppercase text-sm mb-4 block">Since 1995</span>
                        <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#333333] mb-8 leading-tight">Bringing the warmth of Tuscany to Zürich.</h2>
                        <div className="space-y-6 text-[#333333]/80 leading-relaxed text-lg">
                            <p>
                                Founded by my grandfather in 1995, Ristorante Pizzeria Da Mario began with a simple mission: to serve the exact same food we ate at our family table in Florence.
                            </p>
                            <p>
                                From hand-kneading our pizza dough daily to slow-cooking our ragù for 8 hours, we refuse to take shortcuts. Every dish is a labor of love, prepared using recipes that have been passed down for over fifty years.
                            </p>
                            <p>
                                We pride ourselves on sourcing the absolute finest ingredients. Our San Marzano tomatoes, olive oil, and buffalo mozzarella are imported directly from artisan producers in Italy, while our fresh produce and meats are sourced daily from local Swiss farmers.
                            </p>
                        </div>
                        <div className="mt-10">
                            <p className="font-serif text-2xl font-bold text-[#C41E3A]">Mario Rossi</p>
                            <p className="text-sm font-bold uppercase tracking-widest text-[#333333]/50">Owner & Executive Chef</p>
                        </div>
                    </div>
                    <div className="relative">
                        {/* Chef/Kitchen Image */}
                        <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative">
                            <div
                                className="absolute inset-0 bg-cover bg-center"
                                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=1977&auto=format&fit=crop")' }}
                            />
                        </div>
                        {/* Decorative offset image */}
                        <div className="absolute -bottom-12 -left-12 w-64 h-64 rounded-3xl overflow-hidden shadow-xl hidden lg:block border-8 border-[#FAFAFA]">
                            <div
                                className="absolute inset-0 bg-cover bg-center"
                                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?q=80&w=2185&auto=format&fit=crop")' }}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

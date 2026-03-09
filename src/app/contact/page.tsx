import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Contact & Reservations - Ristorante Pizzeria Da Mario',
    description: 'Book your table at Da Mario. Located at Bahnhofstrasse 15, 8001 Zürich.',
};

export default function ContactPage() {
    return (
        <div className="pt-12 pb-24 bg-[#FAFAFA]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-20 animate-fade-in-up">
                    <span className="text-[#C41E3A] font-medium tracking-widest uppercase text-sm mb-4 block">Visit Us</span>
                    <h1 className="font-serif text-5xl md:text-6xl font-bold text-[#333333] mb-6">Contact & Reservations</h1>
                    <p className="text-[#333333]/70 max-w-2xl mx-auto text-lg">
                        We look forward to welcoming you to our table. Book online, call us directly, or send an inquiry for private events.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-16">
                    {/* Contact Info & Map */}
                    <div>
                        <div className="grid sm:grid-cols-2 gap-8 mb-12">
                            <div>
                                <h3 className="font-serif text-2xl font-bold text-[#333333] mb-4">Location</h3>
                                <p className="text-[#333333]/80 leading-relaxed font-medium">Bahnhofstrasse 15<br />8001 Zürich<br />Switzerland</p>
                            </div>
                            <div>
                                <h3 className="font-serif text-2xl font-bold text-[#333333] mb-4">Contact</h3>
                                <p className="text-[#C41E3A] hover:text-[#333333] transition-colors leading-relaxed font-bold block mb-1">
                                    <a href="tel:+41441234567">+41 44 123 45 67</a>
                                </p>
                                <p className="text-[#333333]/80 leading-relaxed">
                                    <a href="mailto:info@damario-zurich.ch" className="hover:text-[#C41E3A] transition-colors">info@damario-zurich.ch</a>
                                </p>
                            </div>
                        </div>

                        <div className="mb-12">
                            <h3 className="font-serif text-2xl font-bold text-[#333333] mb-6">Business Hours</h3>
                            <div className="space-y-4">
                                <div className="flex justify-between border-b border-[#333333]/10 pb-4">
                                    <span className="font-medium text-[#333333]/80">Monday - Thursday</span>
                                    <span className="text-[#333333] font-bold">11:00 - 14:00, 18:00 - 23:00</span>
                                </div>
                                <div className="flex justify-between border-b border-[#333333]/10 pb-4">
                                    <span className="font-medium text-[#333333]/80">Friday - Saturday</span>
                                    <span className="text-[#333333] font-bold">11:00 - 14:00, 18:00 - 24:00</span>
                                </div>
                                <div className="flex justify-between pb-4">
                                    <span className="font-medium text-[#333333]/80">Sunday</span>
                                    <span className="text-[#333333] font-bold">12:00 - 22:00</span>
                                </div>
                            </div>
                        </div>

                        {/* Simulated Map */}
                        <div className="w-full h-64 bg-neutral-200 rounded-2xl overflow-hidden relative shadow-inner flex items-center justify-center">
                            <div
                                className="absolute inset-0 bg-cover bg-center opacity-50 grayscale"
                                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop")' }}
                            />
                            <div className="relative z-10 bg-white px-6 py-3 rounded-full shadow-lg font-bold text-[#C41E3A] flex items-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
                                Bahnhofstrasse 15, Zürich
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-neutral-100">
                        <h3 className="font-serif text-3xl font-bold text-[#333333] mb-8">Send an Inquiry</h3>
                        <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-bold text-[#333333]/70 uppercase tracking-wider">Full Name *</label>
                                    <input type="text" id="name" required className="w-full border-b-2 border-neutral-200 py-3 px-2 focus:border-[#C41E3A] focus:outline-none transition-colors bg-transparent" placeholder="Mario Rossi" />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="phone" className="text-sm font-bold text-[#333333]/70 uppercase tracking-wider">Phone *</label>
                                    <input type="tel" id="phone" required className="w-full border-b-2 border-neutral-200 py-3 px-2 focus:border-[#C41E3A] focus:outline-none transition-colors bg-transparent" placeholder="+41 44..." />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-bold text-[#333333]/70 uppercase tracking-wider">Email Address *</label>
                                <input type="email" id="email" required className="w-full border-b-2 border-neutral-200 py-3 px-2 focus:border-[#C41E3A] focus:outline-none transition-colors bg-transparent" placeholder="mario@example.com" />
                            </div>

                            <div className="space-y-2 pt-2">
                                <label htmlFor="inquiry-type" className="text-sm font-bold text-[#333333]/70 uppercase tracking-wider">Inquiry Type</label>
                                <select id="inquiry-type" className="w-full border-b-2 border-neutral-200 py-3 px-2 focus:border-[#C41E3A] focus:outline-none transition-colors bg-transparent text-[#333333]">
                                    <option>Table Reservation (Standard)</option>
                                    <option>Private Event / Celebration</option>
                                    <option>Corporate Dinner</option>
                                    <option>General Question</option>
                                </select>
                            </div>

                            <div className="space-y-2 pt-2">
                                <label htmlFor="message" className="text-sm font-bold text-[#333333]/70 uppercase tracking-wider">Message or Special Requests</label>
                                <textarea id="message" rows={4} className="w-full border-b-2 border-neutral-200 py-3 px-2 focus:border-[#C41E3A] focus:outline-none transition-colors bg-transparent" placeholder="I'd like to book a table for 4 on Friday at 20:00..."></textarea>
                            </div>

                            <button type="button" className="w-full bg-[#C41E3A] hover:bg-[#a0162e] text-white font-bold py-4 rounded-full transition-colors mt-8 uppercase tracking-widest text-sm shadow-md">
                                Submit Request
                            </button>
                            <p className="text-center text-xs text-[#333333]/50 font-medium">We typically reply within 24 hours.</p>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

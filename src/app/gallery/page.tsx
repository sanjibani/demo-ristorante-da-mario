import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Gallery - Ristorante Pizzeria Da Mario',
    description: 'View photos of our elegant dining room, authentic Italian dishes, and recent private events.',
};

export default function GalleryPage() {
    const images = [
        "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1974&auto=format&fit=crop", // Restaurant interior
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop", // Pizza
        "https://images.unsplash.com/photo-1579684947550-22e945225d9a?q=80&w=1974&auto=format&fit=crop", // Wine pouring
        "https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=2132&auto=format&fit=crop", // Pasta making
        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070&auto=format&fit=crop", // Dining table setup
        "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=2070&auto=format&fit=crop", // Dessert
        "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1974&auto=format&fit=crop", // Bar area
        "https://images.unsplash.com/photo-1563245372-f24685b17e42?q=80&w=2092&auto=format&fit=crop", // Waiter
        "https://images.unsplash.com/photo-1574484284002-952d92456975?q=80&w=1974&auto=format&fit=crop", // Espresso
    ];

    return (
        <div className="pt-12 pb-24 bg-[#FAFAFA]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16 animate-fade-in-up">
                    <h1 className="font-serif text-5xl md:text-6xl font-bold text-[#333333] mb-6">Gallery</h1>
                    <div className="w-24 h-1 bg-[#C41E3A] mx-auto mb-6 rounded-full" />
                    <p className="text-[#333333]/70 max-w-2xl mx-auto text-lg leading-relaxed">
                        Experience the ambiance of our Zürich dining room and the artistry of our authentic Italian plates.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {images.map((src, idx) => (
                        <div
                            key={idx}
                            className="group relative aspect-square overflow-hidden rounded-xl shadow-md cursor-pointer bg-neutral-200"
                        >
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                style={{ backgroundImage: `url("${src}")` }}
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

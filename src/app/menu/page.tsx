import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Menu - Ristorante Pizzeria Da Mario',
    description: 'Explore our authentic Italian menu featuring handmade pasta, wood-fired pizza, and classic Tuscan mains.',
};

export default function MenuPage() {
    const menuCategories = [
        {
            name: "Antipasti",
            items: [
                { name: "Bruschetta al Pomodoro", desc: "Grilled Tuscan bread, vine-ripened tomatoes, garlic, extra virgin olive oil.", price: "12", dietary: "V" },
                { name: "Carpaccio di Manzo", desc: "Thinly sliced raw beef, arugula, shaved Parmigiano-Reggiano, lemon oil.", price: "24", dietary: "GF" },
                { name: "Prosciutto e Melone", desc: "Aged Parma ham with sweet seasonal melon.", price: "22", dietary: "GF" }
            ]
        },
        {
            name: "Pasta",
            items: [
                { name: "Spaghetti Bolognese", desc: "Classic slow-cooked beef and veal ragù, San Marzano tomatoes, parmesan.", price: "26" },
                { name: "Tagliatelle al Ragù", desc: "Handmade ribbon pasta with our signature Tuscan meat sauce.", price: "28" },
                { name: "Penne all'Arrabbiata", desc: "Spicy tomato sauce, garlic, fresh parsley, extra virgin olive oil.", price: "22", dietary: "V, Spicy" }
            ]
        },
        {
            name: "Pizza dal Forno a Legna",
            items: [
                { name: "Margherita", desc: "San Marzano tomatoes, fresh mozzarella, basil, extra virgin olive oil.", price: "20", dietary: "V" },
                { name: "Quattro Formaggi", desc: "Mozzarella, Gorgonzola, Parmigiano, Ricotta.", price: "25", dietary: "V" },
                { name: "Frutti di Mare", desc: "Tomato sauce, mixed fresh seafood, garlic, parsley. No cheese.", price: "29" },
                { name: "Diavola", desc: "Tomato sauce, mozzarella, spicy Calabrian salami.", price: "26", dietary: "Spicy" }
            ]
        },
        {
            name: "Secondi Piatti (Mains)",
            items: [
                { name: "Ossobuco alla Milanese", desc: "Braised veal shank, saffron risotto, gremolata.", price: "42" },
                { name: "Saltimbocca alla Romana", desc: "Veal scaloppini, prosciutto, fresh sage, white wine sauce.", price: "38" },
                { name: "Branzino al Forno", desc: "Oven-baked whole Mediterranean sea bass, cherry tomatoes, olives.", price: "45", dietary: "GF" }
            ]
        },
        {
            name: "Dolci (Desserts)",
            items: [
                { name: "Tiramisu Classico", desc: "Espresso, mascarpone, Savoiardi biscuits, dark cocoa.", price: "14" },
                { name: "Panna Cotta", desc: "Vanilla bean infused cream, mixed wild berries compote.", price: "12", dietary: "GF" },
                { name: "Gelato Artigianale", desc: "Daily selection of homemade Italian ice cream (3 scoops).", price: "10", dietary: "GF, V" }
            ]
        }
    ];

    return (
        <div className="pt-12 pb-24 bg-[#FAFAFA]">
            <div className="max-w-4xl mx-auto px-6">
                <div className="text-center mb-20 animate-fade-in-up">
                    <span className="text-[#C41E3A] font-medium tracking-widest uppercase text-sm mb-4 block">Our Offerings</span>
                    <h1 className="font-serif text-5xl md:text-6xl font-bold text-[#333333] mb-6">Il Menu</h1>
                    <div className="text-[#333333]/70 text-lg">
                        <span className="mr-4">V = Vegetarian</span>
                        <span className="mr-4">GF = Gluten Free</span>
                    </div>
                </div>

                <div className="space-y-24">
                    {menuCategories.map((category, idx) => (
                        <div key={idx} className="animate-fade-in-up" style={{ animationDelay: `${idx * 150}ms` }}>
                            <div className="flex items-center gap-6 mb-12">
                                <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#C41E3A]">{category.name}</h2>
                                <div className="h-px bg-[#333333]/10 flex-1" />
                            </div>

                            <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
                                {category.items.map((item, itemIdx) => (
                                    <div key={itemIdx} className="group flex flex-col">
                                        <div className="flex justify-between items-baseline mb-2">
                                            <h3 className="font-serif text-xl font-bold text-[#333333] group-hover:text-[#C41E3A] transition-colors">{item.name}</h3>
                                            <div className="ml-4 flex items-center gap-3">
                                                {item.dietary && (
                                                    <span className="text-xs font-semibold px-2 py-1 bg-[#FFF8E7] text-[#228B22] rounded-full border border-[#228B22]/20">
                                                        {item.dietary}
                                                    </span>
                                                )}
                                                <span className="font-bold text-[#333333]">CHF {item.price}</span>
                                            </div>
                                        </div>
                                        <div className="border-b border-dashed border-[#333333]/20 mb-3" />
                                        <p className="text-[#333333]/70 leading-relaxed text-sm md:text-base">
                                            {item.desc}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

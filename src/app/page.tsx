import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-black">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop")' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
          <span className="text-[#FAFAFA] tracking-[0.3em] text-sm md:text-base mb-6 font-medium uppercase drop-shadow-md">
            Since 1995 • Zürich
          </span>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-[#FFF8E7] mb-8 drop-shadow-lg">
            Ristorante<br />Da Mario
          </h1>
          <p className="text-[#FAFAFA] text-lg md:text-2xl font-light mb-12 max-w-2xl drop-shadow-md leading-relaxed">
            Authentic Italian cuisine crafted with passion, family recipes, and the finest ingredients imported from Tuscany.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <Link
              href="/menu"
              className="bg-transparent border border-[#FFF8E7] text-[#FFF8E7] px-8 py-4 rounded-full font-medium tracking-wide hover:bg-[#FFF8E7] hover:text-[#C41E3A] transition-all duration-300"
            >
              Explore Menu
            </Link>
            <Link
              href="/contact"
              className="bg-[#C41E3A] border border-[#C41E3A] text-white px-8 py-4 rounded-full font-medium tracking-wide hover:bg-[#a0162e] transition-all duration-300 shadow-xl"
            >
              Book a Table
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Dishes Section */}
      <section className="py-24 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#333333] mb-6">Signature Dishes</h2>
            <div className="w-24 h-1 bg-[#C41E3A] mx-auto mb-6 rounded-full" />
            <p className="text-[#333333]/70 max-w-2xl mx-auto">Discover the timeless classics that have made us a culinary destination in Zurich for over three generations.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {/* Dish 1 */}
            <div className="group cursor-pointer">
              <div className="relative h-80 overflow-hidden rounded-2xl mb-6 shadow-lg">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1595295333158-4742f28fbd85?q=80&w=2080&auto=format&fit=crop")' }}
                />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-2">Tagliatelle al Ragù</h3>
              <p className="text-[#333333]/70 mb-4">Handmade ribbon pasta with our signature slow-cooked Tuscan meat sauce, finished with Parmigiano-Reggiano.</p>
              <span className="text-[#C41E3A] font-semibold text-lg">CHF 28</span>
            </div>

            {/* Dish 2 */}
            <div className="group cursor-pointer">
              <div className="relative h-80 overflow-hidden rounded-2xl mb-6 shadow-lg">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?q=80&w=1974&auto=format&fit=crop")' }}
                />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-2">Pizza Margherita Vera</h3>
              <p className="text-[#333333]/70 mb-4">Wood-fired perfection with San Marzano tomatoes, fresh buffalo mozzarella from Campania, and vibrant organic basil.</p>
              <span className="text-[#C41E3A] font-semibold text-lg">CHF 22</span>
            </div>

            {/* Dish 3 */}
            <div className="group cursor-pointer">
              <div className="relative h-80 overflow-hidden rounded-2xl mb-6 shadow-lg">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1574571409738-9e12810fbbe3?q=80&w=2669&auto=format&fit=crop")' }}
                />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-2">Tiramisu Classico</h3>
              <p className="text-[#333333]/70 mb-4">An espresso-infused classic layered with mascarpone cream and dusted with rich dark cocoa powder.</p>
              <span className="text-[#C41E3A] font-semibold text-lg">CHF 14</span>
            </div>
          </div>

          <div className="text-center mt-16">
            <Link href="/menu" className="inline-flex items-center text-[#C41E3A] font-medium hover:text-[#a0162e] transition-colors gap-2">
              View Full Menu
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 bg-[#FFF8E7]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <svg className="w-12 h-12 md:w-16 md:h-16 mx-auto text-[#C41E3A]/20 mb-8" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" /></svg>
          <p className="font-serif text-2xl md:text-3xl text-[#333333] italic leading-relaxed mb-8">
            "Simply the best Italian food in Zürich. You instantly feel transported to Tuscany the moment you walk through the doors. The Ossobuco is an absolute masterpiece."
          </p>
          <div className="flex items-center justify-center gap-4">
            <div className="flex text-[#C41E3A]">
              {[...Array(5)].map((_, i) => (
                <svg key={i} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
              ))}
            </div>
          </div>
          <span className="block mt-4 text-[#333333]/70 font-medium">— Julia & Mark, Local Residents</span>
        </div>
      </section>
    </div>
  );
}

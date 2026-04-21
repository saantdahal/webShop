import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ShopPageProps {
  onProductClick?: () => void;
}

const categories = [
  { id: 'kip', name: "Pasta's met kip", emoji: "🍗" },
  { id: 'vis', name: "Pasta's met vis", emoji: "🐟" },
  { id: 'meat', name: 'Pasta meatlovers', emoji: "🥩" },
  { id: 'favorites', name: "Yamie's favorites", emoji: "⭐" },
  { id: 'sides', name: 'Side dishes', emoji: "🍟" },
  { id: 'desserts', name: 'Desserts', emoji: "🍰" },
  { id: 'drinks', name: 'Drinks', emoji: "🥤" },
];

const products = {
  kip: [
    {
      id: 1,
      name: "Pasta Alfredo met kip",
      portion: "300 gram",
      description: "Romige pasta met gegrilde kipfilet, champignons, parmezaanse kaas en verse peterselie.",
      price: "€12,95",
      image: "https://images.unsplash.com/photo-1748012199657-3f34292cdf70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwcGFzdGElMjBhbGZyZWRvJTIwY3JlYW15fGVufDF8fHx8MTc2OTk3OTMxMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 2,
      name: "Kip Pesto Pasta",
      portion: "350 gram",
      description: "Verse pasta met basilicum pesto, gegrilde kip, zongedroogde tomaten en pijnboompitten.",
      price: "€13,95",
      image: "https://images.unsplash.com/photo-1748012199657-3f34292cdf70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwcGFzdGElMjBhbGZyZWRvJTIwY3JlYW15fGVufDF8fHx8MTc2OTk3OTMxMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 3,
      name: "Kip Carbonara",
      portion: "320 gram",
      description: "Klassieke carbonara met kip, spek, ei, room en verse parmezaan.",
      price: "€14,95",
      image: "https://images.unsplash.com/photo-1661565883818-19eb201426f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZW5uZSUyMGNhcmJvbmFyYSUyMGJhY29ufGVufDF8fHx8MTc2OTk3OTMxM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 16,
      name: "Kip Teriyaki Pasta",
      portion: "340 gram",
      description: "Aziatische pasta met teriyaki kip, sojasaus, sesamzaad en verse groenten.",
      price: "€13,50",
      image: "https://images.unsplash.com/photo-1748012199657-3f34292cdf70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwcGFzdGElMjBhbGZyZWRvJTIwY3JlYW15fGVufDF8fHx8MTc2OTk3OTMxMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
  ],
  vis: [
    {
      id: 4,
      name: "Zeevruchten Pasta",
      portion: "280 gram",
      description: "Pasta met garnalen, mosselen, inktvis in een romige witte wijnsaus.",
      price: "€16,95",
      image: "https://images.unsplash.com/photo-1633244092662-82acaf20bd4f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWFmb29kJTIwcGFzdGElMjBzaHJpbXAlMjBzYWxtb258ZW58MXx8fHwxNzY5OTc5MzEyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 5,
      name: "Zalm Pasta",
      portion: "300 gram",
      description: "Romige pasta met verse zalm, spinazie, knoflook en citroen.",
      price: "€15,95",
      image: "https://images.unsplash.com/photo-1633244092662-82acaf20bd4f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWFmb29kJTIwcGFzdGElMjBzaHJpbXAlMjBzYWxtb258ZW58MXx8fHwxNzY5OTc5MzEyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
  ],
  meat: [
    {
      id: 6,
      name: "Pasta Bolognese",
      portion: "350 gram",
      description: "Klassieke pasta met gehaktballetjes in een rijke tomatensaus.",
      price: "€13,95",
      image: "https://images.unsplash.com/photo-1632071773782-f68ef6109422?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMG1lYXRiYWxscyUyMGJvbG9nbmVzZXxlbnwxfHx8fDE3Njk5NzkzMTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 7,
      name: "Spek & Worst Pasta",
      portion: "330 gram",
      description: "Pasta met Italiaanse worst, spek, ui en pikante tomatensaus.",
      price: "€14,95",
      image: "https://images.unsplash.com/photo-1632071773782-f68ef6109422?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMG1lYXRiYWxscyUyMGJvbG9nbmVzZXxlbnwxfHx8fDE3Njk5NzkzMTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
  ],
  favorites: [
    {
      id: 8,
      name: "Yamie's Special Pasta",
      portion: "360 gram",
      description: "Onze signature pasta met kip, bacon, champignons en truffelsaus.",
      price: "€15,95",
      image: "https://images.unsplash.com/photo-1748012199657-3f34292cdf70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwcGFzdGElMjBhbGZyZWRvJTIwY3JlYW15fGVufDF8fHx8MTc2OTk3OTMxMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
  ],
  sides: [
    {
      id: 9,
      name: "Friet",
      portion: "200 gram",
      description: "Knapperige gouden frietjes met zeezout.",
      price: "€4,95",
      image: "https://images.unsplash.com/photo-1762922425286-5c3dabdb2d83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVuY2glMjBmcmllcyUyMHNpZGUlMjBkaXNofGVufDF8fHx8MTc2OTk3OTMxM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 10,
      name: "Knoflookbrood",
      portion: "4 stuks",
      description: "Vers gebakken brood met knoflookboter en kruiden.",
      price: "€3,95",
      image: "https://images.unsplash.com/photo-1762922425286-5c3dabdb2d83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVuY2glMjBmcmllcyUyMHNpZGUlMjBkaXNofGVufDF8fHx8MTc2OTk3OTMxM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
  ],
  desserts: [
    {
      id: 11,
      name: "Tiramisu",
      portion: "150 gram",
      description: "Klassieke Italiaanse tiramisu met mascarpone en espresso.",
      price: "€6,95",
      image: "https://images.unsplash.com/photo-1710106519622-8c49d0bcff2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aXJhbWlzdSUyMGRlc3NlcnQlMjBpdGFsaWFufGVufDF8fHx8MTc2OTkwNjM5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 12,
      name: "Panna Cotta",
      portion: "120 gram",
      description: "Romige Italiaanse pudding met vers fruit.",
      price: "€5,95",
      image: "https://images.unsplash.com/photo-1710106519622-8c49d0bcff2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aXJhbWlzdSUyMGRlc3NlcnQlMjBpdGFsaWFufGVufDF8fHx8MTc2OTkwNjM5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
  ],
  drinks: [
    {
      id: 13,
      name: "Coca Cola",
      portion: "330ml",
      description: "Coca Cola 330ml",
      price: "€2,50",
      image: "https://images.unsplash.com/photo-1762922425286-5c3dabdb2d83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVuY2glMjBmcmllcyUyMHNpZGUlMjBkaXNofGVufDF8fHx8MTc2OTk3OTMxM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 14,
      name: "Spa Rood",
      portion: "500ml",
      description: "Spa Rood bruisend 500ml",
      price: "€2,50",
      image: "https://images.unsplash.com/photo-1762922425286-5c3dabdb2d83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVuY2glMjBmcmllcyUyMHNpZGUlMjBkaXNofGVufDF8fHx8MTc2OTk3OTMxM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
  ],
};

export function ShopPage({ onProductClick }: ShopPageProps) {
  const [activeCategory, setActiveCategory] = useState('kip');
  const scrollRef = useRef<HTMLDivElement>(null);
  const categoryRefs = useRef<{ [key: string]: HTMLElement | null }>({});

  // Scroll to category when clicking in nav
  const scrollToCategory = (categoryId: string) => {
    const element = categoryRefs.current[categoryId];
    if (element) {
      const navHeight = 140; // Height of sticky nav
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setActiveCategory(categoryId);
  };

  // Update active category on scroll
  useEffect(() => {
    const handleScroll = () => {
      const navHeight = 140;
      let currentCategory = 'kip';

      for (const [categoryId, element] of Object.entries(categoryRefs.current)) {
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= navHeight + 50 && rect.bottom > navHeight) {
            currentCategory = categoryId;
          }
        }
      }

      setActiveCategory(currentCategory);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 200;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20 lg:pb-8">
      {/* Sticky Category Navigation */}
      <div className="sticky top-0 z-40 bg-white shadow-sm">
        <div className="container mx-auto px-2 md:px-4 py-3 md:py-4">
          <div className="flex items-center gap-1 md:gap-2">
            {/* Desktop scroll buttons */}
            <button 
              onClick={() => scroll('left')}
              className="hidden md:block bg-white rounded-full p-2 shadow-md hover:bg-gray-50 flex-shrink-0 z-10 border border-gray-200"
            >
              <ChevronLeft className="w-5 h-5 text-gray-700" />
            </button>
            
            {/* Scrollable categories */}
            <div 
              ref={scrollRef}
              className="flex gap-3 md:gap-4 overflow-x-auto scrollbar-hide scroll-smooth px-2 -mx-2"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {categories.map((category) => {
                const isActive = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    onClick={() => scrollToCategory(category.id)}
                    className="flex flex-col items-center gap-1 md:gap-2 min-w-fit group"
                  >
                    <div className={`rounded-full w-14 h-14 md:w-16 md:h-16 flex items-center justify-center transition-all shadow-md ${
                      isActive ? 'bg-yellow-400' : 'bg-black group-hover:bg-gray-800'
                    }`}>
                      <span className="text-2xl md:text-3xl">{category.emoji}</span>
                    </div>
                    <span className={`text-xs md:text-sm whitespace-nowrap ${
                      isActive ? 'text-black font-semibold' : 'text-gray-900'
                    }`}>{category.name}</span>
                  </button>
                );
              })}
            </div>
            
            {/* Desktop scroll buttons */}
            <button 
              onClick={() => scroll('right')}
              className="hidden md:block bg-white rounded-full p-2 shadow-md hover:bg-gray-50 flex-shrink-0 z-10 border border-gray-200"
            >
              <ChevronRight className="w-5 h-5 text-gray-700" />
            </button>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="container mx-auto px-4 py-6 md:py-8">
        {categories.map((category) => (
          <div
            key={category.id}
            ref={(el) => { categoryRefs.current[category.id] = el; }}
            className="mb-8 md:mb-12"
          >
            <h2 className="text-xl md:text-2xl mb-4 md:mb-6">{category.name}</h2>
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              {products[category.id as keyof typeof products]?.map((product) => (
                <div
                  key={product.id}
                  onClick={onProductClick}
                  className="bg-white rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                >
                  <div className="relative bg-stone-100 aspect-square">
                    <ImageWithFallback
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onProductClick?.();
                      }}
                      className="absolute bottom-3 right-3 bg-yellow-400 rounded-full p-2 md:p-3 shadow-lg hover:shadow-xl transition-all hover:scale-110 hover:bg-yellow-500"
                    >
                      <Plus className="w-5 h-5 md:w-6 md:h-6 text-black" strokeWidth={3} />
                    </button>
                  </div>
                  <div className="p-3 md:p-4">
                    <h3 className="text-sm md:text-base mb-1">{product.name}</h3>
                    <p className="text-xs md:text-sm text-gray-600 mb-3 line-clamp-2">
                      {product.description}
                    </p>
                    <p className="text-base md:text-lg font-semibold">{product.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
import { useState } from 'react';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ProductDetailPage } from './ProductDetailPage';

interface OnePlusOneDealPageProps {
  onClose: () => void;
  onAddToCart?: () => void;
}

interface Pasta {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

interface CartItem {
  productId: number;
  productName: string;
  productImage: string;
  size: string;
  quantity: number;
  basePrice: number;
  removedIngredients: string[];
  addedIngredients: { id: string; name: string; price: number; quantity: number }[];
  upsellItems: { id: number; name: string; price: number; quantity: number }[];
  totalPrice: number;
}

const allPastas: Pasta[] = [
  {
    id: 1,
    name: "Pasta Alfredo met kip",
    description: "Romige pasta met gegrilde kipfilet, champignons en parmezaanse kaas",
    price: 12.95,
    image: "https://images.unsplash.com/photo-1748012199657-3f34292cdf70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwcGFzdGElMjBhbGZyZWRvJTIwY3JlYW15fGVufDF8fHx8MTc2OTk3OTMxMXww&ixlib=rb-4.1.0&q=80&w=1080",
    category: 'kip'
  },
  {
    id: 2,
    name: "Kip Pesto Pasta",
    description: "Verse pasta met basilicum pesto, gegrilde kip en zongedroogde tomaten",
    price: 13.95,
    image: "https://images.unsplash.com/photo-1748012199657-3f34292cdf70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwcGFzdGElMjBhbGZyZWRvJTIwY3JlYW15fGVufDF8fHx8MTc2OTk3OTMxMXww&ixlib=rb-4.1.0&q=80&w=1080",
    category: 'kip'
  },
  {
    id: 3,
    name: "Kip Carbonara",
    description: "Klassieke carbonara met kip, spek, ei, room en verse parmezaan",
    price: 14.95,
    image: "https://images.unsplash.com/photo-1661565883818-19eb201426f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZW5uZSUyMGNhcmJvbmFyYSUyMGJhY29ufGVufDF8fHx8MTc2OTk3OTMxM3ww&ixlib=rb-4.1.0&q=80&w=1080",
    category: 'kip'
  },
  {
    id: 4,
    name: "Kip Teriyaki Pasta",
    description: "Aziatische pasta met teriyaki kip, sojasaus en sesamzaad",
    price: 13.50,
    image: "https://images.unsplash.com/photo-1748012199657-3f34292cdf70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwcGFzdGElMjBhbGZyZWRvJTIwY3JlYW15fGVufDF8fHx8MTc2OTk3OTMxMXww&ixlib=rb-4.1.0&q=80&w=1080",
    category: 'kip'
  },
  {
    id: 5,
    name: "Zeevruchten Pasta",
    description: "Pasta met garnalen, mosselen en inktvis in romige witte wijnsaus",
    price: 16.95,
    image: "https://images.unsplash.com/photo-1633244092662-82acaf20bd4f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWFmb29kJTIwcGFzdGElMjBzaHJpbXAlMjBzYWxtb258ZW58MXx8fHwxNzY5OTc5MzEyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: 'vis'
  },
  {
    id: 6,
    name: "Zalm Pasta",
    description: "Romige pasta met verse zalm, spinazie, knoflook en citroen",
    price: 15.95,
    image: "https://images.unsplash.com/photo-1633244092662-82acaf20bd4f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWFmb29kJTIwcGFzdGElMjBzaHJpbXAlMjBzYWxtb258ZW58MXx8fHwxNzY5OTc5MzEyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: 'vis'
  },
  {
    id: 7,
    name: "Pasta Bolognese",
    description: "Klassieke pasta met gehaktballetjes in een rijke tomatensaus",
    price: 13.95,
    image: "https://images.unsplash.com/photo-1632071773782-f68ef6109422?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMG1lYXRiYWxscyUyMGJvbG9nbmVzZXxlbnwxfHx8fDE3Njk5NzkzMTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    category: 'meat'
  },
  {
    id: 8,
    name: "Spek & Worst Pasta",
    description: "Pasta met Italiaanse worst, spek, ui en pikante tomatensaus",
    price: 14.95,
    image: "https://images.unsplash.com/photo-1632071773782-f68ef6109422?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMG1lYXRiYWxscyUyMGJvbG9nbmVzZXxlbnwxfHx8fDE3Njk5NzkzMTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    category: 'meat'
  },
  {
    id: 9,
    name: "Yamie's Special Pasta",
    description: "Onze signature pasta met kip, bacon, champignons en truffelsaus",
    price: 15.95,
    image: "https://images.unsplash.com/photo-1748012199657-3f34292cdf70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwcGFzdGElMjBhbGZyZWRvJTIwY3JlYW15fGVufDF8fHx8MTc2OTk3OTMxMXww&ixlib=rb-4.1.0&q=80&w=1080",
    category: 'favorites'
  },
  {
    id: 10,
    name: "Pasta Carbonara",
    description: "Romige pasta met bacon, ei en parmezaanse kaas",
    price: 12.95,
    image: "https://images.unsplash.com/photo-1661565883818-19eb201426f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZW5uZSUyMGNhcmJvbmFyYSUyMGJhY29ufGVufDF8fHx8MTc2OTk3OTMxM3ww&ixlib=rb-4.1.0&q=80&w=1080",
    category: 'favorites'
  },
  {
    id: 11,
    name: "Penne Arrabbiata",
    description: "Pittige tomatensaus met knoflook en rode peper",
    price: 11.95,
    image: "https://images.unsplash.com/photo-1767913338843-1ac3854e202e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZW5uZSUyMHBhc3RhJTIwdG9tYXRvJTIwc2F1Y2V8ZW58MXx8fHwxNzY5OTg4ODY2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: 'favorites'
  },
];

const categories = [
  { id: 'all', name: 'Alle pasta\'s', emoji: '🍝' },
  { id: 'kip', name: "Pasta's met kip", emoji: '🍗' },
  { id: 'vis', name: "Pasta's met vis", emoji: '🐟' },
  { id: 'meat', name: 'Pasta meatlovers', emoji: '🥩' },
  { id: 'favorites', name: "Yamie's favorites", emoji: '⭐' },
];

export function OnePlusOneDealPage({ onClose, onAddToCart }: OnePlusOneDealPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPasta, setSelectedPasta] = useState<Pasta | null>(null);

  const filteredPastas = selectedCategory === 'all' 
    ? allPastas 
    : allPastas.filter(pasta => pasta.category === selectedCategory);

  const handlePastaClick = (pasta: Pasta) => {
    setSelectedPasta(pasta);
  };

  const handleAddToCart = (item: CartItem) => {
    console.log('Pasta added to cart from 1+1 deal:', item);
    if (onAddToCart) {
      onAddToCart();
    }
    // Return to pasta list after adding to cart
    setSelectedPasta(null);
  };

  // Show product detail page if a pasta is selected
  if (selectedPasta) {
    return (
      <div className="fixed inset-0 z-[110] bg-white">
        <ProductDetailPage
          onBack={() => setSelectedPasta(null)}
          onAddToCart={handleAddToCart}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-black text-white">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={onClose}
              className="hover:bg-gray-800 p-2 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-xl font-bold">Kies je pasta</h1>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="bg-white py-3 md:py-4 border-b border-gray-200 sticky top-[72px] z-30">
        <div className="container mx-auto px-4">
          <div className="flex gap-3 md:gap-4 overflow-x-auto scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className="flex flex-col items-center gap-1 md:gap-2 min-w-fit group"
              >
                <div className={`rounded-full w-14 h-14 md:w-16 md:h-16 flex items-center justify-center transition-colors shadow-md ${
                  selectedCategory === category.id 
                    ? 'bg-black' 
                    : 'bg-gray-200 group-hover:bg-gray-300'
                }`}>
                  <span className="text-2xl md:text-3xl">{category.emoji}</span>
                </div>
                <span className={`text-xs md:text-sm whitespace-nowrap ${
                  selectedCategory === category.id 
                    ? 'text-gray-900 font-semibold' 
                    : 'text-gray-600'
                }`}>
                  {category.name}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Pasta List */}
      <div className="container mx-auto px-4 py-4 pb-24">
        <div className="space-y-3">
          {filteredPastas.map((pasta) => (
            <button
              key={pasta.id}
              onClick={() => handlePastaClick(pasta)}
              className="w-full bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all flex items-center gap-4 group"
            >
              {/* Image */}
              <div className="w-20 h-20 md:w-24 md:h-24 flex-shrink-0 rounded-xl overflow-hidden">
                <ImageWithFallback
                  src={pasta.image}
                  alt={pasta.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="flex-1 text-left min-w-0">
                <h3 className="font-bold text-base md:text-lg text-gray-900 mb-1">
                  {pasta.name}
                </h3>
                <p className="text-sm text-gray-600 line-clamp-2">
                  {pasta.description}
                </p>
                <p className="text-sm font-semibold text-gray-900 mt-2">
                  €{pasta.price.toFixed(2)}
                </p>
              </div>

              {/* Arrow */}
              <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-gray-600 transition-colors flex-shrink-0" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
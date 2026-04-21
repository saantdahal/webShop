import { ArrowLeft, Clock, Tag, Users, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';
import { DealCustomizationPage } from './DealCustomizationPage';
import { OnePlusOneDealFlow } from './OnePlusOneDealFlow';

interface DealsPageProps {
  onBack: () => void;
  onAddToCart?: () => void;
}

interface Deal {
  id: number;
  title: string;
  description: string;
  image: string;
  originalPrice?: number;
  dealPrice: number;
  label?: string;
  labelColor?: string;
  category: 'featured' | 'combo' | 'lunch' | 'family';
  validUntil?: string;
  savings?: string;
}

export function DealsPage({ onBack, onAddToCart }: DealsPageProps) {
  const deals: Deal[] = [
    {
      id: 1,
      title: "Pasta + Frisdrank + Tiramisu",
      description: "Pasta Carbonara + Frisdrank + Tiramisu",
      image: "https://images.unsplash.com/photo-1734356959885-54fe2e99c1cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpdGFsaWFuJTIwbWVhbCUyMHBhc3RhJTIwZGVzc2VydCUyMGJldmVyYWdlfGVufDF8fHx8MTc3MDAzNDY5M3ww&ixlib=rb-4.1.0&q=80&w=1080",
      originalPrice: 24.95,
      dealPrice: 16.95,
      label: "🔥 HOT DEAL",
      labelColor: "bg-red-500",
      category: 'featured',
      validUntil: "28 Feb 2026",
      savings: "Combi Deal"
    },
    {
      id: 2,
      title: "1 + 1 op alle pasta's",
      description: "Koop 1 pasta en krijg de tweede gratis! Kies uit alle pasta's.",
      image: "https://images.unsplash.com/photo-1766668413632-da08d0302bf7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjBkaW5pbmclMjBwYXN0YSUyMGRpbm5lcnxlbnwxfHx8fDE3Njk5ODg4Njd8MA&ixlib=rb-4.1.0&q=80&w=1080",
      originalPrice: 0,
      dealPrice: 0,
      label: "1️⃣+1️⃣ DEAL",
      labelColor: "bg-purple-500",
      category: 'family',
      validUntil: "28 Feb 2026",
      savings: "50% korting!"
    },
    {
      id: 3,
      title: "Lunch Deal",
      description: "Kleine Pasta + Salade + Frisdrank",
      image: "https://images.unsplash.com/photo-1655662844601-2c9ff36c5764?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFnaGV0dGklMjBib2xvZ25lc2UlMjBpdGFsaWFuJTIwZm9vZHxlbnwxfHx8fDE3Njk5ODg4NjV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      originalPrice: 16.50,
      dealPrice: 11.95,
      label: "🌞 LUNCH",
      labelColor: "bg-yellow-500",
      category: 'lunch',
      validUntil: "Dagelijks 11:00-15:00",
      savings: "Bespaar €4,55!"
    },
    {
      id: 4,
      title: "Pasta Penne Arrabbiata Deal",
      description: "Penne Arrabbiata + Knoflookbrood + Drankje",
      image: "https://images.unsplash.com/photo-1767913338843-1ac3854e202e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZW5uZSUyMHBhc3RhJTIwdG9tYXRvJTIwc2F1Y2V8ZW58MXx8fHwxNzY5OTg4ODY2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      originalPrice: 19.95,
      dealPrice: 14.95,
      label: "⭐ POPULAIR",
      labelColor: "bg-blue-500",
      category: 'combo',
      validUntil: "28 Feb 2026",
      savings: "Bespaar €5!"
    },
    {
      id: 5,
      title: "Lasagne Special",
      description: "Grote Lasagne + Caesar Salade + Soft drink",
      image: "https://images.unsplash.com/photo-1646077978608-65ed63765302?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXNhZ25hJTIwaXRhbGlhbiUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzY5OTg4ODY2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      originalPrice: 22.50,
      dealPrice: 17.95,
      label: "✨ NIEUW",
      labelColor: "bg-yellow-500",
      category: 'combo',
      validUntil: "28 Feb 2026",
      savings: "Bespaar €4,55!"
    },
    {
      id: 6,
      title: "Fettuccine Alfredo Combo",
      description: "Fettuccine Alfredo + Bruschetta + Frisdrank",
      image: "https://images.unsplash.com/photo-1748012199657-3f34292cdf70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMGFsZnJlZG8lMjBjcmVhbXklMjBzYXVjZXxlbnwxfHx8fDE3Njk5ODg4Njd8MA&ixlib=rb-4.1.0&q=80&w=1080",
      originalPrice: 21.95,
      dealPrice: 16.95,
      label: "💝 FAVORIET",
      labelColor: "bg-pink-500",
      category: 'combo',
      validUntil: "28 Feb 2026",
      savings: "Bespaar €5!"
    }
  ];

  const categories = [
    { id: 'chicken', name: "Pasta's met kip", emoji: '🍗' },
    { id: 'fish', name: "Pasta's met vis", emoji: '🐟' },
    { id: 'meat', name: 'Pasta meatlovers', emoji: '🥩' },
    { id: 'favorites', name: "Yamie's favorites", emoji: '⭐' },
    { id: 'sides', name: 'Side dishes', emoji: '🍟' },
    { id: 'desserts', name: 'Desserts', emoji: '🍰' },
    { id: 'drinks', name: 'Drinks', emoji: '🥤' }
  ];

  const [selectedDeal, setSelectedDeal] = useState<Deal | null>(null);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-black text-white">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <button 
              onClick={onBack}
              className="hover:bg-gray-800 p-2 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-2xl font-bold">Acties & Deals</h1>
              <p className="text-sm text-gray-400">Bespaar met onze super aanbiedingen!</p>
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter - Same style as homepage */}
      <div className="bg-white py-3 md:py-4 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex gap-3 md:gap-4 overflow-x-auto scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category.id}
                className="flex flex-col items-center gap-1 md:gap-2 min-w-fit group"
              >
                <div className="bg-black rounded-full w-14 h-14 md:w-16 md:h-16 flex items-center justify-center group-hover:bg-gray-800 transition-colors shadow-md">
                  <span className="text-2xl md:text-3xl">{category.emoji}</span>
                </div>
                <span className="text-xs md:text-sm whitespace-nowrap text-gray-900">{category.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Intro Text - Left Aligned */}
      <div className="bg-white">
        <div className="container mx-auto px-4 py-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 uppercase">
            Altijd leuke kortingen bij Yamie Pastabar
          </h2>
          <p className="text-lg text-gray-600">
            Hier vind je alle landelijke pasta aanbiedingen van Yamie Pastabar. Profiteer van onze voordelige deals en combo's.
          </p>
        </div>
      </div>

      {/* Deals Grid */}
      <div className="container mx-auto px-4 py-6 pb-24 lg:pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {deals.map((deal) => (
            <div
              key={deal.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow group"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <ImageWithFallback
                  src={deal.image}
                  alt={deal.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {/* Label Badge */}
                {deal.label && (
                  <div className={`absolute top-3 left-3 ${deal.labelColor} text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg`}>
                    {deal.label}
                  </div>
                )}
                {/* Savings Badge */}
                {deal.savings && (
                  <div className="absolute top-3 right-3 bg-white text-black px-3 py-1.5 rounded-full text-xs font-bold shadow-lg">
                    {deal.savings}
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-xl font-bold mb-2 text-gray-900">
                  {deal.title}
                </h3>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {deal.description}
                </p>

                {/* Valid Until */}
                {deal.validUntil && (
                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
                    <Clock className="w-4 h-4" />
                    <span>Geldig tot: {deal.validUntil}</span>
                  </div>
                )}

                {/* Price */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-baseline gap-2">
                    {deal.originalPrice && deal.originalPrice > 0 && (
                      <span className="text-sm text-gray-400 line-through">
                        €{deal.originalPrice.toFixed(2)}
                      </span>
                    )}
                    {deal.dealPrice > 0 ? (
                      <span className="text-2xl font-bold text-orange-500">
                        €{deal.dealPrice.toFixed(2)}
                      </span>
                    ) : (
                      <span className="text-2xl font-bold text-purple-500">
                        1 + 1 GRATIS
                      </span>
                    )}
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => setSelectedDeal(deal)}
                  className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3 px-6 rounded-xl transition-colors shadow-md hover:shadow-lg"
                >
                  Bestel Nu
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Deal Customization Page */}
      {selectedDeal && (
        <div className="fixed inset-0 z-[100] bg-white">
          {selectedDeal.id === 2 ? (
            <OnePlusOneDealFlow
              onAddToCart={onAddToCart}
              onClose={() => setSelectedDeal(null)}
            />
          ) : (
            <DealCustomizationPage
              deal={selectedDeal}
              onAddToCart={onAddToCart}
              onClose={() => setSelectedDeal(null)}
            />
          )}
        </div>
      )}
    </div>
  );
}
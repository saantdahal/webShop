import { useState } from 'react';
import { ArrowLeft, Gift, Lock, Star, Sparkles, Check, ChevronRight, User } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useAuth } from './AuthContext';
import logoImage from 'figma:asset/af9d1b2a6f274048f76b27e5704781b877492462.png';

interface RewardsPageProps {
  onBack: () => void;
  onProfileClick: () => void;
  onAddToCart?: (item: any) => void;
}

interface Reward {
  id: number;
  title: string;
  description: string;
  image: string;
  pointsCost: number;
  category: 'food' | 'discount' | 'special' | 'free';
  available: boolean;
  popular?: boolean;
  newItem?: boolean;
}

export function RewardsPage({ onBack, onProfileClick, onAddToCart }: RewardsPageProps) {
  const { userPoints, isAuthenticated } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'food' | 'discount' | 'special'>('all');
  const [selectedReward, setSelectedReward] = useState<Reward | null>(null);
  const [showRewardSelection, setShowRewardSelection] = useState(false);

  const rewards: Reward[] = [
    {
      id: 1,
      title: 'Gratis Tiramisu',
      description: 'Heerlijke Italiaanse tiramisu, vers gemaakt',
      image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aXJhbWlzdSUyMGRlc3NlcnR8ZW58MXx8fHwxNzY5OTg4ODY3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      pointsCost: 150,
      category: 'food',
      available: true,
      popular: true
    },
    {
      id: 2,
      title: 'Gratis Frisdrank',
      description: 'Coca Cola, Fanta of Sprite naar keuze',
      image: 'https://images.unsplash.com/photo-1574706226623-e5cc0da928c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xhJTIwZHJpbmslMjBnbGFzcyUyMGljZXxlbnwxfHx8fDE3Njk5MzEyMzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      pointsCost: 75,
      category: 'food',
      available: true
    },
    {
      id: 3,
      title: '€5 Korting',
      description: 'Op je volgende bestelling',
      image: 'https://images.unsplash.com/photo-1607863680198-23d4b2565df0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb25leSUyMGRpc2NvdW50JTIwc2F2aW5nc3xlbnwxfHx8fDE3Njk5ODg4Njd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      pointsCost: 200,
      category: 'discount',
      available: true
    },
    {
      id: 4,
      title: 'Gratis Pasta',
      description: 'Elke pasta naar keuze uit ons menu',
      image: 'https://images.unsplash.com/photo-1748012199657-3f34292cdf70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwcGFzdGElMjBhbGZyZWRvJTIwY3JlYW15fGVufDF8fHx8MTc2OTk3OTMxMXww&ixlib=rb-4.1.0&q=80&w=1080',
      pointsCost: 300,
      category: 'food',
      available: false,
      popular: true
    },
    {
      id: 5,
      title: 'Gratis Knoflookbrood',
      description: 'Vers gebakken knoflookbrood met kruiden',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYXJsaWMlMjBicmVhZCUyMGJ1dHRlcnxlbnwxfHx8fDE3NzAwMzUzNjJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      pointsCost: 100,
      category: 'food',
      available: true
    },
    {
      id: 6,
      title: '10% Korting',
      description: 'Op je hele bestelling, 30 dagen geldig',
      image: 'https://images.unsplash.com/photo-1607863680542-f3b367d6a333?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXNjb3VudCUyMHRhZyUyMHNhbGV8ZW58MXx8fHwxNzcwMDM1MzYyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      pointsCost: 250,
      category: 'discount',
      available: true,
      newItem: true
    },
    {
      id: 7,
      title: 'VIP Proeverij',
      description: 'Exclusieve proeverij van nieuwe gerechten',
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwdGFzdGluZyUyMHBsYXRlfGVufDF8fHx8MTc3MDAzNTM2M3ww&ixlib=rb-4.1.0&q=80&w=1080',
      pointsCost: 500,
      category: 'special',
      available: false,
      newItem: true
    },
    {
      id: 8,
      title: 'Gratis Friet',
      description: 'Crispy frietjes met gratis saus',
      image: 'https://images.unsplash.com/photo-1734774797087-b6435057a15e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVuY2glMjBmcmllcyUyMGdvbGRlbiUyMGNyaXNweXxlbnwxfHx8fDE3Njk5MzEyMzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      pointsCost: 80,
      category: 'food',
      available: true
    },
    {
      id: 9,
      title: 'Gratis Bezorging',
      description: '3x gratis bezorging, 60 dagen geldig',
      image: 'https://images.unsplash.com/photo-1526367790999-0150786686a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWxpdmVyeSUyMHNjb290ZXIlMjBib3h8ZW58MXx8fHwxNzcwMDM1MzYzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      pointsCost: 180,
      category: 'special',
      available: true,
      popular: true
    },
    {
      id: 10,
      title: '€10 Korting',
      description: 'Op bestellingen boven €30',
      image: 'https://images.unsplash.com/photo-1607863680198-23d4b2565df0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb25leSUyMGRpc2NvdW50JTIwc2F2aW5nc3xlbnwxfHx8fDE3Njk5ODg4Njd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      pointsCost: 350,
      category: 'discount',
      available: false
    },
    {
      id: 11,
      title: 'Mystery Box',
      description: 'Verrassingsmenu samengesteld door de chef',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMGZvb2QlMjBkZWxpY2lvdXN8ZW58MXx8fHwxNzcwMDM1MzYzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      pointsCost: 400,
      category: 'special',
      available: false
    },
    {
      id: 12,
      title: 'Gratis Salade',
      description: 'Caesar of Caprese salade naar keuze',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWxhZCUyMGZyZXNoJTIwZ3JlZW58ZW58MXx8fHwxNzcwMDM1MzY0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      pointsCost: 120,
      category: 'food',
      available: true
    }
  ];

  const categories = [
    { id: 'all', name: 'Alles', emoji: '🎁' },
    { id: 'food', name: 'Gratis eten', emoji: '🍝' },
    { id: 'discount', name: 'Kortingen', emoji: '💰' },
    { id: 'special', name: 'Speciaal', emoji: '✨' }
  ];

  const filteredRewards = selectedCategory === 'all' 
    ? rewards 
    : rewards.filter(reward => reward.category === selectedCategory);

  const handleRewardClick = (reward: Reward) => {
    if (!reward.available || userPoints < reward.pointsCost) {
      return; // Can't redeem
    }

    // Check if it's a discount reward
    if (reward.category === 'discount') {
      // Apply discount directly
      alert(`✅ ${reward.title} is toegepast aan je winkelwagen!`);
      // TODO: Implement actual discount logic via App.tsx
    } else {
      // Open selection page for food/drink items
      setSelectedReward(reward);
      setShowRewardSelection(true);
    }
  };

  // Show reward selection modal if needed
  if (showRewardSelection && selectedReward) {
    return (
      <RewardSelectionModal
        reward={selectedReward}
        onBack={() => {
          setShowRewardSelection(false);
          setSelectedReward(null);
        }}
        onConfirm={(selectedItem) => {
          // Add to cart without alert
          if (onAddToCart) {
            onAddToCart(selectedItem);
          }
          // Close modal and return to rewards page
          setShowRewardSelection(false);
          setSelectedReward(null);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <header className="bg-black text-white sticky top-0 z-40">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <button
            onClick={onBack}
            className="hover:bg-gray-800 rounded-full p-2 transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <button onClick={onBack} className="hover:opacity-80 transition-opacity">
            <img src={logoImage} alt="Yamie Pastabar" className="h-10 md:h-12" />
          </button>
          <button
            onClick={onProfileClick}
            className="hover:bg-gray-800 rounded-full p-2 transition-colors"
          >
            <User className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Points Bar or Login Prompt */}
      {isAuthenticated ? (
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white py-3 sticky top-[60px] z-30">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                <span className="font-bold">Jouw punten:</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold">{userPoints}</span>
                <button
                  onClick={onProfileClick}
                  className="text-xs bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full transition-colors"
                >
                  Details
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white py-4 sticky top-[60px] z-30">
          <div className="container mx-auto px-4">
            <button
              onClick={onProfileClick}
              className="w-full text-center hover:opacity-90 transition-opacity"
            >
              <div className="flex items-center justify-center gap-2 mb-1">
                <Gift className="w-5 h-5" />
                <span className="text-lg font-bold">Maak een account aan en spaar punten</span>
              </div>
              <p className="text-sm text-white/90">Klik hier om in te loggen of registreren</p>
            </button>
          </div>
        </div>
      )}

      {/* Category Filter */}
      <div className="bg-white py-4 border-b border-gray-200 sticky top-[108px] z-30">
        <div className="container mx-auto px-4">
          <div className="flex gap-3 overflow-x-auto scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id as any)}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-full whitespace-nowrap font-semibold transition-all shadow-sm ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow-lg scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span className="text-xl">{category.emoji}</span>
                <span>{category.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Rewards Grid */}
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {filteredRewards.map((reward) => {
            const canAfford = userPoints >= reward.pointsCost;
            const isLocked = !reward.available;
            
            return (
              <div
                key={reward.id}
                className={`bg-white rounded-2xl overflow-hidden shadow-md transition-all ${
                  canAfford && !isLocked ? 'hover:shadow-xl hover:scale-105 cursor-pointer' : 'opacity-75'
                }`}
                onClick={() => handleRewardClick(reward)}
              >
                {/* Image */}
                <div className="relative aspect-square">
                  <ImageWithFallback
                    src={reward.image}
                    alt={reward.title}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Badges */}
                  <div className="absolute top-2 left-2 flex flex-col gap-1">
                    {reward.popular && (
                      <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-lg flex items-center gap-1">
                        🔥 Populair
                      </span>
                    )}
                    {reward.newItem && (
                      <span className="bg-yellow-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-lg flex items-center gap-1">
                        ✨ Nieuw
                      </span>
                    )}
                  </div>

                  {/* Lock Overlay */}
                  {isLocked && (
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center">
                      <div className="text-center text-white">
                        <Lock className="w-8 h-8 mx-auto mb-1" />
                        <p className="text-[10px] font-bold px-2">Spaar nog {reward.pointsCost - userPoints} punten</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-3">
                  <h3 className="font-bold text-sm text-gray-900 mb-1 line-clamp-1">{reward.title}</h3>
                  <p className="text-xs text-gray-600 mb-2 line-clamp-2">{reward.description}</p>

                  {/* Points Badge */}
                  <div className="flex items-center justify-between">
                    <div className={`flex items-center gap-1 px-3 py-1.5 rounded-full ${
                      canAfford && !isLocked
                        ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white'
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      <Sparkles className="w-3 h-3" />
                      <span className="font-bold text-xs">{reward.pointsCost}</span>
                    </div>

                    {canAfford && !isLocked ? (
                      <button className="bg-yellow-500 hover:bg-yellow-600 text-white p-1.5 rounded-full transition-colors">
                        <Check className="w-4 h-4" />
                      </button>
                    ) : (
                      <Lock className="w-4 h-4 text-gray-400" />
                    )}
                  </div>

                  {/* Progress bar if close */}
                  {!canAfford && !isLocked && (
                    <div className="mt-2">
                      <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div 
                          className="bg-gradient-to-r from-yellow-400 to-orange-500 h-1.5 rounded-full transition-all"
                          style={{ width: `${Math.min((userPoints / reward.pointsCost) * 100, 100)}%` }}
                        ></div>
                      </div>
                      <p className="text-[10px] text-gray-500 mt-1 text-center">
                        Nog {reward.pointsCost - userPoints} punten
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="container mx-auto px-4 pb-8">
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-6 text-white text-center shadow-xl">
          <h3 className="text-xl font-bold mb-2">Wil je meer punten verdienen?</h3>
          <p className="text-white/90 mb-4">Bestel nu en spaar voor je favoriete beloningen!</p>
          <button 
            onClick={onBack}
            className="bg-white text-yellow-600 px-8 py-3 rounded-xl font-bold hover:bg-gray-100 transition-colors inline-flex items-center gap-2"
          >
            Bestel nu
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

// Reward Selection Modal Component
interface RewardSelectionModalProps {
  reward: Reward;
  onBack: () => void;
  onConfirm: (selectedItem: string) => void;
}

function RewardSelectionModal({ reward, onBack, onConfirm }: RewardSelectionModalProps) {
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  // Define options based on reward type
  const getRewardOptions = () => {
    switch (reward.id) {
      case 2: // Gratis Frisdrank
        return [
          { name: 'Coca Cola', image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400' },
          { name: 'Coca Cola Zero', image: 'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=400' },
          { name: 'Fanta Orange', image: 'https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?w=400' },
          { name: 'Sprite', image: 'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=400' },
          { name: 'Fuze Tea', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400' },
          { name: 'Fernandes', image: 'https://images.unsplash.com/photo-1602702596544-1036a3026e98?w=400' }
        ];
      case 1: // Gratis Tiramisu
        return [
          { name: 'Klassieke Tiramisu', image: reward.image },
          { name: 'Tiramisu met Amaretto', image: reward.image },
        ];
      case 8: // Gratis Friet
        return [
          { name: 'Friet met Mayonaise', image: reward.image },
          { name: 'Friet met Ketchup', image: reward.image },
          { name: 'Friet met Curry', image: reward.image },
          { name: 'Friet met Satésaus', image: reward.image },
        ];
      case 5: // Gratis Knoflookbrood
        return [
          { name: 'Knoflookbrood Klassiek', image: reward.image },
          { name: 'Knoflookbrood met Kaas', image: reward.image },
        ];
      case 12: // Gratis Salade
        return [
          { name: 'Caesar Salade', image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400' },
          { name: 'Caprese Salade', image: 'https://images.unsplash.com/photo-1592417817038-d13fd7342605?w=400' },
        ];
      default:
        return [
          { name: reward.title, image: reward.image }
        ];
    }
  };

  const options = getRewardOptions();

  const handleConfirm = () => {
    if (selectedItem) {
      onConfirm(selectedItem);
    }
  };

  return (
    <div className="fixed inset-0 bg-white z-[200] flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white p-4 flex items-center justify-between">
        <button
          onClick={onBack}
          className="hover:bg-white/20 rounded-full p-2 transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="flex-1 text-center">
          <h3 className="text-xl font-bold">{reward.title}</h3>
          <p className="text-white/90 text-sm">{reward.description}</p>
        </div>
        <div className="w-10"></div>
      </div>

      {/* Options Grid */}
      <div className="flex-1 overflow-y-auto p-4 pb-24">
        <h4 className="font-bold text-lg mb-4">Maak je keuze:</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {options.map((option) => (
            <button
              key={option.name}
              onClick={() => setSelectedItem(option.name)}
              className={`relative overflow-hidden rounded-2xl transition-all ${
                selectedItem === option.name
                  ? 'ring-4 ring-yellow-400 scale-105'
                  : 'hover:scale-105'
              }`}
            >
              <div className="aspect-square bg-gray-100 relative">
                <ImageWithFallback
                  src={option.image}
                  alt={option.name}
                  className="w-full h-full object-cover"
                />
                {selectedItem === option.name && (
                  <div className="absolute inset-0 bg-yellow-400/30 backdrop-blur-[1px] flex items-center justify-center">
                    <div className="bg-yellow-400 rounded-full p-2">
                      <Check className="w-8 h-8 text-white" />
                    </div>
                  </div>
                )}
              </div>
              <div className="p-3 bg-white">
                <p className="font-semibold text-sm text-center">{option.name}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fixed Bottom Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg z-[210]">
        <button
          onClick={handleConfirm}
          disabled={!selectedItem}
          className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
            selectedItem
              ? 'bg-yellow-500 hover:bg-yellow-600 text-white shadow-lg'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          Toevoegen tot winkelwagen
        </button>
      </div>
    </div>
  );
}
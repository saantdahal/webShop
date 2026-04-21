import { useState } from 'react';
import { ArrowLeft, X, Plus, Check, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';

interface Ingredient {
  id: string;
  name: string;
  emoji: string;
  price?: number;
  category?: string;
}

interface PastaOption {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  defaultIngredients: Ingredient[];
}

interface DrinkOption {
  id: string;
  name: string;
  description: string;
  image: string;
}

interface DessertOption {
  id: string;
  name: string;
  description: string;
  image: string;
}

interface DealItem {
  type: 'pasta' | 'drink' | 'dessert';
  title: string;
  subtitle: string;
  selected?: {
    id: string;
    name: string;
    image: string;
    customizations?: {
      removedIngredients: string[];
      addedIngredients: { id: string; name: string; price: number; quantity: number }[];
    };
  };
}

interface DealCustomizationPageProps {
  deal: {
    id: number;
    title: string;
    description: string;
    image: string;
    dealPrice: number;
  };
  onClose: () => void;
  onAddToCart?: () => void;
}

// Mock data
const pastaOptions: PastaOption[] = [
  {
    id: 'carbonara',
    name: 'Pasta Carbonara',
    description: 'Romige pasta met bacon, ei en parmezaanse kaas',
    price: 0,
    image: 'https://images.unsplash.com/photo-1633337474564-1d9478ca4e2e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMGNhcmJvbmFyYSUyMGNyZWFteSUyMGJhY29ufGVufDF8fHx8MTc3MDAzMTM2OXww&ixlib=rb-4.1.0&q=80&w=1080',
    defaultIngredients: [
      { id: 'bacon', name: 'Bacon (100% kip)', emoji: '🥓' },
      { id: 'egg', name: 'Ei', emoji: '🥚' },
      { id: 'cheese', name: 'Parmezaanse kaas', emoji: '🧀' },
      { id: 'cream', name: 'Room', emoji: '🥛' },
    ],
  },
  {
    id: 'penne-arrabiata',
    name: 'Penne Arrabiata',
    description: 'Pittige tomatensaus met knoflook en rode peper',
    price: 0,
    image: 'https://images.unsplash.com/photo-1768966597890-413295c32658?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMHBlbm5lJTIwdG9tYXRvJTIwc2F1Y2V8ZW58MXx8fHwxNzcwMDMxMzcwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    defaultIngredients: [
      { id: 'tomato', name: 'Tomaat', emoji: '🍅' },
      { id: 'garlic', name: 'Knoflook', emoji: '🧄' },
      { id: 'chili', name: 'Rode peper', emoji: '🌶️' },
      { id: 'basil', name: 'Basilicum', emoji: '🌿' },
    ],
  },
  {
    id: 'alfredo',
    name: 'Pasta Alfredo met kip',
    description: 'Romige pasta met gegrilde kip en parmezaan',
    price: 0,
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMGFsZnJlZG8lMjBjaGlja2VufGVufDF8fHx8MTc3MDAzMTU5OHww&ixlib=rb-4.1.0&q=80&w=1080',
    defaultIngredients: [
      { id: 'chicken', name: 'Gegrilde kip', emoji: '🍗' },
      { id: 'cheese', name: 'Parmezaanse kaas', emoji: '🧀' },
      { id: 'cream', name: 'Room', emoji: '🥛' },
      { id: 'garlic', name: 'Knoflook', emoji: '🧄' },
    ],
  },
];

const drinkOptions: DrinkOption[] = [
  {
    id: 'cola',
    name: 'Coca Cola',
    description: '330ml',
    image: 'https://images.unsplash.com/photo-1574706226623-e5cc0da928c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2NhJTIwY29sYSUyMGdsYXNzJTIwaWNlfGVufDF8fHx8MTc3MDAyOTI4MHww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 'fanta',
    name: 'Fanta Orange',
    description: '330ml',
    image: 'https://images.unsplash.com/photo-1740741705445-3a5dfb5b0ba7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YSUyMG9yYW5nZSUyMHNvZGF8ZW58MXx8fHwxNzcwMDMxMzcxfDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 'sprite',
    name: 'Sprite',
    description: '330ml',
    image: 'https://images.unsplash.com/photo-1633710317472-c1f19624f3ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcHJpdGUlMjBsZW1vbiUyMHNvZGF8ZW58MXx8fHwxNzcwMDMxMzcxfDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

const dessertOptions: DessertOption[] = [
  {
    id: 'tiramisu',
    name: 'Tiramisu',
    description: 'Klassieke Italiaanse tiramisu',
    image: 'https://images.unsplash.com/photo-1710106519622-8c49d0bcff2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aXJhbWlzdSUyMGRlc3NlcnQlMjBpdGFsaWFufGVufDF8fHx8MTc3MDAzMTM3MXww&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

const availableIngredients: Ingredient[] = [
  { id: 'extra-bacon', name: 'Extra Bacon (100% kip)', emoji: '🥓', price: 2.00, category: 'Vlees' },
  { id: 'ham', name: 'Ham (100% kalkoen)', emoji: '🍖', price: 2.00, category: 'Vlees' },
  { id: 'pepperoni', name: 'Pepperoni (beef, halal)', emoji: '🌶️', price: 2.00, category: 'Vlees' },
  { id: 'minced', name: 'Gehakt (rund)', emoji: '🥩', price: 2.00, category: 'Vlees' },
  { id: 'onion', name: 'Rode ui', emoji: '🧅', price: 1.00, category: 'Groente' },
  { id: 'tomato-extra', name: 'Tomaat', emoji: '🍅', price: 1.00, category: 'Groente' },
  { id: 'spinach', name: 'Spinazie', emoji: '🥬', price: 1.00, category: 'Groente' },
  { id: 'mozzarella', name: 'Mozzarella', emoji: '🧀', price: 1.50, category: 'Kaas' },
];

export function DealCustomizationPage({ deal, onClose, onAddToCart }: DealCustomizationPageProps) {
  const [dealItems, setDealItems] = useState<DealItem[]>([
    { type: 'pasta', title: 'Kies je pasta', subtitle: 'Selecteer een pasta naar keuze' },
    { type: 'drink', title: 'Kies je frisdrank', subtitle: 'Selecteer een frisdrank naar keuze' },
    { type: 'dessert', title: 'Kies je dessert', subtitle: 'Selecteer een dessert naar keuze' },
  ]);

  const [currentSelection, setCurrentSelection] = useState<{
    itemIndex: number;
    type: 'pasta' | 'drink' | 'dessert';
  } | null>(null);

  const [pastaCustomization, setPastaCustomization] = useState<{
    selectedPasta: PastaOption | null;
    ingredients: Ingredient[];
    removedIngredients: string[];
    addedIngredients: { ingredient: Ingredient; quantity: number }[];
    showIngredientsModal: boolean;
  }>({
    selectedPasta: null,
    ingredients: [],
    removedIngredients: [],
    addedIngredients: [],
    showIngredientsModal: false,
  });

  const [showNutritionModal, setShowNutritionModal] = useState(false);
  const [showAllergensModal, setShowAllergensModal] = useState(false);
  const [activeCategory, setActiveCategory] = useState('Vlees');
  const ingredientCategories = ['Vlees', 'Groente', 'Kaas'];

  const handleTileClick = (index: number, type: 'pasta' | 'drink' | 'dessert') => {
    setCurrentSelection({ itemIndex: index, type });
  };

  const handlePastaSelection = (pasta: PastaOption) => {
    setPastaCustomization({
      selectedPasta: pasta,
      ingredients: [...pasta.defaultIngredients],
      removedIngredients: [],
      addedIngredients: [],
      showIngredientsModal: false,
    });
  };

  const removeIngredient = (ingredientId: string) => {
    setPastaCustomization(prev => ({
      ...prev,
      removedIngredients: [...prev.removedIngredients, ingredientId],
    }));
  };

  const addIngredientToPasta = (ingredient: Ingredient) => {
    const existing = pastaCustomization.addedIngredients.find(item => item.ingredient.id === ingredient.id);
    if (existing) {
      setPastaCustomization(prev => ({
        ...prev,
        addedIngredients: prev.addedIngredients.map(item =>
          item.ingredient.id === ingredient.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
      }));
    } else {
      setPastaCustomization(prev => ({
        ...prev,
        addedIngredients: [...prev.addedIngredients, { ingredient, quantity: 1 }],
      }));
    }
  };

  const removeAddedIngredient = (ingredientId: string) => {
    setPastaCustomization(prev => ({
      ...prev,
      addedIngredients: prev.addedIngredients.filter(item => item.ingredient.id !== ingredientId),
    }));
  };

  const confirmPastaCustomization = () => {
    if (!pastaCustomization.selectedPasta || currentSelection === null) return;

    const updatedItems = [...dealItems];
    updatedItems[currentSelection.itemIndex] = {
      ...updatedItems[currentSelection.itemIndex],
      selected: {
        id: pastaCustomization.selectedPasta.id,
        name: pastaCustomization.selectedPasta.name,
        image: pastaCustomization.selectedPasta.image,
        customizations: {
          removedIngredients: pastaCustomization.removedIngredients,
          addedIngredients: pastaCustomization.addedIngredients.map(item => ({
            id: item.ingredient.id,
            name: item.ingredient.name,
            price: item.ingredient.price || 0,
            quantity: item.quantity,
          })),
        },
      },
    };

    setDealItems(updatedItems);
    setCurrentSelection(null);
    setPastaCustomization({
      selectedPasta: null,
      ingredients: [],
      removedIngredients: [],
      addedIngredients: [],
      showIngredientsModal: false,
    });
  };

  const handleDrinkSelection = (drink: DrinkOption) => {
    if (currentSelection === null) return;

    const updatedItems = [...dealItems];
    updatedItems[currentSelection.itemIndex] = {
      ...updatedItems[currentSelection.itemIndex],
      selected: {
        id: drink.id,
        name: drink.name,
        image: drink.image,
      },
    };

    setDealItems(updatedItems);
    setCurrentSelection(null);
  };

  const handleDessertSelection = (dessert: DessertOption) => {
    if (currentSelection === null) return;

    const updatedItems = [...dealItems];
    updatedItems[currentSelection.itemIndex] = {
      ...updatedItems[currentSelection.itemIndex],
      selected: {
        id: dessert.id,
        name: dessert.name,
        image: dessert.image,
      },
    };

    setDealItems(updatedItems);
    setCurrentSelection(null);
  };

  const allItemsSelected = dealItems.every(item => item.selected);

  // Main view - tiles
  if (!currentSelection) {
    return (
      <div className="bg-gray-50 min-h-screen pb-32">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-black text-white">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center gap-4">
              <button onClick={onClose} className="hover:bg-gray-800 rounded-full p-2 transition-colors">
                <ArrowLeft className="w-6 h-6" />
              </button>
              <div className="flex-1">
                <h1 className="text-xl font-bold">{deal.title}</h1>
                <p className="text-sm text-gray-400">Stel je deal samen</p>
              </div>
            </div>
          </div>
        </header>

        {/* Deal Image */}
        <div className="bg-white">
          <div className="container mx-auto px-4 py-6">
            <div className="relative rounded-2xl overflow-hidden">
              <ImageWithFallback
                src={deal.image}
                alt={deal.title}
                className="w-full aspect-video object-cover"
              />
            </div>
          </div>
        </div>

        {/* Selection Tiles */}
        <div className="container mx-auto px-4 py-6">
          <h2 className="text-xl font-bold mb-4">Maak je keuze</h2>
          <div className="space-y-4">
            {dealItems.map((item, index) => (
              <button
                key={index}
                onClick={() => handleTileClick(index, item.type)}
                className="w-full bg-white rounded-2xl p-4 border-2 border-gray-200 hover:border-yellow-400 transition-all shadow-sm hover:shadow-md"
              >
                {item.selected ? (
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                      <ImageWithFallback
                        src={item.selected.image}
                        alt={item.selected.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 text-left">
                      <div className="flex items-center gap-2 mb-1">
                        <Check className="w-5 h-5 text-yellow-600" />
                        <span className="font-bold text-gray-900">{item.selected.name}</span>
                      </div>
                      <p className="text-sm text-gray-500">Tik om te wijzigen</p>
                    </div>
                    <ChevronRight className="w-6 h-6 text-gray-400 flex-shrink-0" />
                  </div>
                ) : (
                  <div className="flex items-center justify-between">
                    <div className="text-left">
                      <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
                      <p className="text-sm text-gray-500">{item.subtitle}</p>
                    </div>
                    <ChevronRight className="w-6 h-6 text-gray-400" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Sticky Bottom Bar */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
          <div className="container mx-auto px-4 py-4">
            <Button
              onClick={onAddToCart}
              disabled={!allItemsSelected}
              className={`w-full py-6 text-lg font-bold rounded-xl transition-all ${
                allItemsSelected
                  ? 'bg-yellow-400 hover:bg-yellow-500 text-black'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {allItemsSelected ? `Toevoegen voor €${deal.dealPrice.toFixed(2)}` : 'Selecteer alle items'}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Pasta selection view with customization
  if (currentSelection.type === 'pasta' && !pastaCustomization.selectedPasta) {
    return (
      <div className="bg-gray-50 min-h-screen pb-24">
        <header className="sticky top-0 z-50 bg-black text-white">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center gap-4">
              <button onClick={() => setCurrentSelection(null)} className="hover:bg-gray-800 rounded-full p-2 transition-colors">
                <ArrowLeft className="w-6 h-6" />
              </button>
              <h1 className="text-xl font-bold">Kies je pasta</h1>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-1 gap-4">
            {pastaOptions.map((pasta) => (
              <button
                key={pasta.id}
                onClick={() => handlePastaSelection(pasta)}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all border-2 border-transparent hover:border-yellow-400"
              >
                <div className="flex gap-4 p-4">
                  <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                    <ImageWithFallback
                      src={pasta.image}
                      alt={pasta.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 text-left">
                    <h3 className="font-bold text-lg mb-1">{pasta.name}</h3>
                    <p className="text-sm text-gray-600">{pasta.description}</p>
                  </div>
                  <ChevronRight className="w-6 h-6 text-gray-400 flex-shrink-0" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Pasta customization view
  if (currentSelection.type === 'pasta' && pastaCustomization.selectedPasta) {
    return (
      <div className="bg-gray-50 min-h-screen pb-24">
        <header className="sticky top-0 z-50 bg-black text-white">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setPastaCustomization({ selectedPasta: null, ingredients: [], removedIngredients: [], addedIngredients: [], showIngredientsModal: false })} 
                className="hover:bg-gray-800 rounded-full p-2 transition-colors"
              >
                <ArrowLeft className="w-6 h-6" />
              </button>
              <h1 className="text-xl font-bold">{pastaCustomization.selectedPasta.name}</h1>
            </div>
          </div>
        </header>

        <div className="bg-white">
          <div className="container mx-auto px-4 py-6">
            <div className="rounded-2xl overflow-hidden mb-4">
              <ImageWithFallback
                src={pastaCustomization.selectedPasta.image}
                alt={pastaCustomization.selectedPasta.name}
                className="w-full aspect-video object-cover"
              />
            </div>
            <p className="text-gray-600 mb-4">{pastaCustomization.selectedPasta.description}</p>
            
            {/* Info Buttons */}
            <div className="flex gap-2">
              <button
                onClick={() => setShowNutritionModal(true)}
                className="flex-1 bg-yellow-500 text-white rounded-lg py-2 px-3 text-xs font-medium hover:bg-yellow-600 transition-all"
              >
                Voedingswaarde
              </button>
              <button
                onClick={() => setShowAllergensModal(true)}
                className="flex-1 bg-white border border-gray-300 rounded-lg py-2 px-3 text-xs font-medium hover:border-yellow-500 hover:bg-yellow-5 transition-all"
              >
                Allergenen
              </button>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-6">
          <h2 className="text-xl font-bold mb-3">Ingrediënten</h2>
          <p className="text-gray-600 text-sm mb-4">Ingrediënten op deze pasta:</p>
          <div className="grid grid-cols-2 gap-3 mb-4">
            {pastaCustomization.ingredients.map((ingredient) => {
              const isRemoved = pastaCustomization.removedIngredients.includes(ingredient.id);
              return (
                <div
                  key={ingredient.id}
                  className={`bg-white rounded-lg border-2 p-3 flex items-center justify-between relative ${
                    isRemoved ? 'border-red-500 bg-gray-50' : 'border-yellow-500'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className={`text-2xl ${isRemoved ? 'opacity-50' : ''}`}>{ingredient.emoji}</span>
                    <span className={`text-sm ${isRemoved ? 'opacity-50' : ''}`}>{ingredient.name}</span>
                  </div>
                  {isRemoved && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-full h-0.5 bg-red-500"></div>
                    </div>
                  )}
                  <button
                    onClick={() => removeIngredient(ingredient.id)}
                    className="hover:bg-gray-100 rounded-full p-1 transition-colors z-10"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              );
            })}
          </div>
          <button
            onClick={() => setPastaCustomization(prev => ({ ...prev, showIngredientsModal: true }))}
            className="w-full bg-white border-2 border-yellow-500 text-yellow-600 rounded-lg py-3 font-semibold hover:bg-yellow-50 transition-colors"
          >
            INGREDIËNTEN TOEVOEGEN
          </button>
        </div>

        {/* Sticky Bottom Bar */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-40">
          <div className="container mx-auto px-4 py-4">
            <Button
              onClick={confirmPastaCustomization}
              className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-6 text-lg font-bold rounded-xl"
            >
              BEVESTIGEN
            </Button>
          </div>
        </div>

        {/* Ingredients Modal */}
        {pastaCustomization.showIngredientsModal && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-end md:items-center justify-center">
            <div className="bg-white w-full md:max-w-2xl md:rounded-t-2xl rounded-t-2xl max-h-[90vh] overflow-hidden flex flex-col">
              <div className="bg-yellow-500 text-white p-4 flex items-center justify-between">
                <h2 className="text-xl font-semibold">Extra ingrediënten</h2>
                <button
                  onClick={() => setPastaCustomization(prev => ({ ...prev, showIngredientsModal: false }))}
                  className="hover:bg-yellow-600 rounded-full p-1 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="border-b border-gray-200 px-4 pt-4">
                <div className="flex gap-2 overflow-x-auto">
                  {ingredientCategories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setActiveCategory(category)}
                      className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                        activeCategory === category
                          ? 'bg-yellow-400 text-black'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4">
                <div className="space-y-3">
                  {availableIngredients
                    .filter(ing => ing.category === activeCategory)
                    .map((ingredient) => {
                      const added = pastaCustomization.addedIngredients.find(item => item.ingredient.id === ingredient.id);
                      return (
                        <div
                          key={ingredient.id}
                          className={`flex items-center justify-between p-3 rounded-lg border-2 transition-all ${
                            added ? 'border-yellow-500 bg-yellow-50' : 'border-gray-200 bg-white'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-3xl">{ingredient.emoji}</span>
                            <div>
                              <div className="font-medium">{ingredient.name}</div>
                              <div className="text-sm text-gray-600">+€ {ingredient.price?.toFixed(2)}</div>
                            </div>
                          </div>
                          {added ? (
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => removeAddedIngredient(ingredient.id)}
                                className="bg-red-100 text-red-600 rounded-lg p-2 hover:bg-red-200 transition-colors"
                              >
                                <X className="w-5 h-5" />
                              </button>
                              <span className="text-lg font-semibold min-w-[2rem] text-center">
                                {added.quantity}
                              </span>
                              <button
                                onClick={() => addIngredientToPasta(ingredient)}
                                className="bg-yellow-500 text-white rounded-lg p-2 hover:bg-yellow-600 transition-colors"
                              >
                                <Plus className="w-5 h-5" strokeWidth={3} />
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => addIngredientToPasta(ingredient)}
                              className="bg-yellow-500 text-white rounded-lg p-2 hover:bg-yellow-600 transition-colors"
                            >
                              <Plus className="w-5 h-5" strokeWidth={3} />
                            </button>
                          )}
                        </div>
                      );
                    })}
                </div>
              </div>

              <div className="p-4 border-t border-gray-200">
                <Button
                  onClick={() => setPastaCustomization(prev => ({ ...prev, showIngredientsModal: false }))}
                  className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-6 text-lg font-bold"
                >
                  BEVESTIGEN
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Drink selection view
  if (currentSelection.type === 'drink') {
    return (
      <div className="bg-gray-50 min-h-screen pb-24">
        <header className="sticky top-0 z-50 bg-black text-white">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center gap-4">
              <button onClick={() => setCurrentSelection(null)} className="hover:bg-gray-800 rounded-full p-2 transition-colors">
                <ArrowLeft className="w-6 h-6" />
              </button>
              <h1 className="text-xl font-bold">Kies je frisdrank</h1>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-1 gap-4">
            {drinkOptions.map((drink) => (
              <button
                key={drink.id}
                onClick={() => handleDrinkSelection(drink)}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all border-2 border-transparent hover:border-yellow-400"
              >
                <div className="flex gap-4 p-4">
                  <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                    <ImageWithFallback
                      src={drink.image}
                      alt={drink.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 text-left">
                    <h3 className="font-bold text-lg mb-1">{drink.name}</h3>
                    <p className="text-sm text-gray-600">{drink.description}</p>
                  </div>
                  <ChevronRight className="w-6 h-6 text-gray-400 flex-shrink-0" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Dessert selection view
  if (currentSelection.type === 'dessert') {
    return (
      <div className="bg-gray-50 min-h-screen pb-24">
        <header className="sticky top-0 z-50 bg-black text-white">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center gap-4">
              <button onClick={() => setCurrentSelection(null)} className="hover:bg-gray-800 rounded-full p-2 transition-colors">
                <ArrowLeft className="w-6 h-6" />
              </button>
              <h1 className="text-xl font-bold">Kies je dessert</h1>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-1 gap-4">
            {dessertOptions.map((dessert) => (
              <button
                key={dessert.id}
                onClick={() => handleDessertSelection(dessert)}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all border-2 border-transparent hover:border-yellow-400"
              >
                <div className="flex gap-4 p-4">
                  <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                    <ImageWithFallback
                      src={dessert.image}
                      alt={dessert.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 text-left">
                    <h3 className="font-bold text-lg mb-1">{dessert.name}</h3>
                    <p className="text-sm text-gray-600">{dessert.description}</p>
                  </div>
                  <ChevronRight className="w-6 h-6 text-gray-400 flex-shrink-0" />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Nutrition Modal */}
        {showNutritionModal && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-end md:items-center justify-center">
            <div className="bg-white w-full md:max-w-lg md:rounded-2xl rounded-t-2xl max-h-[80vh] overflow-hidden flex flex-col">
              <div className="bg-yellow-500 text-white p-4 flex items-center justify-between">
                <h2 className="text-xl font-semibold">📊 Voedingswaarde</h2>
                <button
                  onClick={() => setShowNutritionModal(false)}
                  className="hover:bg-yellow-600 rounded-full p-1 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                <h3 className="font-semibold text-lg mb-4">Per portie (300g)</h3>
                <div className="space-y-3">
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-700">Energie</span>
                    <span className="font-semibold">520 kcal</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-700">Eiwitten</span>
                    <span className="font-semibold">32g</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-700">Koolhydraten</span>
                    <span className="font-semibold">48g</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-200 pl-4">
                    <span className="text-gray-600 text-sm">waarvan suikers</span>
                    <span className="font-medium text-sm">6g</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-700">Vetten</span>
                    <span className="font-semibold">22g</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-200 pl-4">
                    <span className="text-gray-600 text-sm">waarvan verzadigd</span>
                    <span className="font-medium text-sm">12g</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-700">Vezels</span>
                    <span className="font-semibold">4g</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-gray-700">Zout</span>
                    <span className="font-semibold">1.8g</span>
                  </div>
                </div>
              </div>

              <div className="p-4 border-t border-gray-200">
                <Button
                  onClick={() => setShowNutritionModal(false)}
                  className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 py-4 text-base font-semibold"
                >
                  SLUITEN
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Allergens Modal */}
        {showAllergensModal && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-end md:items-center justify-center">
            <div className="bg-white w-full md:max-w-lg md:rounded-2xl rounded-t-2xl max-h-[80vh] overflow-hidden flex flex-col">
              <div className="bg-yellow-500 text-white p-4 flex items-center justify-between">
                <h2 className="text-xl font-semibold">⚠️ Allergenen</h2>
                <button
                  onClick={() => setShowAllergensModal(false)}
                  className="hover:bg-yellow-600 rounded-full p-1 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
                  <p className="text-sm text-gray-700">
                    <strong>Let op:</strong> Dit product bevat de volgende allergenen:
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                    <span className="text-2xl">🥛</span>
                    <div>
                      <div className="font-semibold text-gray-900">Melk en lactose</div>
                      <p className="text-sm text-gray-600">Bevat zuivelproducten</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                    <span className="text-2xl">🌾</span>
                    <div>
                      <div className="font-semibold text-gray-900">Gluten</div>
                      <p className="text-sm text-gray-600">Bevat tarwe</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                    <span className="text-2xl">🥚</span>
                    <div>
                      <div className="font-semibold text-gray-900">Ei</div>
                      <p className="text-sm text-gray-600">Kan sporen van ei bevatten</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-gray-700">
                    💡 <strong>Tip:</strong> Bij vragen over allergenen of ingrediënten, neem contact op met ons team.
                  </p>
                </div>
              </div>

              <div className="p-4 border-t border-gray-200">
                <Button
                  onClick={() => setShowAllergensModal(false)}
                  className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 py-4 text-base font-semibold"
                >
                  SLUITEN
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return null;
}
import { useState, useRef } from 'react';
import { ArrowLeft, X, Plus, Minus, ShoppingCart, Trash2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import logoImage from 'figma:asset/af9d1b2a6f274048f76b27e5704781b877492462.png';
import pastaAlfredoImage from 'figma:asset/a9901fdccab996a38e3c2af0e0fcd616dcab759d.png';

interface Ingredient {
  id: string;
  name: string;
  emoji: string;
  price?: number;
  category?: string;
}

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  sizes: { id: string; name: string; price: number }[];
  defaultIngredients: Ingredient[];
}

const mockProduct: Product = {
  id: 1,
  name: "Pasta Alfredo met kip",
  description: "Romige pasta met gegrilde kipfilet, champignons, parmezaanse kaas en verse peterselie.",
  price: 12.95,
  image: pastaAlfredoImage,
  sizes: [
    { id: 'small', name: 'Klein (200g)', price: 0 },
    { id: 'medium', name: 'Normaal (300g)', price: 0 },
    { id: 'large', name: 'Groot (400g)', price: 2.50 },
  ],
  defaultIngredients: [
    { id: 'chicken', name: 'Gegrilde kip', emoji: '🍗' },
    { id: 'mushrooms', name: 'Champignons', emoji: '🍄' },
    { id: 'cheese', name: 'Parmezaanse kaas', emoji: '🧀' },
    { id: 'cream', name: 'Room', emoji: '🥛' },
    { id: 'garlic', name: 'Knoflook', emoji: '🧄' },
  ],
};

const availableIngredients: Ingredient[] = [
  { id: 'bacon', name: 'Bacon (100% kip)', emoji: '🥓', price: 2.00, category: 'Vlees' },
  { id: 'ham', name: 'Ham (100% kalkoen)', emoji: '🍖', price: 2.00, category: 'Vlees' },
  { id: 'pepperoni', name: 'Pepperoni (beef, halal)', emoji: '🌶️', price: 2.00, category: 'Vlees' },
  { id: 'minced', name: 'Gehakt (rund)', emoji: '🥩', price: 2.00, category: 'Vlees' },
  { id: 'onion', name: 'Rode ui', emoji: '🧅', price: 1.00, category: 'Groente' },
  { id: 'tomato', name: 'Tomaat', emoji: '🍅', price: 1.00, category: 'Groente' },
  { id: 'spinach', name: 'Spinazie', emoji: '🥬', price: 1.00, category: 'Groente' },
  { id: 'mozzarella', name: 'Mozzarella', emoji: '🧀', price: 1.50, category: 'Kaas' },
];

const upsellProducts = [
  {
    id: 1,
    name: 'Friet',
    description: 'Knapperige frietjes',
    price: 4.95,
    image: 'https://images.unsplash.com/photo-1734774797087-b6435057a15e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVuY2glMjBmcmllcyUyMGdvbGRlbiUyMGNyaXNweXxlbnwxfHx8fDE3Njk5MzEyMzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Bijgerechten'
  },
  {
    id: 2,
    name: 'Knoflooksaus',
    description: 'Romige knoflooksaus',
    price: 1.95,
    image: 'https://images.unsplash.com/photo-1573821201069-dbf297ca410a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYXJsaWMlMjBzYXVjZSUyMHdoaXRlJTIwYm93bHxlbnwxfHx8fDE3Njk5ODE2NDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Sauzen'
  },
  {
    id: 3,
    name: 'Coca Cola',
    description: '330ml',
    price: 2.50,
    image: 'https://images.unsplash.com/photo-1574706226623-e5cc0da928c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xhJTIwZHJpbmslMjBnbGFzcyUyMGljZXxlbnwxfHx8fDE3Njk5MzEyMzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Dranken'
  },
];

interface ProductDetailPageProps {
  onBack: () => void;
  onAddToCart: (item: CartItem) => void;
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

export function ProductDetailPage({ onBack, onAddToCart }: ProductDetailPageProps) {
  const [selectedSize, setSelectedSize] = useState('medium');
  const [ingredients, setIngredients] = useState<Ingredient[]>(mockProduct.defaultIngredients);
  const [removedIngredients, setRemovedIngredients] = useState<string[]>([]);
  const [addedIngredients, setAddedIngredients] = useState<{ ingredient: Ingredient; quantity: number }[]>([]);
  const [showIngredientsModal, setShowIngredientsModal] = useState(false);
  const [showNutritionModal, setShowNutritionModal] = useState(false);
  const [showAllergensModal, setShowAllergensModal] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [activeCategory, setActiveCategory] = useState('Vlees');
  const [upsellItems, setUpsellItems] = useState<{ [key: number]: number }>({});
  const upsellRef = useRef<HTMLDivElement>(null);

  const ingredientCategories = ['Vlees', 'Groente', 'Kaas'];

  const addUpsellItem = (productId: number) => {
    setUpsellItems({
      ...upsellItems,
      [productId]: (upsellItems[productId] || 0) + 1
    });
  };

  const removeUpsellItem = (productId: number) => {
    const newUpsellItems = { ...upsellItems };
    if (newUpsellItems[productId] && newUpsellItems[productId] > 1) {
      newUpsellItems[productId]--;
    } else {
      delete newUpsellItems[productId];
    }
    setUpsellItems(newUpsellItems);
  };

  const removeIngredient = (ingredientId: string) => {
    setRemovedIngredients([...removedIngredients, ingredientId]);
  };

  const addIngredientToProduct = (ingredient: Ingredient) => {
    const existing = addedIngredients.find(item => item.ingredient.id === ingredient.id);
    if (existing) {
      setAddedIngredients(addedIngredients.map(item =>
        item.ingredient.id === ingredient.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setAddedIngredients([...addedIngredients, { ingredient, quantity: 1 }]);
    }
  };

  const removeAddedIngredient = (ingredientId: string) => {
    setAddedIngredients(addedIngredients.filter(item => item.ingredient.id !== ingredientId));
  };

  const updateAddedIngredientQuantity = (ingredientId: string, delta: number) => {
    setAddedIngredients(addedIngredients.map(item => {
      if (item.ingredient.id === ingredientId) {
        const newQuantity = Math.max(0, item.quantity + delta);
        return newQuantity === 0 ? null : { ...item, quantity: newQuantity };
      }
      return item;
    }).filter(Boolean) as { ingredient: Ingredient; quantity: number }[]);
  };

  const confirmAddedIngredients = () => {
    const newIngredients = addedIngredients.map(item => item.ingredient);
    setIngredients([...ingredients, ...newIngredients]);
    setShowIngredientsModal(false);
  };

  const calculateTotalPrice = () => {
    const sizePrice = mockProduct.sizes.find(s => s.id === selectedSize)?.price || 0;
    const ingredientsPrice = addedIngredients.reduce((sum, item) => 
      sum + (item.ingredient.price || 0) * item.quantity, 0
    );
    const upsellPrice = Object.entries(upsellItems).reduce((sum, [productId, count]) => {
      const product = upsellProducts.find(p => p.id === Number(productId));
      return sum + (product ? product.price * count : 0);
    }, 0);
    return ((mockProduct.price + sizePrice + ingredientsPrice + upsellPrice) * quantity).toFixed(2);
  };

  const addToCart = () => {
    const cartItem: CartItem = {
      productId: mockProduct.id,
      productName: mockProduct.name,
      productImage: mockProduct.image,
      size: selectedSize,
      quantity: quantity,
      basePrice: mockProduct.price,
      removedIngredients: removedIngredients,
      addedIngredients: addedIngredients.map(item => ({
        id: item.ingredient.id,
        name: item.ingredient.name,
        price: item.ingredient.price || 0,
        quantity: item.quantity
      })),
      upsellItems: Object.entries(upsellItems).map(([productId, count]) => ({
        id: Number(productId),
        name: upsellProducts.find(p => p.id === Number(productId))?.name || '',
        price: upsellProducts.find(p => p.id === Number(productId))?.price || 0,
        quantity: count
      })),
      totalPrice: parseFloat(calculateTotalPrice())
    };
    console.log('AddToCart aangeroepen in ProductDetailPage:', cartItem);
    onAddToCart(cartItem);
  };

  return (
    <div className="fixed inset-0 bg-gray-50 overflow-y-auto pb-24">
      {/* Black Header */}
      <header className="sticky top-0 z-50 bg-black text-white">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between relative">
          {/* Back Button */}
          <button
            onClick={onBack}
            className="hover:bg-gray-800 rounded-full p-2 transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          
          {/* Logo Center */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <img src={logoImage} alt="Yamie Pastabar" className="h-10 md:h-12" />
          </div>
          
          {/* Spacer for layout balance */}
          <div className="w-10"></div>
        </div>
      </header>

      {/* Hero Section - Compact Design */}
      <div className="bg-white">
        <div className="container mx-auto px-4 pt-4 pb-6 max-w-2xl">
          {/* Title */}
          <h1 className="text-2xl md:text-3xl mb-3">{mockProduct.name}</h1>
          
          {/* Description */}
          <p className="text-gray-600 text-sm mb-4 leading-relaxed">
            {mockProduct.description}
          </p>

          {/* Product Image - Compact */}
          <div className="rounded-2xl p-6 mb-4 flex justify-center">
            <ImageWithFallback
              src={mockProduct.image}
              alt={mockProduct.name}
              className="w-full max-w-xs aspect-square object-cover rounded-xl shadow-md"
            />
          </div>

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
              className="flex-1 bg-white border border-gray-300 rounded-lg py-2 px-3 text-xs font-medium hover:border-yellow-500 hover:bg-yellow-50 transition-all"
            >
              Allergenen
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-4 max-w-2xl">
        {/* Size Selection */}
        <div className="mb-6">
          <h2 className="text-xl mb-3 flex items-center gap-2">
            <span className="text-yellow-400">▌</span>
            Selecteer je maat
          </h2>
          <div 
            className="flex gap-3 overflow-x-auto"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {mockProduct.sizes.map((size) => (
              <button
                key={size.id}
                onClick={() => setSelectedSize(size.id)}
                className={`flex-shrink-0 bg-white rounded-lg border-2 p-4 min-w-[140px] transition-all ${
                  selectedSize === size.id
                    ? 'border-yellow-500 shadow-md'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-sm md:text-base font-medium mb-1">{size.name}</div>
                <div className="text-sm text-gray-600">
                  {size.price === 0 ? '+€ 0,00' : `+€ ${size.price.toFixed(2)}`}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Ingredients */}
        <div className="mb-6">
          <h2 className="text-xl mb-3">Ingrediënten</h2>
          <p className="text-gray-600 text-sm mb-4">Ingrediënten op deze pasta:</p>
          <div className="grid grid-cols-2 gap-3 mb-4">
            {ingredients.map((ingredient) => {
              const isRemoved = removedIngredients.includes(ingredient.id);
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
            onClick={() => setShowIngredientsModal(true)}
            className="w-full bg-white border-2 border-yellow-500 text-yellow-600 rounded-lg py-3 font-semibold hover:bg-yellow-50 transition-colors"
          >
            INGREDIËNTEN TOEVOEGEN
          </button>
        </div>

        {/* Upsell Section */}
        <div className="mb-6">
          <h2 className="text-xl mb-3">Andere klanten kozen ook voor deze bijgerechten</h2>
          <div
            ref={upsellRef}
            className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {upsellProducts.map((product) => {
              const itemCount = upsellItems[product.id] || 0;
              const hasItems = itemCount > 0;

              return (
                <div
                  key={product.id}
                  className="flex-shrink-0 w-48 bg-white rounded-lg overflow-hidden shadow-md border-2 border-gray-200 relative"
                >
                  {hasItems && (
                    <div className="absolute top-2 right-2 bg-gray-100 rounded-lg px-2 py-1 text-xs font-semibold z-10">
                      +€ {(product.price * itemCount).toFixed(2)}
                    </div>
                  )}
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-32 object-cover"
                  />
                  <div className="p-3">
                    <div className="text-xs text-gray-500 mb-1">{product.category}</div>
                    <h3 className="text-sm font-medium mb-1">{product.name}</h3>
                    <p className="text-xs text-gray-600 mb-2">{product.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">€ {product.price.toFixed(2)}</span>
                      {hasItems ? (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => removeUpsellItem(product.id)}
                            className="bg-red-100 text-red-600 rounded-lg p-1.5 hover:bg-red-200 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                          <span className="text-base font-semibold min-w-[1.5rem] text-center">
                            {itemCount}
                          </span>
                          <button
                            onClick={() => addUpsellItem(product.id)}
                            className="bg-yellow-500 text-white rounded-lg p-1.5 hover:bg-yellow-600 transition-colors"
                          >
                            <Plus className="w-4 h-4" strokeWidth={3} />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => addUpsellItem(product.id)}
                          className="bg-yellow-500 text-white rounded-full p-1.5 hover:bg-yellow-600 transition-colors"
                        >
                          <Plus className="w-4 h-4" strokeWidth={3} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-[110]">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="bg-gray-200 rounded-lg p-2 hover:bg-gray-300 transition-colors"
            >
              <Minus className="w-5 h-5" />
            </button>
            <span className="text-xl font-semibold min-w-[2rem] text-center">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="bg-yellow-500 text-white rounded-lg p-2 hover:bg-yellow-600 transition-colors"
            >
              <Plus className="w-5 h-5" strokeWidth={3} />
            </button>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xl md:text-2xl font-bold">€ {calculateTotalPrice()}</span>
            <Button className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-6 flex items-center gap-2" onClick={addToCart}>
              <ShoppingCart className="w-5 h-5" />
              <span className="hidden md:inline">Toevoegen</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Ingredients Modal */}
      {showIngredientsModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end md:items-center justify-center">
          <div className="bg-white w-full md:max-w-2xl md:rounded-t-2xl rounded-t-2xl max-h-[90vh] overflow-hidden flex flex-col">
            {/* Modal Header */}
            <div className="bg-yellow-500 text-white p-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold">Extra ingrediënten</h2>
              <button
                onClick={() => setShowIngredientsModal(false)}
                className="hover:bg-yellow-600 rounded-full p-1 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Category Tabs */}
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

            {/* Ingredients List */}
            <div className="flex-1 overflow-y-auto p-4">
              <div className="space-y-3">
                {availableIngredients
                  .filter(ing => ing.category === activeCategory)
                  .map((ingredient) => {
                    const added = addedIngredients.find(item => item.ingredient.id === ingredient.id);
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
                              <Trash2 className="w-5 h-5" />
                            </button>
                            <span className="text-lg font-semibold min-w-[2rem] text-center">
                              {added.quantity}
                            </span>
                            <button
                              onClick={() => addIngredientToProduct(ingredient)}
                              className="bg-yellow-500 text-white rounded-lg p-2 hover:bg-yellow-600 transition-colors"
                            >
                              <Plus className="w-5 h-5" strokeWidth={3} />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => addIngredientToProduct(ingredient)}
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

            {/* Confirm Button */}
            <div className="p-4 border-t border-gray-200">
              <Button
                onClick={confirmAddedIngredients}
                className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-6 text-lg font-bold"
              >
                BEVESTIGEN
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Nutrition Modal */}
      {showNutritionModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end md:items-center justify-center">
          <div className="bg-white w-full md:max-w-lg md:rounded-2xl rounded-t-2xl max-h-[80vh] overflow-hidden flex flex-col">
            {/* Modal Header */}
            <div className="bg-yellow-500 text-white p-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold">📊 Voedingswaarde</h2>
              <button
                onClick={() => setShowNutritionModal(false)}
                className="hover:bg-yellow-600 rounded-full p-1 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Content */}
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

            {/* Close Button */}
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
            {/* Modal Header */}
            <div className="bg-yellow-500 text-white p-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold">⚠️ Allergenen</h2>
              <button
                onClick={() => setShowAllergensModal(false)}
                className="hover:bg-yellow-600 rounded-full p-1 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Content */}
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
                    <div className="text-sm text-gray-600">Bevat room en kaas</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <span className="text-2xl">🌾</span>
                  <div>
                    <div className="font-semibold text-gray-900">Gluten</div>
                    <div className="text-sm text-gray-600">Bevat tarwe (pasta)</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <span className="text-2xl">🥚</span>
                  <div>
                    <div className="font-semibold text-gray-900">Ei</div>
                    <div className="text-sm text-gray-600">Kan sporen bevatten</div>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-600 leading-relaxed">
                  Deze informatie is gebaseerd op de standaard ingrediënten. Als je extra ingrediënten toevoegt, kunnen er andere allergenen aanwezig zijn. Neem bij vragen contact op met ons team.
                </p>
              </div>
            </div>

            {/* Close Button */}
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
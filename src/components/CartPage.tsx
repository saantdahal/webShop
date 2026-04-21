import { ArrowLeft, Trash2, Plus, Minus, ShoppingBag, Tag, X, Store, ChevronRight, Pizza } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import { useState } from 'react';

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

interface CartPageProps {
  cart: CartItem[];
  onBack: () => void;
  onUpdateQuantity: (index: number, newQuantity: number) => void;
  onRemoveItem: (index: number) => void;
  onCheckout: () => void;
  appliedCoupon: { code: string; discount: number } | null;
  onApplyCoupon: (coupon: { code: string; discount: number } | null) => void;
}

export function CartPage({ cart, onBack, onUpdateQuantity, onRemoveItem, onCheckout, appliedCoupon, onApplyCoupon }: CartPageProps) {
  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState('');

  const calculateSubtotal = () => {
    return cart.reduce((sum, item) => sum + item.totalPrice, 0);
  };

  const deliveryFee = 2.50;
  const subtotal = calculateSubtotal();
  const discount = appliedCoupon ? appliedCoupon.discount : 0;
  const total = Math.max(0, subtotal + deliveryFee - discount);

  const applyCoupon = () => {
    setCouponError('');
    
    if (couponCode.trim() === '') {
      setCouponError('Voer een code in');
      return;
    }

    if (couponCode === '123') {
      onApplyCoupon({ code: couponCode, discount: 5.00 });
      setCouponCode('');
      setCouponError('');
    } else {
      setCouponError('Ongeldige kortingscode');
    }
  };

  const removeCoupon = () => {
    onApplyCoupon(null);
    setCouponError('');
  };

  const getSizeLabel = (sizeId: string) => {
    const sizes: { [key: string]: string } = {
      small: 'Klein',
      medium: 'Normaal',
      large: 'Groot'
    };
    return sizes[sizeId] || sizeId;
  };

  return (
    <div className="bg-white min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-black text-white px-4 py-3 sticky top-0 z-50">
        <div className="container mx-auto flex items-center justify-between relative">
          <button
            onClick={onBack}
            className="hover:bg-gray-800 rounded-full p-2 transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          
          {/* Logo Center */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <h1 className="text-lg font-bold">Winkelwagen</h1>
          </div>
          
          {/* Spacer for layout balance */}
          <div className="w-10"></div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto">
        {cart.length === 0 ? (
          <div className="p-8 text-center">
            <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold mb-2">Je winkelwagen is leeg</h2>
            <p className="text-gray-600 mb-6">Voeg heerlijke pasta's toe om te beginnen!</p>
            <Button
              onClick={onBack}
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-3"
            >
              Verder winkelen
            </Button>
          </div>
        ) : (
          <div className="pb-4">
            {/* Cart Items */}
            <div className="px-4 mt-4 space-y-4">
              {cart.map((item, index) => (
                <div key={index} className="border-b border-gray-200 pb-4">
                  <div className="flex gap-3 mb-3">
                    <div className="flex-1">
                      <h3 className="font-bold text-base mb-1">{item.productName}</h3>
                      <p className="text-sm text-gray-600">
                        Maat: {getSizeLabel(item.size)}
                      </p>
                    </div>
                    <ImageWithFallback
                      src={item.productImage}
                      alt={item.productName}
                      className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                    />
                  </div>

                  {/* Added Ingredients */}
                  {item.addedIngredients.length > 0 && (
                    <div className="mb-2">
                      {item.addedIngredients.map((ing, i) => (
                        <div key={i} className="text-sm text-gray-700 flex items-start gap-1 mb-1">
                          <span className="text-yellow-600 font-bold">+</span>
                          <span>
                            {ing.name} {ing.quantity > 1 ? `(${ing.quantity}x)` : ''}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Removed Ingredients */}
                  {item.removedIngredients.length > 0 && (
                    <div className="mb-2">
                      {item.removedIngredients.map((ing, i) => (
                        <div key={i} className="text-sm text-gray-700 flex items-start gap-1 mb-1">
                          <span className="text-red-600 font-bold">-</span>
                          <span>Zonder {ing}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Upsell Items */}
                  {item.upsellItems.length > 0 && (
                    <div className="mb-2">
                      {item.upsellItems.map((upsell, i) => (
                        <div key={i} className="text-sm text-gray-700 flex items-start gap-1 mb-1">
                          <span className="text-yellow-600 font-bold">+</span>
                          <span>
                            {upsell.name} {upsell.quantity > 1 ? `(${upsell.quantity}x)` : ''}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Edit Link */}
                  <button className="text-sm text-yellow-600 font-medium flex items-center gap-1 mb-3">
                    <span>✏️</span>
                    <span>Wijzig ingrediënten</span>
                  </button>

                  {/* Quantity and Price */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 bg-gray-50 rounded-full px-2 py-1">
                      <button
                        onClick={() => {
                          if (item.quantity === 1) {
                            onRemoveItem(index);
                          } else {
                            onUpdateQuantity(index, item.quantity - 1);
                          }
                        }}
                        className="w-8 h-8 flex items-center justify-center hover:bg-gray-200 rounded-full transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-semibold min-w-[1.5rem] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(index, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-gray-200 rounded-full transition-colors"
                      >
                        <Plus className="w-4 h-4" strokeWidth={3} />
                      </button>
                    </div>
                    <span className="text-lg font-bold">€ {item.totalPrice.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Coupon Section */}
            <div className="px-4 mt-4 pb-4 border-b border-gray-200">
              {appliedCoupon ? (
                <div className="bg-yellow-50 border-2 border-yellow-500 rounded-lg p-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Tag className="w-4 h-4 text-yellow-600" />
                    <div>
                      <p className="font-semibold text-yellow-800">{appliedCoupon.code}</p>
                      <p className="text-xs text-yellow-600">€{appliedCoupon.discount.toFixed(2)} korting</p>
                    </div>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-red-600 hover:bg-red-100 rounded-lg p-1.5 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => {
                        setCouponCode(e.target.value);
                        setCouponError('');
                      }}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          applyCoupon();
                        }
                      }}
                      placeholder="Kortingscode"
                      className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-yellow-500"
                    />
                    <Button
                      onClick={applyCoupon}
                      className="bg-yellow-500 hover:bg-yellow-600 text-white px-4"
                    >
                      Toepassen
                    </Button>
                  </div>
                  {couponError && (
                    <p className="text-red-600 text-sm mt-2">{couponError}</p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Summary - Fixed */}
      {cart.length > 0 && (
        <div className="border-t border-gray-200 bg-white">
          <div className="px-4 pt-4 pb-2 space-y-2">
            <div className="flex justify-between text-base">
              <span>Subtotaal</span>
              <span>€ {subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-base">
              <span>Bezorgbijdrage</span>
              <span>€ {deliveryFee.toFixed(2)}</span>
            </div>
            {appliedCoupon && (
              <div className="flex justify-between text-base text-yellow-600">
                <span>Korting</span>
                <span>-€ {discount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-xl font-bold pt-2 border-t border-gray-200">
              <span>Totaal</span>
              <span>€ {total.toFixed(2)}</span>
            </div>
          </div>

          <div className="px-4 py-3 flex gap-3">
            <Button
              onClick={onBack}
              className="flex-1 bg-white hover:bg-gray-50 text-gray-800 border-2 border-gray-300 py-6 flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-bold">Doorgaan met bestellen</span>
            </Button>
            <Button
              onClick={onCheckout}
              className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-black py-6 font-bold"
            >
              Afrekenen
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
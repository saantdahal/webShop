import { ArrowLeft, Home, Store, MapPin, Flag, Hash, User, Mail, Phone, Calendar, ArrowRight, Wallet, CreditCard, Lock } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import { useState, useEffect } from 'react';
import { VestigingSelectiePopup } from './VestigingSelectiePopup';
import { TimePickerPopup } from './TimePickerPopup';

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

interface CheckoutPageProps {
  cart: CartItem[];
  onBack: () => void;
  total: number;
  subtotal: number;
  deliveryFee: number;
  discount: number;
  initialPostcode?: string;
}

export function CheckoutPage({ cart, onBack, total, subtotal, deliveryFee, discount, initialPostcode }: CheckoutPageProps) {
  const [orderMethod, setOrderMethod] = useState<'delivery' | 'takeaway'>('delivery');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'ideal' | 'creditcard' | 'paypal'>('cash');
  const [saveAddress, setSaveAddress] = useState(false);
  const [streetAddress, setStreetAddress] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [houseNumber, setHouseNumber] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [deliveryInstructions, setDeliveryInstructions] = useState('');
  const [showVestigingPopup, setShowVestigingPopup] = useState(false);
  const [selectedVestiging, setSelectedVestiging] = useState('');
  const [showTimePickerPopup, setShowTimePickerPopup] = useState(false);
  const [selectedTime, setSelectedTime] = useState('');

  // Set initial postcode from homepage
  useEffect(() => {
    if (initialPostcode) {
      setPostalCode(initialPostcode);
    }
  }, [initialPostcode]);

  // Handle order method change
  const handleOrderMethodChange = (method: 'delivery' | 'takeaway') => {
    if (method === 'takeaway' && orderMethod === 'delivery') {
      // Switching to takeaway - show popup
      setOrderMethod(method);
      setShowVestigingPopup(true);
    } else {
      setOrderMethod(method);
    }
  };

  const getSizeLabel = (sizeId: string) => {
    const sizes: { [key: string]: string } = {
      small: 'Klein',
      medium: 'Normaal',
      large: 'Groot'
    };
    return sizes[sizeId] || sizeId;
  };

  const handlePlaceOrder = () => {
    alert('Bestelling geplaatst! Bedankt voor je bestelling.');
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-4 flex items-center gap-4 sticky top-0 z-50">
        <button
          onClick={onBack}
          className="hover:bg-gray-100 rounded-full p-2 transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="text-xl font-bold">Afrekenen</h1>
      </header>

      <div className="max-w-4xl mx-auto p-4 pb-24">
        {/* Order Method */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Store className="w-5 h-5 text-yellow-600" />
            <h2 className="font-bold text-lg">Order Method</h2>
          </div>
          <div className="space-y-3">
            <button
              onClick={() => handleOrderMethodChange('delivery')}
              className={`w-full flex items-center justify-between p-4 rounded-xl transition-all ${
                orderMethod === 'delivery'
                  ? 'bg-yellow-50 border-2 border-yellow-600'
                  : 'bg-white border-2 border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <Home className="w-6 h-6 text-yellow-600" />
                <span className="font-semibold">Delivery</span>
              </div>
              {orderMethod === 'delivery' && (
                <div className="w-6 h-6 bg-yellow-600 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </button>

            <button
              onClick={() => handleOrderMethodChange('takeaway')}
              className={`w-full flex items-center justify-between p-4 rounded-xl transition-all ${
                orderMethod === 'takeaway'
                  ? 'bg-yellow-50 border-2 border-yellow-600'
                  : 'bg-white border-2 border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <Store className="w-6 h-6 text-gray-600" />
                <span className="font-semibold">Takeaway</span>
              </div>
              {orderMethod === 'takeaway' && (
                <div className="w-6 h-6 bg-yellow-600 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </button>
          </div>
        </div>

        {/* Delivery Address */}
        {orderMethod === 'delivery' && (
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="w-5 h-5 text-yellow-600" />
              <h2 className="font-bold text-lg">Delivery Address</h2>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-sm text-gray-700 mb-1">
                  Street address <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={streetAddress}
                    onChange={(e) => setStreetAddress(e.target.value)}
                    placeholder="Search for street, city, er postal ..."
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-yellow-600"
                  />
                  <ArrowRight className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="relative">
                  <Store className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City"
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-yellow-600"
                  />
                </div>
                <div className="relative">
                  <Flag className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="Country"
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-yellow-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="relative">
                  <Hash className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="Postal Co..."
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-yellow-600"
                  />
                </div>
                <div className="relative">
                  <Home className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={houseNumber}
                    onChange={(e) => setHouseNumber(e.target.value)}
                    placeholder="House No..."
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-yellow-600"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Your Information */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <User className="w-5 h-5 text-yellow-600" />
            <h2 className="font-bold text-lg">Your Information</h2>
          </div>

          <div className="space-y-3">
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Voer je naam in"
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-yellow-600"
              />
            </div>

            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Jouw e-mail"
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-yellow-600"
              />
            </div>

            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone Number"
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-yellow-600"
              />
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2">
            <button
              onClick={() => setSaveAddress(!saveAddress)}
              className={`w-6 h-6 rounded flex items-center justify-center border-2 transition-colors ${
                saveAddress
                  ? 'bg-yellow-600 border-yellow-600'
                  : 'border-gray-300 bg-white'
              }`}
            >
              {saveAddress && (
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </button>
            <span className="text-gray-700">Onthoud mijn adres</span>
          </div>
        </div>

        {/* Scheduled Time */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Calendar className="w-5 h-5 text-yellow-600" />
            <h2 className="font-bold text-lg">Scheduled Time</h2>
          </div>

          <button
            onClick={() => setShowTimePickerPopup(true)}
            className="w-full"
          >
            <div className="relative flex-1">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={selectedTime || ''}
                placeholder="Kies een tijd"
                readOnly
                className="w-full pl-12 pr-12 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-yellow-600 cursor-pointer"
              />
              <ArrowRight className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>
          </button>
        </div>

        {/* Delivery Instructions */}
        <div className="mb-6">
          <h3 className="font-bold text-base mb-2">Instructie voor de bezorger</h3>
          <textarea
            value={deliveryInstructions}
            onChange={(e) => setDeliveryInstructions(e.target.value)}
            placeholder="Bijv. bel aan bij nummer 2..."
            rows={3}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-yellow-600 resize-none"
          />
        </div>

        {/* Payment Method */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Wallet className="w-5 h-5 text-yellow-600" />
            <h2 className="font-bold text-lg">Betaalmethode</h2>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => setPaymentMethod('cash')}
              className={`w-full flex items-center justify-between p-4 rounded-xl transition-all ${
                paymentMethod === 'cash'
                  ? 'bg-yellow-50 border-2 border-yellow-600'
                  : 'bg-white border-2 border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <Wallet className="w-6 h-6 text-yellow-600" />
                <span className="font-semibold">Cash on Delivery</span>
              </div>
              {paymentMethod === 'cash' && (
                <div className="w-6 h-6 bg-yellow-600 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </button>

            <button
              onClick={() => setPaymentMethod('ideal')}
              className={`w-full flex items-center justify-between p-4 rounded-xl transition-all ${
                paymentMethod === 'ideal'
                  ? 'bg-yellow-50 border-2 border-yellow-600'
                  : 'bg-white border-2 border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <CreditCard className="w-6 h-6 text-gray-600" />
                <span className="font-semibold">iDEAL</span>
              </div>
              {paymentMethod === 'ideal' && (
                <div className="w-6 h-6 bg-yellow-600 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </button>

            <button
              onClick={() => setPaymentMethod('creditcard')}
              className={`w-full flex items-center justify-between p-4 rounded-xl transition-all ${
                paymentMethod === 'creditcard'
                  ? 'bg-yellow-50 border-2 border-yellow-600'
                  : 'bg-white border-2 border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <CreditCard className="w-6 h-6 text-gray-600" />
                <span className="font-semibold">Credit Card</span>
              </div>
              {paymentMethod === 'creditcard' && (
                <div className="w-6 h-6 bg-yellow-600 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </button>

            <button
              onClick={() => setPaymentMethod('paypal')}
              className={`w-full flex items-center justify-between p-4 rounded-xl transition-all ${
                paymentMethod === 'paypal'
                  ? 'bg-yellow-50 border-2 border-yellow-600'
                  : 'bg-white border-2 border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <Wallet className="w-6 h-6 text-gray-600" />
                <span className="font-semibold">PayPal</span>
              </div>
              {paymentMethod === 'paypal' && (
                <div className="w-6 h-6 bg-yellow-600 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </button>
          </div>
        </div>

        {/* Place Order Button */}
        <button
          onClick={handlePlaceOrder}
          className="w-full bg-yellow-600 hover:bg-yellow-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 mb-6 transition-colors"
        >
          <Lock className="w-5 h-5" />
          <span>Plaats Order: €{total.toFixed(2)}</span>
        </button>

        {/* Order Summary */}
        <div className="bg-white rounded-xl p-4 border-2 border-gray-200">
          <div className="flex items-center gap-2 mb-4">
            <Wallet className="w-5 h-5 text-yellow-600" />
            <h2 className="font-bold text-lg">Order Summary</h2>
          </div>

          <div className="space-y-4 mb-4">
            {cart.map((item, index) => (
              <div key={index} className="flex gap-3">
                <ImageWithFallback
                  src={item.productImage}
                  alt={item.productName}
                  className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                />
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="bg-gray-200 text-gray-700 px-2 py-0.5 rounded text-xs font-semibold">
                          x{item.quantity}
                        </span>
                        <h3 className="font-bold text-sm">{item.productName}</h3>
                      </div>
                      <p className="text-xs text-gray-600">
                        {item.quantity} x {getSizeLabel(item.size)} {item.size}
                      </p>
                    </div>
                    <span className="font-bold">€{item.totalPrice.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-200 pt-3 space-y-2">
            <div className="flex justify-between text-base">
              <span>Subtotal</span>
              <span>€{subtotal.toFixed(2)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-base text-yellow-600">
                <span>Korting</span>
                <span>-€{discount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-xl font-bold pt-2 border-t border-gray-200">
              <span>Totaal</span>
              <span className="text-yellow-600">€{total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Vestiging Selectie Popup */}
      {showVestigingPopup && (
        <VestigingSelectiePopup
          onClose={() => setShowVestigingPopup(false)}
          onSelectVestiging={(vestiging) => {
            setSelectedVestiging(vestiging);
            setShowVestigingPopup(false);
            setShowTimePickerPopup(true);
          }}
        />
      )}

      {/* Time Picker Popup */}
      {showTimePickerPopup && (
        <TimePickerPopup
          onClose={() => setShowTimePickerPopup(false)}
          onSelectTime={(time) => {
            setSelectedTime(time);
            setShowTimePickerPopup(false);
          }}
        />
      )}
    </div>
  );
}
import { useState } from 'react';
import { 
  User, 
  MapPin, 
  CreditCard, 
  Clock, 
  Heart, 
  Bell, 
  Shield, 
  Gift,
  ChevronRight,
  Star,
  Package,
  Settings,
  LogOut,
  Edit2,
  Check,
  AlertCircle
} from 'lucide-react';
import { useAuth } from './AuthContext';
import { LoginModal } from './LoginModal';
import logoImage from 'figma:asset/af9d1b2a6f274048f76b27e5704781b877492462.png';
import heroBackgroundImage from 'figma:asset/175d066532eb18d9e27a04c68e04f914d6f4425c.png';

interface ProfilePageProps {
  onBack: () => void;
}

export function ProfilePage({ onBack }: ProfilePageProps) {
  const { user, logout, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'settings'>('overview');
  const [showLoginModal, setShowLoginModal] = useState(!isAuthenticated);

  const handleLogout = () => {
    logout();
    onBack();
  };

  // Automatically open login modal if not authenticated
  if (!isAuthenticated) {
    return (
      <>
        <LoginModal 
          isOpen={showLoginModal} 
          onClose={() => {
            setShowLoginModal(false);
            onBack();
          }} 
          initialTab="login"
        />
      </>
    );
  }

  // Mock data
  const loyaltyPoints = 245;
  const nextRewardAt = 300;
  const ordersCount = 12;

  // Active order tracking - set to null if no active order
  const activeOrder = {
    id: '1235',
    date: '13 feb 2026, 18:30',
    items: ['Pasta Alfredo met kip', 'Tiramisu', 'Coca Cola'],
    total: 21.45,
    status: 'onderweg', // 'geplaatst', 'in_voorbereiding', 'onderweg', 'bezorgd'
    estimatedTime: '19:00',
    driver: 'Ahmed',
    restaurant: 'Yamie Pastabar Amsterdam Centrum'
  };

  const getOrderStatusStep = (status: string) => {
    const steps = ['geplaatst', 'in_voorbereiding', 'onderweg', 'bezorgd'];
    return steps.indexOf(status) + 1;
  };

  const getStatusLabel = (status: string) => {
    const labels: { [key: string]: string } = {
      'geplaatst': 'Bestelling geplaatst',
      'in_voorbereiding': 'In voorbereiding',
      'onderweg': 'Onderweg naar jou',
      'bezorgd': 'Bezorgd'
    };
    return labels[status] || status;
  };

  const getStatusColor = (status: string) => {
    const colors: { [key: string]: string} = {
      'geplaatst': 'bg-blue-500',
      'in_voorbereiding': 'bg-yellow-500',
      'onderweg': 'bg-yellow-500',
      'bezorgd': 'bg-yellow-400'
    };
    return colors[status] || 'bg-gray-500';
  };

  const recentOrders = [
    {
      id: '1234',
      date: '8 feb 2026',
      items: 'Pasta Alfredo, Tiramisu',
      total: 18.95,
      status: 'Bezorgd'
    },
    {
      id: '1233',
      date: '1 feb 2026',
      items: 'Pasta Carbonara, Friet',
      total: 16.90,
      status: 'Bezorgd'
    },
    {
      id: '1232',
      date: '28 jan 2026',
      items: 'Pasta Bolognese',
      total: 13.95,
      status: 'Bezorgd'
    }
  ];

  const favoriteItems = [
    { id: 1, name: 'Pasta Alfredo met kip', price: 12.95 },
    { id: 2, name: 'Pasta Carbonara', price: 12.95 },
    { id: 3, name: 'Tiramisu', price: 5.95 },
    { id: 4, name: 'Pasta Bolognese', price: 13.95 },
    { id: 5, name: 'Zalm Pasta', price: 15.95 }
  ];

  const savedAddresses = [
    {
      id: 1,
      type: 'Thuis',
      address: 'Hoofdstraat 123',
      postcode: '1234 AB',
      city: 'Amsterdam',
      isDefault: true
    },
    {
      id: 2,
      type: 'Werk',
      address: 'Kantoorplein 45',
      postcode: '1000 AA',
      city: 'Amsterdam',
      isDefault: false
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-black text-white sticky top-0 z-40">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between relative">
          {/* Back Button */}
          <button
            onClick={onBack}
            className="hover:bg-gray-800 rounded-full p-2 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          {/* Logo Center */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <img src={logoImage} alt="Yamie Pastabar" className="h-10 md:h-12" />
          </div>
          
          {/* Spacer for layout balance */}
          <div className="w-10"></div>
        </div>
      </header>

      {/* Profile Hero */}
      <div className="relative text-white py-8 overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBackgroundImage})` }}
        >
          {/* Overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/40"></div>
        </div>
        
        {/* Content */}
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg">
              <User className="w-10 h-10 text-yellow-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold mb-1 drop-shadow-lg">{user?.name || 'Welkom'}</h1>
              <p className="text-white/90 text-sm drop-shadow">{user?.email}</p>
            </div>
          </div>

          {/* Loyalty Card */}
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Gift className="w-5 h-5 text-yellow-600" />
                <span className="font-semibold text-gray-900">Yamie Punten</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{loyaltyPoints}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
              <div 
                className="bg-yellow-400 h-2 rounded-full transition-all"
                style={{ width: `${(loyaltyPoints / nextRewardAt) * 100}%` }}
              ></div>
            </div>
            <p className="text-xs text-gray-700">
              Nog {nextRewardAt - loyaltyPoints} punten tot je volgende gratis pasta! 🍝
            </p>
          </div>
        </div>
      </div>

      {/* Quick Stats / Active Order Tracker */}
      <div className="container mx-auto px-4 mt-6 mb-6">
        {activeOrder ? (
          /* Active Order Tracker */
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            {/* Header */}
            <div className={`${getStatusColor(activeOrder.status)} p-4 text-white`}>
              <div className="flex items-center justify-between mb-2">
                <div>
                  <div className="text-sm opacity-90">Bestelling #{activeOrder.id}</div>
                  <div className="text-xl font-bold">{getStatusLabel(activeOrder.status)}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm opacity-90">Verwacht om</div>
                  <div className="text-2xl font-bold">{activeOrder.estimatedTime}</div>
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="px-4 py-6 bg-gray-50">
              <div className="flex items-center justify-between mb-2">
                {['geplaatst', 'in_voorbereiding', 'onderweg', 'bezorgd'].map((step, index) => {
                  const currentStep = getOrderStatusStep(activeOrder.status);
                  const isComplete = index + 1 <= currentStep;
                  const isCurrent = index + 1 === currentStep;
                  
                  return (
                    <div key={step} className="flex-1 relative">
                      <div className="flex flex-col items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                          isComplete 
                            ? 'bg-yellow-400 text-white' 
                            : 'bg-gray-200 text-gray-400'
                        } ${isCurrent ? 'ring-4 ring-yellow-200' : ''}`}>
                          {isComplete ? (
                            <Check className="w-5 h-5" />
                          ) : (
                            <div className="w-2 h-2 rounded-full bg-current"></div>
                          )}
                        </div>
                        <div className={`text-xs mt-2 font-medium text-center ${
                          isComplete ? 'text-gray-900' : 'text-gray-400'
                        }`}>
                          {getStatusLabel(step).split(' ')[0]}
                        </div>
                      </div>
                      {index < 3 && (
                        <div className={`absolute top-5 left-1/2 w-full h-0.5 ${
                          index + 1 < currentStep ? 'bg-yellow-400' : 'bg-gray-200'
                        }`} style={{ zIndex: -1 }}></div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Order Details */}
            <div className="p-4 border-t border-gray-200">
              <div className="flex items-center justify-between mb-3">
                <div className="font-semibold text-gray-900">Je bestelling</div>
                <div className="font-bold text-gray-900">€{activeOrder.total.toFixed(2)}</div>
              </div>
              <div className="space-y-1 mb-3">
                {activeOrder.items.map((item, index) => (
                  <div key={index} className="text-sm text-gray-600">• {item}</div>
                ))}
              </div>
              {activeOrder.status === 'onderweg' && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Package className="w-4 h-4 text-yellow-600" />
                    <span className="text-sm font-semibold text-gray-900">Bezorger: {activeOrder.driver}</span>
                  </div>
                  <div className="text-xs text-gray-600">Je bestelling is onderweg naar jou!</div>
                </div>
              )}
              <button className="w-full py-3 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg font-semibold transition-colors">
                Live tracking
              </button>
            </div>
          </div>
        ) : (
          /* No Active Order - Show Order Count */
          <div className="bg-white rounded-xl p-6 shadow-md text-center">
            <Package className="w-8 h-8 mx-auto mb-3 text-yellow-600" />
            <div className="text-3xl font-bold text-gray-900 mb-1">{ordersCount}</div>
            <div className="text-sm text-gray-600">Bestellingen</div>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="container mx-auto px-4 mb-4">
        <div className="bg-white rounded-xl p-1 shadow-sm flex gap-1">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'overview'
                ? 'bg-yellow-500 text-white'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Overzicht
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'orders'
                ? 'bg-yellow-500 text-white'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Bestellingen
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'settings'
                ? 'bg-yellow-500 text-white'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Instellingen
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 pb-24">
        {activeTab === 'overview' && (
          <div className="space-y-4">
            {/* Saved Addresses */}
            <div className="bg-white rounded-2xl shadow-md overflow-hidden">
              <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-yellow-600" />
                  <h2 className="font-bold text-lg">Adressen</h2>
                </div>
                <button className="text-yellow-600 hover:text-yellow-700">
                  <Edit2 className="w-5 h-5" />
                </button>
              </div>
              <div className="divide-y divide-gray-100">
                {savedAddresses.map((address) => (
                  <div key={address.id} className="p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-gray-900">{address.type}</span>
                          {address.isDefault && (
                            <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full">
                              Standaard
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">{address.address}</p>
                        <p className="text-sm text-gray-600">{address.postcode} {address.city}</p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    </div>
                  </div>
                ))}
                <button className="w-full p-4 text-center text-yellow-600 hover:bg-yellow-50 transition-colors font-medium">
                  + Nieuw adres toevoegen
                </button>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="bg-white rounded-2xl shadow-md overflow-hidden">
              <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-yellow-600" />
                  <h2 className="font-bold text-lg">Betaalmethoden</h2>
                </div>
                <button className="text-yellow-600 hover:text-yellow-700">
                  <Edit2 className="w-5 h-5" />
                </button>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-8 bg-gradient-to-r from-blue-600 to-blue-400 rounded flex items-center justify-center text-white text-xs font-bold">
                      VISA
                    </div>
                    <div>
                      <div className="font-medium text-sm">•••• 4242</div>
                      <div className="text-xs text-gray-500">Verloopt 12/26</div>
                    </div>
                  </div>
                  <Check className="w-5 h-5 text-yellow-600" />
                </div>
                <button className="w-full py-3 text-center text-yellow-600 hover:bg-yellow-50 transition-colors font-medium rounded-lg border-2 border-dashed border-gray-300">
                  + Nieuwe betaalmethode
                </button>
              </div>
            </div>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="w-full bg-red-500 hover:bg-red-600 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-md transition-colors"
            >
              <LogOut className="w-5 h-5" />
              Uitloggen
            </button>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="space-y-4">
            {/* Order History */}
            <div className="bg-white rounded-2xl shadow-md overflow-hidden">
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-yellow-600" />
                  <h2 className="font-bold text-lg">Bestelgeschiedenis</h2>
                </div>
              </div>
              <div className="divide-y divide-gray-100">
                {recentOrders.map((order) => (
                  <div key={order.id} className="p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="font-semibold text-gray-900 mb-1">Bestelling #{order.id}</div>
                        <div className="text-sm text-gray-600 mb-1">{order.date}</div>
                        <div className="text-sm text-gray-700">{order.items}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-gray-900 mb-1">€{order.total.toFixed(2)}</div>
                        <div className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full">
                          {order.status}
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <button className="flex-1 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                        Details
                      </button>
                      <button className="flex-1 py-2 bg-yellow-500 text-white rounded-lg text-sm font-medium hover:bg-yellow-600 transition-colors">
                        Opnieuw bestellen
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Empty state if no more orders */}
            <div className="bg-white rounded-2xl shadow-md p-8 text-center">
              <Package className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <h3 className="font-semibold text-gray-900 mb-2">Dat waren al je bestellingen</h3>
              <p className="text-sm text-gray-600 mb-4">
                Klaar voor je volgende pasta?
              </p>
              <button 
                onClick={onBack}
                className="bg-yellow-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-yellow-600 transition-colors"
              >
                Naar het menu
              </button>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-4">
            {/* Account Settings */}
            <div className="bg-white rounded-2xl shadow-md overflow-hidden">
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <Settings className="w-5 h-5 text-yellow-600" />
                  <h2 className="font-bold text-lg">Account instellingen</h2>
                </div>
              </div>
              <div className="divide-y divide-gray-100">
                <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <User className="w-5 h-5 text-gray-600" />
                    <span className="font-medium text-gray-900">Persoonlijke gegevens</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </button>
                <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <Shield className="w-5 h-5 text-gray-600" />
                    <span className="font-medium text-gray-900">Wachtwoord wijzigen</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </button>
              </div>
            </div>

            {/* Notifications */}
            <div className="bg-white rounded-2xl shadow-md overflow-hidden">
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-yellow-600" />
                  <h2 className="font-bold text-lg">Notificaties</h2>
                </div>
              </div>
              <div className="p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-gray-900">Push notificaties</div>
                    <div className="text-sm text-gray-600">Ontvang updates over je bestellingen</div>
                  </div>
                  <button className="w-12 h-6 bg-yellow-500 rounded-full relative">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-gray-900">Email notificaties</div>
                    <div className="text-sm text-gray-600">Ontvang aanbiedingen en nieuws</div>
                  </div>
                  <button className="w-12 h-6 bg-yellow-500 rounded-full relative">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-gray-900">SMS notificaties</div>
                    <div className="text-sm text-gray-600">Ontvang bezorg updates per SMS</div>
                  </div>
                  <button className="w-12 h-6 bg-gray-300 rounded-full relative">
                    <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                  </button>
                </div>
              </div>
            </div>

            {/* Dietary Preferences */}
            <div className="bg-white rounded-2xl shadow-md overflow-hidden">
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-orange-500" />
                  <h2 className="font-bold text-lg">Dieetvoorkeuren & Allergieën</h2>
                </div>
              </div>
              <div className="p-4">
                <p className="text-sm text-gray-600 mb-4">
                  Help ons je beter van dienst te zijn door je dieetwensen en allergieën door te geven.
                </p>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 p-2 bg-red-50 border border-red-200 rounded-lg">
                    <span className="text-lg">🥜</span>
                    <span className="text-sm font-medium text-gray-900">Noten allergie</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-orange-50 border border-orange-200 rounded-lg">
                    <span className="text-lg">🌾</span>
                    <span className="text-sm font-medium text-gray-900">Glutenvrij voorkeur</span>
                  </div>
                </div>
                <button className="w-full py-3 text-center text-yellow-600 hover:bg-yellow-50 transition-colors font-medium rounded-lg border-2 border-dashed border-gray-300">
                  + Voorkeur toevoegen
                </button>
              </div>
            </div>

            {/* Support */}
            <div className="bg-white rounded-2xl shadow-md overflow-hidden">
              <div className="p-4 border-b border-gray-200">
                <h2 className="font-bold text-lg">Support</h2>
              </div>
              <div className="divide-y divide-gray-100">
                <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                  <span className="font-medium text-gray-900">Help & FAQ</span>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </button>
                <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                  <span className="font-medium text-gray-900">Contact opnemen</span>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </button>
                <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                  <span className="font-medium text-gray-900">Algemene voorwaarden</span>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </button>
                <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                  <span className="font-medium text-gray-900">Privacybeleid</span>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </button>
              </div>
            </div>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="w-full bg-red-500 hover:bg-red-600 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-md transition-colors"
            >
              <LogOut className="w-5 h-5" />
              Uitloggen
            </button>

            {/* App Version */}
            <div className="text-center text-sm text-gray-500 py-4">
              Yamie Pastabar v1.0.0
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
import { Button } from './ui/button';
import { ShoppingCart, User, Gift, Menu, X, LogOut } from 'lucide-react';
import { useState } from 'react';
import logoImage from 'figma:asset/af9d1b2a6f274048f76b27e5704781b877492462.png';
import { useAuth } from './AuthContext';
import { LoginModal } from './LoginModal';

interface TopHeaderProps {
  onLogoClick?: () => void;
  onCartClick?: () => void;
  cartItemCount?: number;
  onProfileClick?: () => void;
}

export function TopHeader({ onLogoClick, onCartClick, cartItemCount = 0, onProfileClick }: TopHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [initialTab, setInitialTab] = useState<'login' | 'register'>('login');
  const { user, isAuthenticated, logout } = useAuth();

  const openLoginModal = (tab: 'login' | 'register' = 'login') => {
    setInitialTab(tab);
    setLoginModalOpen(true);
  };

  const handleProfileClick = () => {
    if (onProfileClick) {
      onProfileClick();
    }
  };

  return (
    <header className="bg-black text-white">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button 
            onClick={onLogoClick || (() => window.location.reload())} 
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <img src={logoImage} alt="Spare Rib Express" className="h-8 md:h-10 w-auto" />
          </button>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-3">
            <Button 
              variant="ghost" 
              className="text-white hover:bg-gray-800"
            >
              Catering
            </Button>
            <Button 
              variant="ghost" 
              className="text-white hover:bg-gray-800"
            >
              Franchise
            </Button>
            <Button 
              variant="ghost" 
              className="text-white hover:bg-gray-800"
            >
              Werken bij
            </Button>
            <Button 
              variant="ghost" 
              className="text-white hover:bg-gray-800"
            >
              Over ons
            </Button>
            {isAuthenticated ? (
              <>
                <button
                  onClick={handleProfileClick}
                  className="text-white px-3 py-2 flex items-center gap-2 hover:bg-gray-800 rounded-md transition-colors cursor-pointer"
                >
                  <User className="w-5 h-5" />
                  <span>Hoi, {user?.name}</span>
                </button>
                <Button 
                  variant="ghost" 
                  className="text-white hover:bg-gray-800 flex items-center gap-2"
                  onClick={logout}
                >
                  <LogOut className="w-5 h-5" />
                  Uitloggen
                </Button>
              </>
            ) : (
              <Button 
                variant="ghost" 
                className="text-white hover:bg-gray-800 flex items-center gap-2"
                onClick={handleProfileClick}
              >
                <User className="w-5 h-5" />
                Inloggen/Registreren
              </Button>
            )}
            <button 
              onClick={onCartClick}
              className="p-2 hover:bg-gray-800 rounded-md relative"
            >
              <ShoppingCart className="w-6 h-6 text-yellow-400" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          <div className="flex lg:hidden items-center gap-2">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 hover:bg-gray-800 rounded-md z-50"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Fullscreen Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 bg-yellow-50 z-40 flex flex-col">
          {/* Header with logo and close */}
          <div className="bg-black text-white px-4 py-3 flex items-center justify-between">
            <button 
              onClick={onLogoClick || (() => window.location.reload())} 
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <img src={logoImage} alt="Yamie Pastabar" className="h-8 md:h-10 w-auto" />
            </button>
            <button 
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 hover:bg-gray-800 rounded-md"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Menu Items - Centered */}
          <div className="flex-1 flex flex-col items-center justify-start pt-16 px-8 space-y-6">
            <button 
              onClick={() => setMobileMenuOpen(false)}
              className="text-black text-2xl font-semibold hover:text-yellow-600 transition-colors"
            >
              Catering
            </button>
            <button 
              onClick={() => setMobileMenuOpen(false)}
              className="text-black text-2xl font-semibold hover:text-yellow-600 transition-colors"
            >
              Franchise
            </button>
            <button 
              onClick={() => setMobileMenuOpen(false)}
              className="text-black text-2xl font-semibold hover:text-yellow-600 transition-colors"
            >
              Werken bij
            </button>
            <button 
              onClick={() => setMobileMenuOpen(false)}
              className="text-black text-2xl font-semibold hover:text-yellow-600 transition-colors"
            >
              Over ons
            </button>
            
            <div className="w-full max-w-xs h-px bg-gray-300 my-4"></div>
            
            {isAuthenticated ? (
              <>
                <button
                  onClick={() => {
                    handleProfileClick();
                    setMobileMenuOpen(false);
                  }}
                  className="text-black text-2xl font-semibold hover:text-yellow-600 transition-colors flex items-center gap-3"
                >
                  <User className="w-7 h-7" />
                  Hoi, {user?.name}
                </button>
                <button 
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="text-black text-2xl font-semibold hover:text-yellow-600 transition-colors flex items-center gap-3"
                >
                  <LogOut className="w-7 h-7" />
                  Uitloggen
                </button>
              </>
            ) : (
              <button 
                onClick={() => {
                  handleProfileClick();
                  setMobileMenuOpen(false);
                }}
                className="text-black text-2xl font-semibold hover:text-yellow-600 transition-colors flex items-center gap-3"
              >
                <User className="w-7 h-7" />
                Inloggen/Registreren
              </button>
            )}

            <button 
              onClick={() => {
                if (onCartClick) onCartClick();
                setMobileMenuOpen(false);
              }}
              className="text-black text-2xl font-semibold hover:text-yellow-600 transition-colors flex items-center gap-3 relative"
            >
              <ShoppingCart className="w-7 h-7" />
              Winkelmand
              {cartItemCount > 0 && (
                <span className="bg-red-500 text-white text-sm font-bold rounded-full w-6 h-6 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      )}

      <LoginModal isOpen={loginModalOpen} onClose={() => setLoginModalOpen(false)} initialTab={initialTab} />
    </header>
  );
}
import { useState } from 'react';
import { TopHeader } from './components/TopHeader';
import { CategoryNav } from './components/CategoryNav';
import { HeroWithOrder } from './components/HeroWithOrder';
import { DealsShowcase } from './components/DealsShowcase';
import { SimpleFooter } from './components/SimpleFooter';
import { MobileBottomNav } from './components/MobileBottomNav';
import { ShopPage } from './components/ShopPage';
import { ProductDetailPage } from './components/ProductDetailPage';
import { CartPage } from './components/CartPage';
import { CheckoutPage } from './components/CheckoutPage';
import { DealsPage } from './components/DealsPage';
import { AuthProvider } from './components/AuthContext';
import { ProfilePage } from './components/ProfilePage';
import { RewardsPage } from './components/RewardsPage';
import { ReviewsPage } from './components/ReviewsPage';
import { VideosPage } from './components/VideosPage';

export interface CartItem {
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

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'shop' | 'product' | 'cart' | 'checkout' | 'deals' | 'profile' | 'rewards' | 'reviews' | 'videos'>('home');
  const [previousPage, setPreviousPage] = useState<'home' | 'shop' | 'product' | 'cart' | 'checkout' | 'deals' | 'profile' | 'rewards' | 'reviews' | 'videos'>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number } | null>(null);
  const [userPostcode, setUserPostcode] = useState<string>('');

  const navigateToPage = (page: typeof currentPage) => {
    setPreviousPage(currentPage);
    setCurrentPage(page);
  };

  const addToCart = (item: CartItem) => {
    setCart([...cart, item]);
    console.log('Item toegevoegd aan winkelwagen:', item);
    console.log('Totaal items in cart:', cart.length + 1);
  };

  const updateCartItemQuantity = (index: number, newQuantity: number) => {
    const newCart = [...cart];
    const item = newCart[index];
    const pricePerUnit = item.totalPrice / item.quantity;
    newCart[index] = {
      ...item,
      quantity: newQuantity,
      totalPrice: pricePerUnit * newQuantity
    };
    setCart(newCart);
  };

  const removeCartItem = (index: number) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const calculateSubtotal = () => {
    return cart.reduce((sum, item) => sum + item.totalPrice, 0);
  };

  const deliveryFee = 2.50;
  const subtotal = calculateSubtotal();
  const discount = appliedCoupon ? appliedCoupon.discount : 0;
  const total = Math.max(0, subtotal + deliveryFee - discount);

  const handlePostcodeChange = (postcode: string, type: 'bezorgen' | 'afhalen') => {
    setUserPostcode(postcode);
  };

  // Calculate total items in cart (sum of all quantities)
  const getTotalCartItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  if (currentPage === 'checkout') {
    return (
      <AuthProvider>
        <div className="min-h-screen">
          <CheckoutPage 
            cart={cart}
            onBack={() => setCurrentPage('cart')}
            total={total}
            subtotal={subtotal}
            deliveryFee={deliveryFee}
            discount={discount}
            initialPostcode={userPostcode}
          />
        </div>
      </AuthProvider>
    );
  }

  if (currentPage === 'cart') {
    return (
      <AuthProvider>
        <div className="min-h-screen">
          <CartPage 
            cart={cart}
            onBack={() => setCurrentPage('shop')}
            onUpdateQuantity={updateCartItemQuantity}
            onRemoveItem={removeCartItem}
            onCheckout={() => setCurrentPage('checkout')}
            appliedCoupon={appliedCoupon}
            onApplyCoupon={setAppliedCoupon}
          />
        </div>
      </AuthProvider>
    );
  }

  if (currentPage === 'product') {
    return (
      <AuthProvider>
        <div className="min-h-screen pb-20 lg:pb-0">
          <ProductDetailPage 
            onBack={() => setCurrentPage(previousPage === 'videos' ? 'videos' : 'shop')} 
            onAddToCart={(item) => {
              addToCart(item);
              setCurrentPage('shop');
            }}
          />
        </div>
      </AuthProvider>
    );
  }

  if (currentPage === 'shop') {
    return (
      <AuthProvider>
        <div className="min-h-screen pb-20 lg:pb-0">
          <TopHeader 
            onLogoClick={() => setCurrentPage('home')}
            onCartClick={() => setCurrentPage('cart')}
            onProfileClick={() => setCurrentPage('profile')}
            cartItemCount={getTotalCartItems()}
          />
          <ShopPage onProductClick={() => setCurrentPage('product')} />
          <SimpleFooter />
          <MobileBottomNav 
            onCartClick={() => setCurrentPage('cart')}
            onDealsClick={() => setCurrentPage('deals')}
            onProfileClick={() => setCurrentPage('profile')}
            onRewardsClick={() => setCurrentPage('rewards')}
            onReviewsClick={() => setCurrentPage('reviews')}
            onVideosClick={() => setCurrentPage('videos')}
            cartItemCount={getTotalCartItems()}
          />
        </div>
      </AuthProvider>
    );
  }

  if (currentPage === 'deals') {
    return (
      <AuthProvider>
        <div className="min-h-screen pb-20 lg:pb-0">
          <DealsPage onBack={() => setCurrentPage('home')} />
          <MobileBottomNav 
            onCartClick={() => setCurrentPage('cart')}
            onDealsClick={() => setCurrentPage('deals')}
            onProfileClick={() => setCurrentPage('profile')}
            onRewardsClick={() => setCurrentPage('rewards')}
            onReviewsClick={() => setCurrentPage('reviews')}
            onVideosClick={() => setCurrentPage('videos')}
            cartItemCount={getTotalCartItems()}
            currentPage="deals"
          />
        </div>
      </AuthProvider>
    );
  }

  if (currentPage === 'profile') {
    return (
      <AuthProvider>
        <div className="min-h-screen pb-20 lg:pb-0">
          <ProfilePage onBack={() => setCurrentPage('home')} />
          <MobileBottomNav 
            onCartClick={() => setCurrentPage('cart')}
            onDealsClick={() => setCurrentPage('deals')}
            onProfileClick={() => setCurrentPage('profile')}
            onRewardsClick={() => setCurrentPage('rewards')}
            onReviewsClick={() => setCurrentPage('reviews')}
            onVideosClick={() => setCurrentPage('videos')}
            cartItemCount={getTotalCartItems()}
            currentPage="profile"
          />
        </div>
      </AuthProvider>
    );
  }

  if (currentPage === 'rewards') {
    return (
      <AuthProvider>
        <div className="min-h-screen pb-20 lg:pb-0">
          <RewardsPage 
            onBack={() => setCurrentPage('home')} 
            onProfileClick={() => setCurrentPage('profile')}
            onAddToCart={(selectedItem) => {
              // Add free reward item to cart with €0,-
              const cartItem: CartItem = {
                productId: Date.now(), // Unique ID
                productName: selectedItem,
                productImage: 'https://images.unsplash.com/photo-1574706226623-e5cc0da928c6?w=400',
                size: 'Standaard',
                quantity: 1,
                basePrice: 0,
                removedIngredients: [],
                addedIngredients: [],
                upsellItems: [],
                totalPrice: 0
              };
              addToCart(cartItem);
              // Stay on rewards page - no navigation
            }}
          />
          <MobileBottomNav 
            onCartClick={() => setCurrentPage('cart')}
            onDealsClick={() => setCurrentPage('deals')}
            onProfileClick={() => setCurrentPage('profile')}
            onRewardsClick={() => setCurrentPage('rewards')}
            onReviewsClick={() => setCurrentPage('reviews')}
            onVideosClick={() => setCurrentPage('videos')}
            cartItemCount={getTotalCartItems()}
            currentPage="rewards"
          />
        </div>
      </AuthProvider>
    );
  }

  if (currentPage === 'reviews') {
    return (
      <AuthProvider>
        <div className="min-h-screen pb-20 lg:pb-0">
          <ReviewsPage onBack={() => setCurrentPage('home')} />
          <MobileBottomNav 
            onCartClick={() => setCurrentPage('cart')}
            onDealsClick={() => setCurrentPage('deals')}
            onProfileClick={() => setCurrentPage('profile')}
            onRewardsClick={() => setCurrentPage('rewards')}
            onReviewsClick={() => setCurrentPage('reviews')}
            onVideosClick={() => setCurrentPage('videos')}
            cartItemCount={getTotalCartItems()}
            currentPage="reviews"
          />
        </div>
      </AuthProvider>
    );
  }

  if (currentPage === 'videos') {
    return (
      <AuthProvider>
        <VideosPage 
          onBack={() => setCurrentPage('home')}
          onProductClick={() => navigateToPage('product')}
        />
      </AuthProvider>
    );
  }

  return (
    <AuthProvider>
      <div className="min-h-screen pb-20 lg:pb-0">
        <TopHeader 
          onLogoClick={() => setCurrentPage('home')}
          onCartClick={() => setCurrentPage('cart')}
          onProfileClick={() => setCurrentPage('profile')}
          cartItemCount={getTotalCartItems()}
        />
        <CategoryNav onCategoryClick={() => setCurrentPage('shop')} />
        <main>
          <HeroWithOrder onPostcodeChange={handlePostcodeChange} />
          <DealsShowcase />
        </main>
        <SimpleFooter />
        <MobileBottomNav 
          onCartClick={() => setCurrentPage('cart')}
          onDealsClick={() => setCurrentPage('deals')}
          onProfileClick={() => setCurrentPage('profile')}
          onRewardsClick={() => setCurrentPage('rewards')}
          onReviewsClick={() => setCurrentPage('reviews')}
          onVideosClick={() => setCurrentPage('videos')}
          cartItemCount={getTotalCartItems()}
        />
      </div>
    </AuthProvider>
  );
}
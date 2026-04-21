import { Home, Star, ShoppingCart, Tag, User } from 'lucide-react';

interface MobileBottomNavProps {
  onCartClick?: () => void;
  onDealsClick?: () => void;
  onProfileClick?: () => void;
  onRewardsClick?: () => void;
  onReviewsClick?: () => void;
  onVideosClick?: () => void;
  cartItemCount?: number;
  currentPage?: string;
}

export function MobileBottomNav({ onCartClick, onDealsClick, onProfileClick, onRewardsClick, onReviewsClick, onVideosClick, cartItemCount = 0, currentPage = 'home' }: MobileBottomNavProps) {
  console.log('MobileBottomNav render - cartItemCount:', cartItemCount);
  
  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-black border-t border-gray-800 z-50 pb-safe">
      <div className="grid grid-cols-5 items-end px-1 py-2.5 relative">
        {/* Video's */}
        <button 
          onClick={onVideosClick}
          className={`flex flex-col items-center gap-1.5 text-white hover:text-yellow-400 transition-colors ${currentPage === 'videos' ? 'text-yellow-400' : ''}`}
        >
          <span className="text-2xl">🎥</span>
          <span className="text-[11px] leading-tight text-center">Video's</span>
        </button>

        {/* Reviews */}
        <button 
          onClick={onReviewsClick}
          className={`flex flex-col items-center gap-1.5 text-white hover:text-yellow-400 transition-colors ${currentPage === 'reviews' ? 'text-yellow-400' : ''}`}
        >
          <span className="text-2xl">⭐</span>
          <span className="text-[11px] leading-tight text-center">Reviews</span>
        </button>

        {/* Winkelmand - Center elevated button */}
        <button 
          onClick={onCartClick}
          className="flex flex-col items-center justify-end -mt-7 relative"
        >
          <div className="bg-yellow-400 rounded-full p-4 shadow-lg hover:bg-yellow-500 transition-colors relative">
            <span className="text-2xl">🛒</span>
            {cartItemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full min-w-[24px] h-6 flex items-center justify-center px-2 border-2 border-white shadow-lg">
                {cartItemCount}
              </span>
            )}
          </div>
          <span className="text-[11px] text-white mt-2 leading-tight">Winkelmand</span>
        </button>

        {/* Acties */}
        <button 
          onClick={onDealsClick}
          className={`flex flex-col items-center gap-1.5 text-white hover:text-yellow-400 transition-colors ${currentPage === 'deals' ? 'text-yellow-400' : ''}`}
        >
          <span className="text-2xl">🏷️</span>
          <span className="text-[11px] leading-tight text-center">Acties</span>
        </button>

        {/* Cadeau's - Now correctly goes to rewards */}
        <button 
          onClick={onRewardsClick || onProfileClick}
          className={`flex flex-col items-center gap-1.5 text-white hover:text-yellow-400 transition-colors ${currentPage === 'rewards' ? 'text-yellow-400' : ''}`}
        >
          <span className="text-2xl">🎁</span>
          <span className="text-[11px] leading-tight text-center">Cadeau's</span>
        </button>
      </div>
    </nav>
  );
}
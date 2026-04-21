import { useState, useRef, useEffect } from 'react';
import { ArrowLeft, ShoppingCart, Heart, MessageCircle, Share2, Volume2, VolumeX } from 'lucide-react';
import logoImage from 'figma:asset/af9d1b2a6f274048f76b27e5704781b877492462.png';

interface Video {
  id: number;
  thumbnailUrl: string;
  title: string;
  description: string;
  likes: number;
  comments: number;
  shares: number;
  hasProduct?: boolean;
  productName?: string;
  productPrice?: number;
  productImage?: string;
}

const mockVideos: Video[] = [
  {
    id: 1,
    thumbnailUrl: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&h=1200&fit=crop',
    title: 'Pasta Carbonara Masterclass',
    description: 'Leer hoe je de perfecte Carbonara maakt! 🍝 Romige saus met crispy bacon en verse parmezaan. #pasta #carbonara #cooking',
    likes: 1243,
    comments: 89,
    shares: 45,
    hasProduct: true,
    productName: 'Pasta Carbonara',
    productPrice: 12.95,
    productImage: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400'
  },
  {
    id: 2,
    thumbnailUrl: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800&h=1200&fit=crop',
    title: 'Behind the Scenes',
    description: 'Een kijkje in onze keuken! Zie hoe we elke dag verse pasta maken 👨‍🍳 #behindthescenes #restaurant #fresh',
    likes: 892,
    comments: 56,
    shares: 23
  },
  {
    id: 3,
    thumbnailUrl: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800&h=1200&fit=crop',
    title: 'Pasta Pesto Special',
    description: 'Onze signature Pesto met verse basilicum uit eigen tuin! 🌿 Bestel nu met korting! #pesto #pasta #fresh',
    likes: 1567,
    comments: 124,
    shares: 78,
    hasProduct: true,
    productName: 'Pasta Pesto',
    productPrice: 11.95,
    productImage: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400'
  },
  {
    id: 4,
    thumbnailUrl: 'https://images.unsplash.com/photo-1598866594230-a7c12756260f?w=800&h=1200&fit=crop',
    title: 'Customer Favorites',
    description: 'Dit zijn jullie top 3 favorieten van deze maand! ❤️ Welke is jouw favoriet? #customersfavorite #topgerechten',
    likes: 2341,
    comments: 234,
    shares: 156
  },
  {
    id: 5,
    thumbnailUrl: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&h=1200&fit=crop',
    title: 'Pasta Arrabiata Fire',
    description: 'Voor de pittige pasta lovers! 🔥 Onze Arrabiata is niet voor watjes! #spicy #arrabiata #pasta',
    likes: 1876,
    comments: 187,
    shares: 93,
    hasProduct: true,
    productName: 'Pasta Arrabiata',
    productPrice: 10.95,
    productImage: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400'
  }
];

interface VideosPageProps {
  onBack: () => void;
  onAddToCart?: (productName: string, price: number, image: string) => void;
  onProductClick?: () => void;
}

export function VideosPage({ onBack, onAddToCart, onProductClick }: VideosPageProps) {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentVideo = mockVideos[currentVideoIndex];

  // Handle swipe gestures
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientY);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientY);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isSwipe = Math.abs(distance) > 50;

    if (isSwipe) {
      if (distance > 0) {
        // Swiped up - next video
        if (currentVideoIndex < mockVideos.length - 1) {
          setCurrentVideoIndex(currentVideoIndex + 1);
        }
      } else {
        // Swiped down - previous video
        if (currentVideoIndex > 0) {
          setCurrentVideoIndex(currentVideoIndex - 1);
        }
      }
    }

    setTouchStart(0);
    setTouchEnd(0);
  };

  // Handle wheel scroll for desktop
  const handleWheel = (e: React.WheelEvent) => {
    if (e.deltaY > 0 && currentVideoIndex < mockVideos.length - 1) {
      setCurrentVideoIndex(currentVideoIndex + 1);
    } else if (e.deltaY < 0 && currentVideoIndex > 0) {
      setCurrentVideoIndex(currentVideoIndex - 1);
    }
  };

  const handleAddToCart = () => {
    if (currentVideo.hasProduct && onProductClick) {
      onProductClick();
    }
  };

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 bg-black z-50 overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onWheel={handleWheel}
    >
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-50 bg-gradient-to-b from-black/60 to-transparent">
        <div className="flex items-center justify-between p-4">
          <button
            onClick={onBack}
            className="bg-black/40 hover:bg-black/60 rounded-full p-2 backdrop-blur-sm transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
          
          <img src={logoImage} alt="Yamie Pastabar" className="h-8" />
          
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="bg-black/40 hover:bg-black/60 rounded-full p-2 backdrop-blur-sm transition-colors"
          >
            {isMuted ? (
              <VolumeX className="w-6 h-6 text-white" />
            ) : (
              <Volume2 className="w-6 h-6 text-white" />
            )}
          </button>
        </div>
      </div>

      {/* Video Container */}
      <div className="relative w-full h-full">
        {/* Video Placeholder (background image) */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${currentVideo.thumbnailUrl})` }}
        >
          {/* Dark overlay for better text readability */}
          <div className="absolute inset-0 bg-black/20"></div>
        </div>

        {/* Content Overlay */}
        <div className="absolute inset-0 flex">
          {/* Left side - Video info */}
          <div className="flex-1 flex items-end p-4 pb-24">
            <div className="text-white max-w-lg">
              <h2 className="text-xl font-bold mb-2">{currentVideo.title}</h2>
              <p className="text-sm mb-4 line-clamp-3">{currentVideo.description}</p>
              
              {/* Add to Cart Button */}
              {currentVideo.hasProduct && (
                <button
                  onClick={handleAddToCart}
                  className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-3 rounded-full transition-colors shadow-lg"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <div className="text-left">
                    <div className="text-sm">{currentVideo.productName}</div>
                    <div className="text-xs">€{currentVideo.productPrice?.toFixed(2)}</div>
                  </div>
                </button>
              )}
            </div>
          </div>

          {/* Right side - Action buttons */}
          <div className="flex flex-col items-center justify-end gap-6 p-4 pb-24">
            <button className="flex flex-col items-center gap-1">
              <div className="bg-black/40 hover:bg-black/60 rounded-full p-3 backdrop-blur-sm transition-colors">
                <Share2 className="w-7 h-7 text-white" />
              </div>
              <span className="text-white text-xs font-semibold">{currentVideo.shares}</span>
            </button>
          </div>
        </div>

        {/* Progress indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1">
          {mockVideos.map((_, index) => (
            <div
              key={index}
              className={`h-1 rounded-full transition-all ${
                index === currentVideoIndex
                  ? 'w-8 bg-yellow-400'
                  : 'w-1 bg-white/40'
              }`}
            />
          ))}
        </div>

        {/* Swipe instruction overlay (shows briefly) */}
        {currentVideoIndex === 0 && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
            <div className="bg-black/70 backdrop-blur-sm rounded-2xl px-6 py-4 text-white animate-pulse">
              <div className="text-4xl mb-2">👆</div>
              <p className="text-sm font-semibold">Swipe omhoog voor meer video's</p>
              <p className="text-xs mt-1 opacity-75">Of scroll met je muis</p>
            </div>
          </div>
        )}

        {/* Navigation hints */}
        {currentVideoIndex < mockVideos.length - 1 && (
          <div className="absolute bottom-24 left-1/2 -translate-x-1/2 pointer-events-none">
            <div className="bg-black/50 backdrop-blur-sm rounded-full p-2 animate-bounce">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>
        )}
        {currentVideoIndex > 0 && (
          <div className="absolute top-24 left-1/2 -translate-x-1/2 pointer-events-none">
            <div className="bg-black/50 backdrop-blur-sm rounded-full p-2 animate-bounce">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
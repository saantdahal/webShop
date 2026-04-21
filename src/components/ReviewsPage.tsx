import { useState } from 'react';
import { ArrowLeft, Star, Video, ThumbsUp, Image as ImageIcon, X, ChevronDown } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import logoImage from 'figma:asset/af9d1b2a6f274048f76b27e5704781b877492462.png';

interface Review {
  id: number;
  userName: string;
  userAvatar: string;
  rating: number;
  date: string;
  text: string;
  images?: string[];
  videoUrl?: string;
  likes: number;
  replies: number;
  dishes?: string[];
}

const mockReviews: Review[] = [
  {
    id: 1,
    userName: 'Sarah van der Berg',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    rating: 5,
    date: '2 dagen geleden',
    text: 'Absoluut de beste pasta die ik ooit heb gegeten! De Alfredo met kip was hemels. Romig, vol smaak en de kip perfect gegrild. Zeker een aanrader! 🍝',
    images: [
      'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&h=400&fit=crop'
    ],
    likes: 24,
    replies: 3,
    dishes: ['Pasta Alfredo met kip', 'Tiramisu']
  },
  {
    id: 2,
    userName: 'Ahmed El Amrani',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    rating: 5,
    date: '5 dagen geleden',
    text: 'Wauw! Snelle levering en de pasta was nog steeds warm. De Carbonara is echt next level. Dikke 5 sterren!',
    videoUrl: 'https://example.com/video.mp4',
    likes: 18,
    replies: 2,
    dishes: ['Pasta Carbonara']
  },
  {
    id: 3,
    userName: 'Lisa Jansen',
    userAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    rating: 4,
    date: '1 week geleden',
    text: 'Heerlijke pasta! De porties zijn ruim en de smaak is geweldig. Enige minpuntje is dat de bezorgtijd wat langer was dan verwacht, maar de kwaliteit maakt veel goed.',
    images: [
      'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=400&h=400&fit=crop'
    ],
    likes: 31,
    replies: 5,
    dishes: ['Pasta Bolognese']
  },
  {
    id: 4,
    userName: 'Kevin de Vries',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    rating: 5,
    date: '1 week geleden',
    text: 'Voor de derde keer besteld en elke keer weer super! Mijn favoriete pasta plek in Amsterdam. De knoflooksaus is een must-try! 👌',
    likes: 15,
    replies: 1,
    dishes: ['Pasta Arrabiata']
  },
  {
    id: 5,
    userName: 'Emma Bakker',
    userAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
    rating: 5,
    date: '2 weken geleden',
    text: 'Beste pasta ooit! Verse ingrediënten, perfecte smaak. Ik ben fan! De presentatie was ook prachtig.',
    images: [
      'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1598866594230-a7c12756260f?w=400&h=400&fit=crop'
    ],
    likes: 42,
    replies: 7,
    dishes: ['Pasta Pesto', 'Bruschetta']
  },
  {
    id: 6,
    userName: 'Mohammed Hassan',
    userAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
    rating: 4,
    date: '2 weken geleden',
    text: 'Lekkere pasta, goede prijs-kwaliteit verhouding. De seafood pasta was top!',
    videoUrl: 'https://example.com/video2.mp4',
    likes: 22,
    replies: 4,
    dishes: ['Pasta Frutti di Mare']
  },
  {
    id: 7,
    userName: 'Sophie Willems',
    userAvatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop',
    rating: 5,
    date: '3 weken geleden',
    text: 'Zo blij dat ik dit gevonden heb! De vegetarische opties zijn fantastisch. Alles smaakt vers en is met liefde gemaakt. 💚',
    images: [
      'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=400&fit=crop'
    ],
    likes: 28,
    replies: 2,
    dishes: ['Pasta Primavera']
  },
  {
    id: 8,
    userName: 'Jeroen Smit',
    userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    rating: 5,
    date: '3 weken geleden',
    text: 'Perfect! Besteld voor een feestje en iedereen was enthousiast. Zeker aan te raden voor groepen.',
    likes: 19,
    replies: 3,
    dishes: ['Pasta Arrabiata', 'Pasta Carbonara', 'Tiramisu']
  }
];

interface ReviewsPageProps {
  onBack: () => void;
}

export function ReviewsPage({ onBack }: ReviewsPageProps) {
  const averageRating = mockReviews.reduce((sum, r) => sum + r.rating, 0) / mockReviews.length;
  const totalReviews = mockReviews.length;

  const getRatingDistribution = () => {
    const distribution = [0, 0, 0, 0, 0];
    mockReviews.forEach(review => {
      distribution[review.rating - 1]++;
    });
    return distribution;
  };

  const ratingDistribution = getRatingDistribution();

  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'highest'>('newest');
  const [mediaFilter, setMediaFilter] = useState<'all' | 'with-images' | 'with-videos'>('all');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [filterDropdownOpen, setFilterDropdownOpen] = useState(false);

  const getFilterLabel = () => {
    if (sortBy === 'newest') return 'Nieuwste';
    if (sortBy === 'oldest') return 'Oudste';
    if (sortBy === 'highest') return 'Hoogste rating';
    return 'Sorteer';
  };

  const getFilteredAndSortedReviews = () => {
    let filtered = [...mockReviews];

    // Apply media filter
    if (mediaFilter === 'with-images') {
      filtered = filtered.filter(r => r.images && r.images.length > 0);
    } else if (mediaFilter === 'with-videos') {
      filtered = filtered.filter(r => r.videoUrl);
    }

    // Apply sorting
    if (sortBy === 'newest') {
      // Already in newest order
    } else if (sortBy === 'oldest') {
      filtered.reverse();
    } else if (sortBy === 'highest') {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    return filtered;
  };

  const filteredReviews = getFilteredAndSortedReviews();

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="bg-black text-white sticky top-0 z-40">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between relative">
          <button
            onClick={onBack}
            className="hover:bg-gray-800 rounded-full p-2 transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <img src={logoImage} alt="Yamie Pastabar" className="h-10 md:h-12" />
          </div>
          
          <div className="w-10"></div>
        </div>
      </header>

      {/* Rating Summary */}
      <div className="bg-gradient-to-br from-yellow-400 to-yellow-500 text-black py-4">
        <div className="container mx-auto px-4">
          <h1 className="text-xl font-bold mb-3 text-center">Klantreviews</h1>
          
          <div className="bg-white/95 backdrop-blur rounded-2xl p-4 max-w-md mx-auto">
            <div className="flex items-center justify-center gap-6 mb-3">
              <div className="text-center">
                <div className="text-4xl font-bold mb-1">{averageRating.toFixed(1)}</div>
                <div className="flex items-center justify-center gap-1 mb-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-4 h-4 ${
                        star <= Math.round(averageRating)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <div className="text-xs text-gray-600">Gebaseerd op {totalReviews} reviews</div>
              </div>
            </div>

            {/* Rating bars */}
            <div className="space-y-1.5">
              {[5, 4, 3, 2, 1].map((rating) => {
                const count = ratingDistribution[rating - 1];
                const percentage = (count / totalReviews) * 100;
                return (
                  <div key={rating} className="flex items-center gap-2">
                    <div className="flex items-center gap-1 w-12">
                      <span className="text-xs font-medium">{rating}</span>
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    </div>
                    <div className="flex-1 bg-gray-200 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="bg-yellow-400 h-full rounded-full transition-all"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-600 w-6 text-right">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-gray-50 py-3">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="relative">
            {/* Dropdown Button */}
            <button
              onClick={() => setFilterDropdownOpen(!filterDropdownOpen)}
              className="flex items-center justify-between gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-white text-black border border-gray-300 hover:border-yellow-400 transition-colors w-full max-w-xs"
            >
              <span>{getFilterLabel()}</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${filterDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown Menu */}
            {filterDropdownOpen && (
              <div className="absolute top-full left-0 mt-2 w-full max-w-xs bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden z-10">
                <div className="p-3 space-y-2">
                  <button
                    onClick={() => {
                      setSortBy('newest');
                      setFilterDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      sortBy === 'newest' ? 'bg-yellow-400 text-black' : 'hover:bg-gray-100'
                    }`}
                  >
                    Nieuwste
                  </button>

                  <button
                    onClick={() => {
                      setSortBy('oldest');
                      setFilterDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      sortBy === 'oldest' ? 'bg-yellow-400 text-black' : 'hover:bg-gray-100'
                    }`}
                  >
                    Oudste
                  </button>

                  <button
                    onClick={() => {
                      setSortBy('highest');
                      setFilterDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      sortBy === 'highest' ? 'bg-yellow-400 text-black' : 'hover:bg-gray-100'
                    }`}
                  >
                    Hoogste rating
                  </button>

                  <div className="border-t border-gray-200 my-2"></div>

                  <button
                    onClick={() => {
                      setMediaFilter(mediaFilter === 'with-images' ? 'all' : 'with-images');
                      setFilterDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                      mediaFilter === 'with-images' ? 'bg-yellow-400 text-black' : 'hover:bg-gray-100'
                    }`}
                  >
                    <ImageIcon className="w-4 h-4" />
                    Met foto's
                  </button>

                  <button
                    onClick={() => {
                      setMediaFilter(mediaFilter === 'with-videos' ? 'all' : 'with-videos');
                      setFilterDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                      mediaFilter === 'with-videos' ? 'bg-yellow-400 text-black' : 'hover:bg-gray-100'
                    }`}
                  >
                    <Video className="w-4 h-4" />
                    Met video's
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Reviews List */}
      <div className="container mx-auto px-4 py-6">
        <div className="max-w-3xl mx-auto space-y-4">
          {filteredReviews.map((review) => (
            <div key={review.id} className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              {/* User info */}
              <div className="p-4 flex items-start gap-3">
                <img
                  src={review.userAvatar}
                  alt={review.userName}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-gray-900">{review.userName}</h3>
                    <span className="text-sm text-gray-500">{review.date}</span>
                  </div>
                  <div className="flex items-center gap-1 mb-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-4 h-4 ${
                          star <= review.rating
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>

                  {/* Dishes */}
                  {review.dishes && review.dishes.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-3">
                      {review.dishes.map((dish, index) => (
                        <span
                          key={index}
                          className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full"
                        >
                          {dish}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Review text */}
                  <p className="text-gray-700 leading-relaxed mb-3">{review.text}</p>

                  {/* Images */}
                  {review.images && review.images.length > 0 && (
                    <div className={`grid gap-2 mb-3 ${
                      review.images.length === 1 ? 'grid-cols-1' :
                      review.images.length === 2 ? 'grid-cols-2' :
                      'grid-cols-3'
                    }`}>
                      {review.images.map((image, index) => (
                        <ImageWithFallback
                          key={index}
                          src={image}
                          alt={`Review foto ${index + 1}`}
                          className="w-full h-40 object-cover rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
                          onClick={() => setSelectedImage(image)}
                        />
                      ))}
                    </div>
                  )}

                  {/* Video placeholder */}
                  {review.videoUrl && (
                    <div className="relative mb-3 bg-gray-900 rounded-lg overflow-hidden aspect-video">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-yellow-400 rounded-full p-4 shadow-lg">
                          <Video className="w-8 h-8 text-black" />
                        </div>
                      </div>
                      <div className="absolute bottom-3 left-3 bg-black/70 text-white text-sm px-2 py-1 rounded flex items-center gap-1">
                        <Video className="w-3 h-3" />
                        Video review
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Image Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 rounded-full p-2 transition-colors"
          >
            <X className="w-6 h-6 text-white" />
          </button>
          <img
            src={selectedImage}
            alt="Vergrote review foto"
            className="max-w-full max-h-full object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
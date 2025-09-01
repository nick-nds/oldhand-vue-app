// Mock data that matches Laravel controllers exactly

// Featured Collections for Home (from HomeController)
export const mockFeaturedCollections = [
  {
    id: 1,
    name: 'Botanical Dreams',
    slug: 'botanical-paradise',
    description: 'Nature-inspired designs for serene spaces',
    image: 'https://images.unsplash.com/photo-1509664158680-07c5032b51e5?ixlib=rb-4.0.3&w=600'
  },
  {
    id: 2,
    name: 'Art Deco Revival',
    slug: 'serenity-series',
    description: 'Glamorous patterns from the golden age',
    image: 'https://images.unsplash.com/photo-1556912173-46c336c7fd55?ixlib=rb-4.0.3&w=600'
  },
  {
    id: 3,
    name: 'Modern Minimalist',
    slug: 'modern-minimalist',
    description: 'Clean lines and subtle textures',
    image: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?ixlib=rb-4.0.3&w=600'
  }
]

// New Arrivals for Home (from HomeController)
export const mockNewArrivals = [
  {
    id: 1,
    name: 'Golden Ferns',
    designer: 'Sarah Chen',
    price: 189,
    originalPrice: 220,
    image: 'https://images.unsplash.com/photo-1509664158680-07c5032b51e5?ixlib=rb-4.0.3&w=400',
    category: 'Botanical',
    slug: 'golden-ferns',
    isNew: true,
    isBestseller: false,
    dimensions: '52cm × 10m',
    coverage: '5.2 m²',
    colors: ['#8B7355', '#D4B5A0', '#F5F5DC', '#A0B084'],
    features: {
      washable: true,
      removable: true,
      premium: true
    }
  },
  {
    id: 2,
    name: 'Marble Dreams',
    designer: 'Lorenzo Milano',
    price: 225,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?ixlib=rb-4.0.3&w=400',
    category: 'Luxury',
    slug: 'marble-dreams',
    isNew: false,
    isBestseller: true,
    dimensions: '70cm × 10m',
    coverage: '7.0 m²',
    colors: ['#E8E2D5', '#D4CFC4', '#A69B8C', '#8B8680'],
    features: {
      washable: true,
      removable: false,
      premium: true
    }
  },
  {
    id: 3,
    name: 'Ocean Waves',
    designer: 'Emma Wilson',
    price: 195,
    originalPrice: 240,
    image: 'https://images.unsplash.com/photo-1533044309907-0fa3413da946?ixlib=rb-4.0.3&w=400',
    category: 'Abstract',
    slug: 'ocean-waves',
    isNew: true,
    isBestseller: true,
    dimensions: '53cm × 10m',
    coverage: '5.3 m²',
    colors: ['#4A90A4', '#7FB3D3', '#B8D4E3', '#E0F2F1'],
    features: {
      washable: true,
      removable: true,
      premium: false
    }
  },
  {
    id: 4,
    name: 'Desert Rose',
    designer: 'Maria Santos',
    price: 210,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1615880484746-a134be9a6ecf?ixlib=rb-4.0.3&w=400',
    category: 'Floral',
    slug: 'desert-rose',
    isNew: false,
    isBestseller: false,
    dimensions: '52cm × 10m',
    coverage: '5.2 m²',
    colors: ['#E6B8A2', '#D4A574', '#C9956B', '#B8886B'],
    features: {
      washable: false,
      removable: true,
      premium: true
    }
  }
]

// All Products Data (from ProductController)
export const mockProducts = [
  {
    id: 1,
    slug: 'tropical-paradise',
    name: 'Tropical Paradise',
    designer: 'Sarah Chen',
    price: 89,
    rating: 4.8,
    reviews: 124,
    category: 'Botanical',
    dimensions: '24" x 36"',
    material: 'Premium Vinyl',
    finish: 'Matte',
    installation: 'Peel & Stick',
    image: 'https://images.unsplash.com/photo-1533044309907-0fa3413da946?ixlib=rb-4.0.3&w=600',
    gallery: [
      'https://images.unsplash.com/photo-1533044309907-0fa3413da946?ixlib=rb-4.0.3&w=600',
      'https://images.unsplash.com/photo-1509664158680-07c5032b51e5?ixlib=rb-4.0.3&w=600',
      'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?ixlib=rb-4.0.3&w=600',
      'https://images.unsplash.com/photo-1604076913837-52ab5629fba9?ixlib=rb-4.0.3&w=600',
    ],
    description: 'Transform your space with this stunning tropical wallpaper featuring vibrant palm leaves and exotic florals. Perfect for creating a serene, nature-inspired atmosphere in any room. This premium quality wallpaper combines artistic beauty with practical durability.',
    colors: ['#2D5016', '#7CB342', '#4CAF50', '#81C784', '#C8E6C9'],
    features: [
      'Eco-friendly materials',
      'Water-resistant coating',
      'Easy to clean',
      'Fade-resistant colors',
      'Professional installation available'
    ]
  },
  {
    id: 2,
    slug: 'urban-geometric-lines',
    name: 'Urban Geometric Lines',
    designer: 'Mike Johnson',
    price: 75,
    rating: 4.6,
    reviews: 89,
    category: 'Geometric',
    dimensions: '20" x 30"',
    material: 'Textured Paper',
    finish: 'Semi-Gloss',
    installation: 'Traditional Paste',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&w=600',
    gallery: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&w=600',
      'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?ixlib=rb-4.0.3&w=600',
      'https://images.unsplash.com/photo-1604076913837-52ab5629fba9?ixlib=rb-4.0.3&w=600',
    ],
    description: 'Modern geometric pattern with clean lines and urban aesthetics. Ideal for contemporary spaces and minimalist interiors. This design brings structure and sophistication to any room.',
    colors: ['#212121', '#424242', '#757575', '#BDBDBD', '#E0E0E0'],
    features: [
      'Modern design',
      'Scratch resistant',
      'Sound dampening',
      'Easy alignment',
      'Commercial grade'
    ]
  },
  {
    id: 3,
    slug: 'botanical-dreams',
    name: 'Botanical Dreams',
    designer: 'Emma Wilson',
    price: 95,
    rating: 4.9,
    reviews: 156,
    category: 'Botanical',
    dimensions: '26" x 40"',
    material: 'Luxury Fabric',
    finish: 'Textured',
    installation: 'Professional Required',
    image: 'https://images.unsplash.com/photo-1509664158680-07c5032b51e5?ixlib=rb-4.0.3&w=600',
    gallery: [
      'https://images.unsplash.com/photo-1509664158680-07c5032b51e5?ixlib=rb-4.0.3&w=600',
      'https://images.unsplash.com/photo-1533044309907-0fa3413da946?ixlib=rb-4.0.3&w=600',
      'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?ixlib=rb-4.0.3&w=600',
    ],
    description: 'Delicate botanical illustration featuring hand-drawn florals and leaves. Brings natural elegance to any room.',
    colors: ['#1B5E20', '#388E3C', '#66BB6A', '#A5D6A7', '#F1F8E9'],
    features: [
      'Hand-drawn artwork',
      'Luxury fabric base',
      'Fire resistant',
      'Moisture resistant',
      'Lifetime warranty'
    ]
  },
  {
    id: 4,
    slug: 'modern-minimal',
    name: 'Modern Minimal',
    designer: 'Alex Rivera',
    price: 70,
    rating: 4.5,
    reviews: 67,
    category: 'Minimalist',
    dimensions: '22" x 32"',
    material: 'Non-woven',
    finish: 'Matte',
    installation: 'Peel & Stick',
    image: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?ixlib=rb-4.0.3&w=600',
    gallery: [
      'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?ixlib=rb-4.0.3&w=600',
      'https://images.unsplash.com/photo-1604076913837-52ab5629fba9?ixlib=rb-4.0.3&w=600',
    ],
    description: 'Clean, minimalist design perfect for modern homes. Subtle patterns that complement rather than overwhelm.',
    colors: ['#F5F5F5', '#EEEEEE', '#E0E0E0', '#BDBDBD', '#9E9E9E'],
    features: [
      'Minimalist design',
      'Easy installation',
      'Removable',
      'No residue removal',
      'Renter friendly'
    ]
  },
  {
    id: 5,
    slug: 'abstract-waves',
    name: 'Abstract Waves',
    designer: 'Sofia Martinez',
    price: 110,
    rating: 4.7,
    reviews: 98,
    category: 'Abstract',
    dimensions: '30" x 45"',
    material: 'Canvas Textile',
    finish: 'Satin',
    installation: 'Traditional Paste',
    image: 'https://images.unsplash.com/photo-1604076913837-52ab5629fba9?ixlib=rb-4.0.3&w=600',
    gallery: [
      'https://images.unsplash.com/photo-1604076913837-52ab5629fba9?ixlib=rb-4.0.3&w=600',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&w=600',
      'https://images.unsplash.com/photo-1533044309907-0fa3413da946?ixlib=rb-4.0.3&w=600',
    ],
    description: 'Flowing abstract waves in earthy tones. Creates a sense of movement and energy in your space.',
    colors: ['#3E2723', '#5D4037', '#8D6E63', '#BCAAA4', '#D7CCC8'],
    features: [
      'Artist collaboration',
      'Canvas texture',
      'Premium quality',
      'Color-fast guarantee',
      'Museum grade'
    ]
  },
  {
    id: 6,
    slug: 'luxury-gold-damask',
    name: 'Luxury Gold Damask',
    designer: 'James Thompson',
    price: 150,
    rating: 4.9,
    reviews: 203,
    category: 'Luxury',
    dimensions: '25" x 38"',
    material: 'Silk Blend',
    finish: 'Metallic',
    installation: 'Professional Required',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&w=600',
    gallery: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&w=600',
      'https://images.unsplash.com/photo-1604076913837-52ab5629fba9?ixlib=rb-4.0.3&w=600',
    ],
    description: 'Opulent damask pattern with gold metallic accents. Perfect for creating a luxurious, sophisticated atmosphere.',
    colors: ['#B8860B', '#DAA520', '#FFD700', '#F0E68C', '#FFFACD'],
    features: [
      'Real gold accents',
      'Silk blend material',
      'Handcrafted pattern',
      'Luxury collection',
      'Certified authentic'
    ]
  },
  {
    id: 7,
    slug: 'nordic-forest',
    name: 'Nordic Forest',
    designer: 'Astrid Hansen',
    price: 85,
    rating: 4.6,
    reviews: 134,
    category: 'Botanical',
    dimensions: '24" x 36"',
    material: 'Eco Paper',
    finish: 'Natural',
    installation: 'Peel & Stick',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&w=600',
    gallery: [
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&w=600',
      'https://images.unsplash.com/photo-1533044309907-0fa3413da946?ixlib=rb-4.0.3&w=600',
    ],
    description: 'Serene Nordic forest scene with pine trees and natural textures. Brings the calm of nature indoors.',
    colors: ['#0D4F3C', '#2E7D32', '#388E3C', '#689F38', '#8BC34A'],
    features: [
      '100% recyclable',
      'Natural textures',
      'Scandinavian design',
      'Child safe materials',
      'VOC-free'
    ]
  },
  {
    id: 8,
    slug: 'art-deco-elegance',
    name: 'Art Deco Elegance',
    designer: 'Victoria Sterling',
    price: 120,
    rating: 4.8,
    reviews: 87,
    category: 'Luxury',
    dimensions: '28" x 42"',
    material: 'Metallic Vinyl',
    finish: 'High Gloss',
    installation: 'Traditional Paste',
    image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&w=600',
    gallery: [
      'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&w=600',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&w=600',
    ],
    description: 'Classic Art Deco patterns with metallic finish. Adds glamour and sophistication to any interior.',
    colors: ['#1A1A1A', '#333333', '#666666', '#999999', '#CCCCCC'],
    features: [
      'Art Deco inspired',
      'Metallic finish',
      'High-end materials',
      'Statement piece',
      'Designer collection'
    ]
  },
  {
    id: 9,
    slug: 'zen-garden',
    name: 'Zen Garden',
    designer: 'Kenji Nakamura',
    price: 78,
    rating: 4.7,
    reviews: 112,
    category: 'Minimalist',
    dimensions: '20" x 30"',
    material: 'Bamboo Fiber',
    finish: 'Natural',
    installation: 'Peel & Stick',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&w=600',
    gallery: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&w=600',
      'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?ixlib=rb-4.0.3&w=600',
    ],
    description: 'Peaceful zen garden design with subtle stone and water elements. Creates a meditative atmosphere.',
    colors: ['#F5F5DC', '#DEB887', '#D2B48C', '#BC9A6A', '#8B7355'],
    features: [
      'Bamboo fiber base',
      'Zen aesthetics',
      'Calming design',
      'Natural materials',
      'Meditation spaces'
    ]
  },
  {
    id: 10,
    slug: 'vibrant-geometrics',
    name: 'Vibrant Geometrics',
    designer: 'Carlos Rivera',
    price: 92,
    rating: 4.4,
    reviews: 76,
    category: 'Geometric',
    dimensions: '24" x 36"',
    material: 'Digital Print',
    finish: 'Semi-Matte',
    installation: 'Peel & Stick',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&w=600',
    gallery: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&w=600',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&w=600',
    ],
    description: 'Bold geometric patterns in vibrant colors. Perfect for accent walls and creative spaces.',
    colors: ['#FF6B35', '#F7931E', '#FFD23F', '#06FFA5', '#4ECDC4'],
    features: [
      'Vibrant colors',
      'Digital printing',
      'Fade resistant',
      'Creative spaces',
      'Easy repositioning'
    ]
  },
  {
    id: 11,
    slug: 'marble-elegance',
    name: 'Marble Elegance',
    designer: 'Isabella Romano',
    price: 135,
    rating: 4.9,
    reviews: 145,
    category: 'Luxury',
    dimensions: '26" x 40"',
    material: 'Vinyl Premium',
    finish: 'Textured',
    installation: 'Professional Required',
    image: 'https://images.unsplash.com/photo-1615484477778-ca3b77940c25?ixlib=rb-4.0.3&w=600',
    gallery: [
      'https://images.unsplash.com/photo-1615484477778-ca3b77940c25?ixlib=rb-4.0.3&w=600',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&w=600',
    ],
    description: 'Luxurious marble pattern with realistic texture and veining. Brings elegance and sophistication.',
    colors: ['#FFFFFF', '#F8F8F8', '#E8E8E8', '#D0D0D0', '#A8A8A8'],
    features: [
      'Realistic texture',
      'Marble pattern',
      'Premium materials',
      'Luxury finish',
      'High-end design'
    ]
  },
  {
    id: 12,
    slug: 'wildflower-meadow',
    name: 'Wildflower Meadow',
    designer: 'Luna Bloom',
    price: 88,
    rating: 4.6,
    reviews: 93,
    category: 'Botanical',
    dimensions: '22" x 34"',
    material: 'Organic Cotton',
    finish: 'Matte',
    installation: 'Traditional Paste',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&w=600',
    gallery: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&w=600',
      'https://images.unsplash.com/photo-1509664158680-07c5032b51e5?ixlib=rb-4.0.3&w=600',
    ],
    description: 'Delicate wildflower meadow with soft pastels and natural beauty. Perfect for bedrooms and peaceful spaces.',
    colors: ['#E8F5E8', '#C8E6C9', '#A5D6A7', '#81C784', '#66BB6A'],
    features: [
      'Organic materials',
      'Soft pastels',
      'Wildflower theme',
      'Peaceful design',
      'Bedroom friendly'
    ]
  }
]

// Collections Data (from CollectionController)
export const mockCollections = {
  'serenity-series': {
    id: 1,
    name: 'The Serenity Series',
    slug: 'serenity-series',
    description: 'Find your calm with nature-inspired patterns that bring the tranquility of the outdoors into your personal sanctuary.',
    image: 'https://images.unsplash.com/photo-1615874959474-d609969a20ed?ixlib=rb-4.0.3',
    products_count: 24,
    created_by: 'Alexandra Chen',
    created_date: '2024-01-15',
    featured: true
  },
  'modern-minimalist': {
    id: 2,
    name: 'Modern Minimalist',
    slug: 'modern-minimalist',
    description: 'Clean lines and subtle textures that embrace the beauty of simplicity. Perfect for contemporary spaces that value understated elegance.',
    image: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?ixlib=rb-4.0.3',
    products_count: 12,
    created_by: 'Alexandra Chen',
    created_date: '2024-02-01',
    featured: false
  },
  'botanical-paradise': {
    id: 3,
    name: 'Botanical Paradise',
    slug: 'botanical-paradise',
    description: 'Lush florals and botanical prints that bring the garden indoors. Each design captures the organic beauty of nature in stunning detail.',
    image: 'https://images.unsplash.com/photo-1509664158680-07c5032b51e5?ixlib=rb-4.0.3',
    products_count: 18,
    created_by: 'Alexandra Chen',
    created_date: '2024-01-20',
    featured: false
  },
  'architects-pick': {
    id: 4,
    name: 'The Transformation Collection',
    slug: 'architects-pick',
    description: 'These are the wallpapers I recommend most to my clients. Each one has proven its ability to completely transform a space while maintaining timeless appeal.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3',
    products_count: 16,
    created_by: 'Alexandra Chen',
    created_date: '2024-01-10',
    featured: true
  }
}

// Collection Products (from CollectionController)
export const mockCollectionProducts = [
  {
    id: 1,
    name: 'Tranquil Waters',
    slug: 'tranquil-waters',
    price: 129,
    original_price: 159,
    designer: 'Sarah Mitchell',
    image: 'https://images.unsplash.com/photo-1533044309907-0fa3413da946?ixlib=rb-4.0.3&w=600',
    rating: 4.8,
    reviews: 24,
    dimensions: ['24" x 36"', '36" x 48"', '48" x 72"'],
    material: 'Premium Vinyl',
    in_stock: true,
    sale: true
  },
  {
    id: 2,
    name: 'Forest Whispers',
    slug: 'forest-whispers',
    price: 95,
    original_price: null,
    designer: 'Emma Rodriguez',
    image: 'https://images.unsplash.com/photo-1509664158680-07c5032b51e5?ixlib=rb-4.0.3&w=600',
    rating: 4.9,
    reviews: 18,
    dimensions: ['24" x 36"', '36" x 48"'],
    material: 'Eco-Friendly Paper',
    in_stock: true,
    sale: false
  },
  {
    id: 3,
    name: 'Geometric Dreams',
    slug: 'geometric-dreams',
    price: 110,
    original_price: null,
    designer: 'Alex Chen',
    image: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?ixlib=rb-4.0.3&w=600',
    rating: 4.7,
    reviews: 31,
    dimensions: ['24" x 36"', '36" x 48"', '48" x 72"'],
    material: 'Textured Vinyl',
    in_stock: true,
    sale: false
  },
  {
    id: 4,
    name: 'Urban Elegance',
    slug: 'urban-elegance',
    price: 85,
    original_price: 105,
    designer: 'Michael Foster',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&w=600',
    rating: 4.6,
    reviews: 12,
    dimensions: ['24" x 36"', '48" x 72"'],
    material: 'Premium Paper',
    in_stock: false,
    sale: true
  },
  {
    id: 5,
    name: 'Coastal Breeze',
    slug: 'coastal-breeze',
    price: 115,
    original_price: null,
    designer: 'Luna Martinez',
    image: 'https://images.unsplash.com/photo-1604076913837-52ab5629fba9?ixlib=rb-4.0.3&w=600',
    rating: 4.9,
    reviews: 27,
    dimensions: ['24" x 36"', '36" x 48"', '48" x 72"'],
    material: 'Washable Vinyl',
    in_stock: true,
    sale: false
  },
  {
    id: 6,
    name: 'Vintage Romance',
    slug: 'vintage-romance',
    price: 98,
    original_price: 120,
    designer: 'Isabella Thompson',
    image: 'https://images.unsplash.com/photo-1615874959474-d609969a20ed?ixlib=rb-4.0.3&w=600',
    rating: 4.8,
    reviews: 19,
    dimensions: ['24" x 36"', '36" x 48"'],
    material: 'Textured Paper',
    in_stock: true,
    sale: true
  }
]

// Style Guides (from HomeController)
export const mockStyleGuides = [
  {
    id: 1,
    category: 'Living Room',
    title: 'Creating a Statement Wall',
    description: 'Transform your living space with bold patterns that capture attention and spark conversation.',
    image: 'https://images.unsplash.com/photo-1615873968403-89e068629265?ixlib=rb-4.0.3&w=400'
  },
  {
    id: 2,
    category: 'Bedroom',
    title: 'Serene Sanctuary',
    description: 'Discover calming patterns and soft textures that promote rest and relaxation.',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&w=400'
  },
  {
    id: 3,
    category: 'Dining Room',
    title: 'Elegant Entertaining',
    description: 'Set the perfect backdrop for memorable dinners with sophisticated wallpaper designs.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&w=400'
  }
]

// Mock User Data
export const mockUser = {
  id: 1,
  name: 'Demo User',
  email: 'demo@wallpaperstore.com',
  avatar: 'https://ui-avatars.com/api/?name=Demo+User',
  isAuthenticated: false
}

// Helper functions to simulate API calls
export const getFeaturedCategories = (limit = 3) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockFeaturedCollections.slice(0, limit))
    }, 100)
  })
}

export const getFeaturedProducts = (limit = 4) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockNewArrivals.slice(0, limit))
    }, 100)
  })
}

export const getAllProducts = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockProducts)
    }, 150)
  })
}

export const getProductById = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const product = mockProducts.find(p => p.id === parseInt(id))
      if (product) {
        resolve(product)
      } else {
        reject(new Error('Product not found'))
      }
    }, 100)
  })
}

export const getProductBySlug = (slug) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const product = mockProducts.find(p => p.slug === slug)
      if (product) {
        resolve(product)
      } else {
        reject(new Error('Product not found'))
      }
    }, 100)
  })
}

export const getRelatedProducts = (productId, limit = 4) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const currentProduct = mockProducts.find(p => p.id === parseInt(productId))
      if (currentProduct) {
        const related = mockProducts
          .filter(p => p.category === currentProduct.category && p.id !== parseInt(productId))
          .slice(0, limit)
        resolve(related)
      } else {
        resolve([])
      }
    }, 100)
  })
}

export const getCollectionBySlug = (slug) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const collection = mockCollections[slug]
      if (collection) {
        resolve({
          collection,
          products: mockCollectionProducts
        })
      } else {
        reject(new Error('Collection not found'))
      }
    }, 100)
  })
}

// Mock authentication functions
export const loginUser = (email, password) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      mockUser.isAuthenticated = true
      resolve(mockUser)
    }, 500)
  })
}

export const logoutUser = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      mockUser.isAuthenticated = false
      resolve()
    }, 200)
  })
}

export const registerUser = (userData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newUser = {
        ...mockUser,
        ...userData,
        isAuthenticated: true
      }
      resolve(newUser)
    }, 500)
  })
}

export const getStyleGuides = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockStyleGuides)
    }, 100)
  })
}
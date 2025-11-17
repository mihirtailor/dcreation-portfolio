import express from 'express';

const router = express.Router();

// Gallery data using local images
const galleryData = [
  {
    id: 1,
    title: 'Modern Business Cards',
    category: 'Business Cards',
    description: 'Clean and professional business card designs with modern typography and branding.',
    image: 'assets/images/gallery/business-card-1.jpg',
    thumbnail: 'assets/images/gallery/thumbs/business-card-1-thumb.jpg',
  },
  {
    id: 2,
    title: 'Restaurant Menu Design',
    category: 'Menus',
    description: 'Elegant restaurant menu with appetizing food photography and clear layout.',
    image: 'assets/images/gallery/menu-1.jpg',
    thumbnail: 'assets/images/gallery/thumbs/menu-1-thumb.jpg',
  },
  {
    id: 3,
    title: 'Corporate Brochure',
    category: 'Brochures',
    description: 'Professional tri-fold brochure design for corporate presentations and marketing.',
    image: 'assets/images/gallery/brochure-1.jpg',
    thumbnail: 'assets/images/gallery/thumbs/brochure-1-thumb.jpg',
  },
  {
    id: 4,
    title: 'Event Flyer',
    category: 'Flyers',
    description: 'Eye-catching event promotion flyer with vibrant colors and engaging graphics.',
    image: 'assets/images/gallery/flyer-1.jpg',
    thumbnail: 'assets/images/gallery/thumbs/flyer-1-thumb.jpg',
  },
  {
    id: 5,
    title: 'Wedding Invitations',
    category: 'Custom Orders',
    description: 'Elegant wedding invitation suite with custom calligraphy and premium materials.',
    image: 'assets/images/gallery/wedding-invitation.jpg',
    thumbnail: 'assets/images/gallery/thumbs/wedding-invitation-thumb.jpg',
  },
  {
    id: 6,
    title: 'Real Estate Brochure',
    category: 'Brochures',
    description: 'Professional real estate marketing materials with property photography.',
    image: 'assets/images/gallery/real-estate-brochure.jpg',
    thumbnail: 'assets/images/gallery/thumbs/real-estate-brochure-thumb.jpg',
  },
  {
    id: 7,
    title: 'Tech Startup Cards',
    category: 'Business Cards',
    description: 'Modern minimalist business cards for technology companies and startups.',
    image: 'assets/images/gallery/tech-business-card.jpg',
    thumbnail: 'assets/images/gallery/thumbs/tech-business-card-thumb.jpg',
  },
  {
    id: 8,
    title: 'Coffee Shop Menu',
    category: 'Menus',
    description: 'Cozy coffee shop menu design with warm colors and appetizing beverage photos.',
    image: 'assets/images/gallery/coffee-menu.jpg',
    thumbnail: 'assets/images/gallery/thumbs/coffee-menu-thumb.jpg',
  }
];

// GET all gallery items
router.get('/', (req, res) => {
  try {
    const { category } = req.query;

    let filteredGallery = galleryData;

    if (category && category !== 'all') {
      filteredGallery = filteredGallery.filter(item =>
        item.category.toLowerCase() === category.toLowerCase()
      );
    }

    res.json({
      success: true,
      data: filteredGallery,
      total: filteredGallery.length
    });
  } catch (error) {
    console.error('Error fetching gallery:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch gallery items'
    });
  }
});

// GET single gallery item
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const item = galleryData.find(item => item.id === parseInt(id));
    
    if (!item) {
      return res.status(404).json({
        success: false,
        error: 'Gallery item not found'
      });
    }
    
    res.json({
      success: true,
      data: item
    });
  } catch (error) {
    console.error('Error fetching gallery item:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch gallery item'
    });
  }
});

// GET categories
router.get('/meta/categories', (req, res) => {
  try {
    const categories = [...new Set(galleryData.map(item => item.category))];
    
    res.json({
      success: true,
      data: categories
    });
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch categories'
    });
  }
});

export default router;

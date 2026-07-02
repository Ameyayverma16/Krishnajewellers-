import { Product, Category, Testimonial } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'turkish-bracelet',
    name: 'Royal Turkish Gold Bracelet',
    category: 'Turkish Jewellery',
    description: 'Bespoke 22k gold filigree Turkish design bracelet representing ancient Anatolian craftsmanship. A statement piece that bridges heritage and modern luxury.',
    image: '/src/assets/images/turkish_bracelet_1782993024538.jpg',
    weightGrams: 28.5,
    metalType: 'Turkish Gold',
    purity: '22K',
    price: 215000,
    isCustomizable: true
  },
  {
    id: 'italian-rings',
    name: 'Amare Italian Diamond Ring Set',
    category: 'Italian Rings',
    description: 'Precision-crafted in Vicenza, Italy, this multi-band gold ring set sparkles with hand-selected brilliant-cut VVS diamonds set in highly polished 18k gold bands.',
    image: '/src/assets/images/italian_rings_1782993053185.jpg',
    weightGrams: 12.4,
    metalType: 'Italian Gold',
    purity: '18K',
    price: 110000,
    isCustomizable: true
  },
  {
    id: 'bridal-set',
    name: 'Kundan Royal Wedding Choker Set',
    category: 'Bridal Collection',
    description: 'A magnificent heritage masterpiece adorned with premium uncut polki diamonds, hand-woven natural pearls, and royal rubies set in pure 22k gold.',
    image: '/src/assets/images/bridal_necklace_1782993038139.jpg',
    weightGrams: 115.0,
    metalType: 'Gold',
    purity: '22K',
    price: 850000,
    isCustomizable: true
  },
  {
    id: 'gold-chain-classic',
    name: '18k Italian Link Gold Chain',
    category: 'Gold Chains',
    description: 'Expertly engineered light-reflecting hollow link design crafted in Milan. Unbelievably lightweight yet robust for daily premium wear.',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=600',
    weightGrams: 18.2,
    metalType: 'Italian Gold',
    purity: '18K',
    price: 135000,
    isCustomizable: false
  },
  {
    id: 'silver-box-pooja',
    name: 'Nakshi Silver Pooja Box',
    category: 'Silver Boxes',
    description: 'Traditional Punjabi Nakshi floral handcarving on 92.5% pure silver. An auspicious masterpiece for elegant religious ceremonies or corporate gifting.',
    image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&q=80&w=600',
    weightGrams: 150.0,
    metalType: 'Silver',
    purity: '925 Sterling',
    price: 18000,
    isCustomizable: true
  },
  {
    id: 'turkish-pendant',
    name: 'Imperial Turkish Emerald Pendant Set',
    category: 'Pendant Sets',
    description: 'Inspired by Ottoman palaces, this pendant showcases a deep green teardrop Zambian emerald enclosed in gold filigree scrollwork.',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=600',
    weightGrams: 16.5,
    metalType: 'Turkish Gold',
    purity: '22K',
    price: 145000,
    isCustomizable: true
  },
  {
    id: 'royal-bangles',
    name: 'Classic Polki Kada Bangles',
    category: 'Gold Jewellery',
    description: 'Timeless solid gold bangles encrusted with traditional polki and fine red meenakari detailing on the inner rims.',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=600',
    weightGrams: 42.0,
    metalType: 'Gold',
    purity: '22K',
    price: 310000,
    isCustomizable: true
  },
  {
    id: 'silver-gift-article',
    name: 'Handcrafted Silver Ganesh Idol',
    category: 'Gift Articles',
    description: 'Beautifully polished pure silver Lord Ganesha idol with exquisite detailing, ideal for housewarming gifts and premium corporate tokens.',
    image: 'https://images.unsplash.com/photo-1606744824163-985d376605aa?auto=format&fit=crop&q=80&w=600',
    weightGrams: 85.0,
    metalType: 'Silver',
    purity: '925 Sterling',
    price: 12500,
    isCustomizable: false
  }
];

export const CATEGORIES: Category[] = [
  {
    id: 'gold-jewellery',
    name: 'Gold Jewellery',
    description: 'Timeless 22k & 18k hallmark pure gold creations',
    iconName: 'Crown',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'silver-jewellery',
    name: 'Silver Jewellery',
    description: 'Contemporary sterling silver jewellery & ornaments',
    iconName: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'wedding-jewellery',
    name: 'Wedding Jewellery',
    description: 'Exquisite heavy wedding sets for the grand Indian wedding',
    iconName: 'Heart',
    image: '/src/assets/images/bridal_necklace_1782993038139.jpg'
  },
  {
    id: 'bridal-collection',
    name: 'Bridal Collection',
    description: 'Polki, Kundan, and Diamond sets for the discerning bride',
    iconName: 'Gem',
    image: '/src/assets/images/hero_jewelry_1782993009698.jpg'
  },
  {
    id: 'italian-rings',
    name: 'Italian Rings',
    description: 'Chic, premium rings crafted with refined Italian expertise',
    iconName: 'CircleDot',
    image: '/src/assets/images/italian_rings_1782993053185.jpg'
  },
  {
    id: 'gold-chains',
    name: 'Gold Chains',
    description: 'Elegant daily wear and heavy designer necklaces',
    iconName: 'Link',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'turkish-jewellery',
    name: 'Turkish Jewellery',
    description: 'Detailed filigree masterpieces designed in Istanbul style',
    iconName: 'Compass',
    image: '/src/assets/images/turkish_bracelet_1782993024538.jpg'
  },
  {
    id: 'silver-boxes',
    name: 'Silver Boxes',
    description: 'Antique Nakshi Punjabi and Rajasthani silverware',
    iconName: 'Gift',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=400'
  }
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 'review-1',
    name: 'Sardar Gurpreet Singh',
    rating: 5,
    text: 'Excellent collection and outstanding designs. Have been buying our family gold ornaments from Krishna Jewellers since 15 years. Their 100% hallmark guarantee is extremely reassuring. Very genuine and trusted owner!',
    location: 'Moga City',
    date: 'June 15, 2026'
  },
  {
    id: 'review-2',
    name: 'Ramanjot Kaur',
    rating: 5,
    text: 'I ordered my custom wedding necklace set from their team. The craftsmanship and attention to detail were beautiful, matching exactly the photo I provided. Highly professional, delivered right on time.',
    location: 'Dharamkot, Moga',
    date: 'May 04, 2026'
  },
  {
    id: 'review-3',
    name: 'Aman Sandhu',
    rating: 5,
    text: 'Best jewelry shop in Moga! The Turkish collection is very modern and light weight. Staff is polite, rates are transparent, and gold purity is cross-checked on their digital carat meter directly in front of you.',
    location: 'Moga District',
    date: 'April 20, 2026'
  }
];

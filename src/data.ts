import { Dish, Review, Branch, NavLink } from './types';

export const navLinks: NavLink[] = [
  { label: 'Home', view: 'home' },
  { label: 'Menu', view: 'menu' },
  { label: 'The Experience', view: 'the-experience' },
  { label: 'Branches', view: 'branches' },
];

export const dishes: Dish[] = [
  // Mandi Specials
  {
    id: 'chicken-mandi',
    name: 'Chicken Mandi',
    category: 'mandi-specials',
    description: 'Slow-smoked over charcoal in a sealed tandoor. Fragrant Yemeni spice rice, tender falling-off-the-bone chicken.',
    price: '₹399',
    image: '/images/chicken_mandi_1779523250609.png',
    orderUrl: 'https://www.zomato.com/'
  },
  {
    id: 'mutton-mandi',
    name: 'Mutton Mandi',
    category: 'mandi-specials',
    description: 'The classic Yemeni feast dish. Whole lamb leg on aromatic rice — cooked low and slow the traditional way.',
    price: '₹749',
    image: '/images/mutton_mandi_1779523335073.png',
    orderUrl: 'https://www.zomato.com/'
  },

  // Madfoon & Mazbi
  {
    id: 'chicken-madfoon',
    name: 'Chicken Madfoon',
    category: 'madfoon-mazbi',
    description: 'Buried and slow-cooked underground. The ancient Arabic technique that seals in every drop of flavour.',
    price: '₹420',
    image: '/images/chicken_madfoon_1779553256292.png',
    orderUrl: 'https://www.zomato.com/'
  },
  {
    id: 'mutton-madfoon',
    name: 'Mutton Madfoon',
    category: 'madfoon-mazbi',
    description: 'Overnight-marinated mutton, pit-roasted to perfection. Deep, rich, unforgettable.',
    price: '₹799',
    image: '/images/mutton_madfoon_1779523298419.png',
    orderUrl: 'https://www.zomato.com/'
  },
  {
    id: 'chicken-mazbi',
    name: 'Chicken Mazbi',
    category: 'madfoon-mazbi',
    description: 'Grilled Yemeni-style over open flame. Crisp outside, juicy inside — a true Arabic grill experience.',
    price: '₹399',
    image: '/images/chicken_mazbi_1779523280685.png',
    orderUrl: 'https://www.zomato.com/'
  },
  {
    id: 'mutton-haneeth-rib',
    name: 'Mutton Haneeth Rib',
    category: 'madfoon-mazbi',
    description: 'Overnight-marinated and pit-roasted the traditional Yemeni way. Rich, deep flavour on aromatic rice.',
    price: '₹849',
    image: '/images/mutton_haneeth_rib_1779546441911.png',
    orderUrl: 'https://www.zomato.com/'
  },

  // Grills & Kebabs
  {
    id: 'jojo-kebab',
    name: 'Jojo Kebab',
    category: 'grills-kebabs',
    description: 'Mehrab\'s signature grill — spiced, char-kissed, served straight off the flame.',
    price: '₹369',
    image: '/images/yemeni_mix_grill_hummus_1779633488993.png',
    orderUrl: 'https://www.zomato.com/'
  },
  {
    id: 'shish-tawook',
    name: 'Shish Tawook',
    category: 'grills-kebabs',
    description: 'Skewered grilled chicken locks marinated in pure olive oil, yogurt, garlic, and freshly grounded Arabic herbs.',
    price: '₹379',
    image: '/images/shish_tawook_charr_1779633571607.png',
    orderUrl: 'https://www.zomato.com/'
  },
  {
    id: 'seekh-kebab',
    name: 'Lamb Seekh Kebab',
    category: 'grills-kebabs',
    description: 'Traditional minced lamb spiced thoroughly with Yemeni green chilis and coriander, grilled to succulence.',
    price: '₹419',
    image: '/images/lamb_seekh_kebab_1779523350878.png',
    orderUrl: 'https://www.zomato.com/'
  },

  // Sides & Breads
  {
    id: 'malawah-roti',
    name: 'Malawah Roti',
    category: 'sides-breads',
    description: 'Flaky, layered Yemeni bread cooked in tandoor. Best eaten with honey or the complimentary soup.',
    price: '₹89',
    image: '/images/malawah_roti_1779546465260.png',
    orderUrl: 'https://www.zomato.com/'
  },
  {
    id: 'hummus',
    name: 'Hummus',
    category: 'sides-breads',
    description: 'Stone-ground chickpea dip, drizzled with olive oil and served with warm bread.',
    price: '₹149',
    image: '/images/authentic_hummus_dip_1779633603890.png',
    orderUrl: 'https://www.zomato.com/'
  },
  {
    id: 'arabic-salad',
    name: 'Arabic Salad',
    category: 'sides-breads',
    description: 'Fresh, crisp, and lightly dressed — served complimentary before your meal.',
    price: '₹0 (Free)',
    image: '/images/crisp_arabic_salad_1779633629069.png',
    orderUrl: 'https://www.zomato.com/'
  },

  // Desserts & Drinks
  {
    id: 'kunafa',
    name: 'Kunafa',
    category: 'desserts-drinks',
    description: 'Warm Arabic cheese pastry, soaked in rose syrup. The only way to end a Yemeni meal.',
    price: '₹289',
    image: '/images/kunafa_1779523383845.png',
    orderUrl: 'https://www.zomato.com/'
  },
  {
    id: 'suleimani-tea',
    name: 'Suleimani Tea',
    category: 'desserts-drinks',
    description: 'Spiced Arabic black tea. Served complimentary after your meal.',
    price: '₹0 (Free)',
    image: '/images/suleimani_tea_cup_1779633652739.png',
    orderUrl: 'https://www.zomato.com/'
  },
  {
    id: 'mint-lemonade',
    name: 'Mint Lemonade',
    category: 'desserts-drinks',
    description: 'Cool refreshing beverage made of fresh lime, crushed mint leaves, and ice blend.',
    price: '₹119',
    image: '/images/mint_lemonade_glass_1779633673681.png',
    orderUrl: 'https://www.zomato.com/'
  },
  {
    id: 'arabic-qahwa',
    name: 'Arabic Qahwa',
    category: 'desserts-drinks',
    description: 'Traditional light-roasted Yemeni coffee brewed with cardamom and saffron. Exquisite palate cleanser.',
    price: '₹149',
    image: '/images/arabic_qahwa_1779551419448.png',
    orderUrl: 'https://www.zomato.com/'
  }
];

export const reviews: Review[] = [
  {
    id: 'review-1',
    name: 'Faisal K. (Kochi)',
    rating: 5,
    text: "I've eaten mandi across the Gulf, having spent 12 years in Dubai. Mehrab is the first place in India that felt genuinely Yemeni. The spices aren't local masala; the light smokiness is spot on, and the rice has the perfect bite.",
    source: 'Google Review',
    theme: 'authentic flavour not over-spiced'
  },
  {
    id: 'review-2',
    name: 'Dr. Anjali M. (Kozhikode)',
    rating: 5,
    text: 'Loved the traditional layout and hospitality! The warm lamb soup served when you arrive, and the spiced Suleimani tea after — it felt like being hosted in an Arabic household, not just served at a fast food stall. Exceptional service.',
    source: 'Google Review',
    theme: 'the complimentary soup was a lovely touch / hospitality'
  },
  {
    id: 'review-3',
    name: 'Arun Kumar (Kochi)',
    rating: 5,
    text: 'Most mandi shops in Kerala over-spice and change it to match local biryani taste. Mehrab is totally different: light, high-quality, and completely digestible. The Mutton Haneeth rib fell off the bone instantly. Truly authentic Yemeni food.',
    source: 'Food Blogger',
    theme: 'felt like real Arabic food'
  }
];

export const branches: Branch[] = [
  {
    id: 'kochi',
    name: 'Mehrab Mandi Yemeni Restaurant',
    address: 'Opposite Oberon Mall, Kochi, Kerala 682016',
    phone: '+91 97468 33388',
    rating: '4.1 ★',
    tag: 'Flagship Branch',
    mapIframeSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.3562624388307!2d76.311743!3d10.012173!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080d19e9cae5a7%3A0x6bbaeee0d959caab!2sOberon%20Mall!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
    zomatoUrl: 'https://www.zomato.com/kochi/mehrab-mandi-edappally',
    swiggyUrl: 'https://www.swiggy.com/kochi'
  },
  {
    id: 'kozhikode',
    name: 'Mehrab Mandi Restaurant',
    address: 'Near Civil Station, Kozhikode, Kerala 673001',
    phone: '+91 89431 13388',
    rating: '3.0 ★',
    tag: 'Strong Delivery Coverage',
    mapIframeSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3912.8934898144214!2d75.811823!3d11.267812!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba6595dceffffff%3A0x2a3d07e5e3ff0a0d!2sCivil%20Station%20Kozhikode!5e0!3m2!1sen!2sin!4v1700000000001!5m2!1sen!2sin',
    zomatoUrl: 'https://www.zomato.com/kozhikode/mehrab-mandi-kozhibode',
    swiggyUrl: 'https://www.swiggy.com/kozhikode'
  }
];

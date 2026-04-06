export interface Product {
  id: string
  slug: string
  name: string
  nameUrdu: string
  fabric: 'Lawn' | 'Khaddar' | 'Cotton' | 'Linen' | 'Velvet' | 'Chiffon'
  gender: 'Men' | 'Women'
  season: 'Summer' | 'Winter' | 'All Season'
  description: string
  descriptionUrdu: string
  wholesalePrice: number
  minOrderMeters: number
  designCode: string
  isNew: boolean
  isFeatured: boolean
  inStock: boolean
  images: string[]
}

export const products: Product[] = [
  // 1-5: Women's Lawn
  {
    id: "p1", slug: "al-karam-summer-lawn-vol-3", name: "Al-Karam Summer Lawn Vol-3", nameUrdu: "الکرم سمر لان والیوم-۳",
    fabric: "Lawn", gender: "Women", season: "Summer", description: "Premium quality unstitched 3-piece lawn suit.", descriptionUrdu: "بہترین کوالٹی کا 3 پیس ان سلے لان سوٹ۔",
    wholesalePrice: 1850, minOrderMeters: 5, designCode: "WC-24-L001", isNew: true, isFeatured: true, inStock: true, images: ["/products/al-karam.jpg"]
  },
  {
    id: "p2", slug: "sapphire-classic-lawn", name: "Sapphire Classic Lawn Printed", nameUrdu: "سفائر کلاسک لان پرنٹڈ",
    fabric: "Lawn", gender: "Women", season: "Summer", description: "Elegant classic print design with matching dupatta.", descriptionUrdu: "خوبصورت کلاسک پرنٹ مع دوپٹہ۔",
    wholesalePrice: 1650, minOrderMeters: 5, designCode: "WC-24-L002", isNew: true, isFeatured: false, inStock: true, images: ["/products/sapphire-classic.jpg"]
  },
  {
    id: "p3", slug: "gulahmed-premium-embroidered-lawn", name: "GulAhmed Premium Embroidered", nameUrdu: "گل احمد پریمیم کڑھائی والی لان",
    fabric: "Lawn", gender: "Women", season: "Summer", description: "Embroidered front with chiffon dupatta.", descriptionUrdu: "کڑھائی والا گلا اور شیفون دوپٹہ۔",
    wholesalePrice: 2200, minOrderMeters: 5, designCode: "WC-24-L003", isNew: false, isFeatured: true, inStock: true, images: ["/products/gulahmed-emb.jpg"]
  },
  {
    id: "p4", slug: "khaadi-basic-lawn", name: "Khaadi Basic Lawn Suit", nameUrdu: "کھاڈی بیسک لان سوٹ",
    fabric: "Lawn", gender: "Women", season: "Summer", description: "Daily wear printed lawn collection.", descriptionUrdu: "روزمرہ پہننے کے لیئے پرنٹڈ لان۔",
    wholesalePrice: 1450, minOrderMeters: 5, designCode: "WC-24-L004", isNew: false, isFeatured: false, inStock: true, images: ["/products/khaadi-basic.jpg"]
  },
  {
    id: "p5", slug: "nishat-linen-luxury-lawn", name: "Nishat Linen Luxury Lawn", nameUrdu: "نشاط لینن لگژری لان",
    fabric: "Lawn", gender: "Women", season: "Summer", description: "Luxury unstitched lawn with silk dupatta.", descriptionUrdu: "لگژری لان ریشمی دوپٹے کے ساتھ۔",
    wholesalePrice: 2400, minOrderMeters: 5, designCode: "WC-24-L005", isNew: true, isFeatured: true, inStock: true, images: ["/products/nishat-lux.jpg"]
  },
  
  // 6-10: Women's Khaddar, Linen, Velvet, Chiffon
  {
    id: "p6", slug: "winter-special-khaddar", name: "Winter Special Block Print Khaddar", nameUrdu: "سردیوں کی خاص کھدر",
    fabric: "Khaddar", gender: "Women", season: "Winter", description: "Warm khaddar suit with block print design.", descriptionUrdu: "گرم کھدر بلاک پرنٹ کے ساتھ۔",
    wholesalePrice: 1550, minOrderMeters: 5, designCode: "WC-24-K001", isNew: false, isFeatured: false, inStock: true, images: ["/products/winter-khaddar.jpg"]
  },
  {
    id: "p7", slug: "premium-linen-collection", name: "Premium Printed Linen 3-Piece", nameUrdu: "پریمیم پرنٹڈ لینن",
    fabric: "Linen", gender: "Women", season: "Winter", description: "Soft linen fabric ideal for early winter.", descriptionUrdu: "سردیوں کے آغاز کے لیے نرم لینن۔",
    wholesalePrice: 1750, minOrderMeters: 5, designCode: "WC-24-LN01", isNew: false, isFeatured: false, inStock: true, images: ["/products/linen-print.jpg"]
  },
  {
    id: "p8", slug: "royal-velvet-embroidered", name: "Royal Velvet Embroidered Suit", nameUrdu: "رائل مخمل کڑھائی والا سوٹ",
    fabric: "Velvet", gender: "Women", season: "Winter", description: "Heavily embroidered velvet shirt with jamawar trouser.", descriptionUrdu: "بھاری کڑھائی والی مخمل کی قمیض۔",
    wholesalePrice: 4500, minOrderMeters: 4, designCode: "WC-24-V001", isNew: true, isFeatured: true, inStock: true, images: ["/products/royal-velvet.jpg"]
  },
  {
    id: "p9", slug: "pure-chiffon-party-wear", name: "Pure Chiffon Party Wear", nameUrdu: "پیور شیفون پارٹی ویئر",
    fabric: "Chiffon", gender: "Women", season: "All Season", description: "Elegant party wear unstitched chiffon suit.", descriptionUrdu: "خوبصورت شیفون پارٹی ویئر سوٹ۔",
    wholesalePrice: 3200, minOrderMeters: 5, designCode: "WC-24-C001", isNew: false, isFeatured: false, inStock: true, images: ["/products/chiffon-party.jpg"]
  },
  {
    id: "p10", slug: "classic-khaddar-embroidered", name: "Classic Khaddar Embroidered", nameUrdu: "کلاسک کھدر کڑھائی",
    fabric: "Khaddar", gender: "Women", season: "Winter", description: "Classic embroidered khaddar for winter wear.", descriptionUrdu: "سردیوں کے لیے کلاسک کھدر۔",
    wholesalePrice: 1950, minOrderMeters: 5, designCode: "WC-24-K002", isNew: false, isFeatured: false, inStock: true, images: ["/products/khaddar-emb.jpg"]
  },

  // 11-15: Men's Cotton
  {
    id: "p11", slug: "mens-premium-cotton", name: "Gents Premium Egyptian Cotton", nameUrdu: "مَردانہ پریمیم مصری کاٹن",
    fabric: "Cotton", gender: "Men", season: "Summer", description: "Premium, wrinkle-free Egyptian cotton 4.5 meters.", descriptionUrdu: "بہترین کوالٹی کی مصری کاٹن 4.5 میٹر۔",
    wholesalePrice: 1600, minOrderMeters: 4.5, designCode: "WC-M-C001", isNew: true, isFeatured: true, inStock: true, images: ["/products/mens-egyptian.jpg"]
  },
  {
    id: "p12", slug: "mens-wash-wear", name: "Classic Wash & Wear Boski", nameUrdu: "واش اینڈ ویئر بوسکی",
    fabric: "Cotton", gender: "Men", season: "All Season", description: "Easy to iron wash and wear blended fabric.", descriptionUrdu: "آسانی سے استری ہونے والا واش اینڈ ویئر۔",
    wholesalePrice: 1250, minOrderMeters: 4, designCode: "WC-M-W001", isNew: false, isFeatured: true, inStock: true, images: ["/products/mens-washwear.jpg"]
  },
  {
    id: "p13", slug: "latha-premium-white", name: "Premium White Latha", nameUrdu: "پریمیم سفید لٹھہ",
    fabric: "Cotton", gender: "Men", season: "Summer", description: "Traditional pure white latha for gents.", descriptionUrdu: "روایتی خالص سفید لٹھہ۔",
    wholesalePrice: 1450, minOrderMeters: 7, designCode: "WC-M-C002", isNew: false, isFeatured: false, inStock: true, images: ["/products/mens-latha.jpg"]
  },
  {
    id: "p14", slug: "soft-cotton-summer", name: "Soft Cotton Summer Colors", nameUrdu: "نرم کاٹن سمر کلرز",
    fabric: "Cotton", gender: "Men", season: "Summer", description: "Lightweight soft cotton for peak summer.", descriptionUrdu: "شدید گرمیوں کے لئے ہلکی نرم کاٹن۔",
    wholesalePrice: 1350, minOrderMeters: 4.5, designCode: "WC-M-C003", isNew: true, isFeatured: false, inStock: true, images: ["/products/mens-softcotton.jpg"]
  },
  {
    id: "p15", slug: "mens-karandi", name: "Mens Karandi Unstitched", nameUrdu: "مَردانہ کرنڈی",
    fabric: "Cotton", gender: "Men", season: "Winter", description: "Warm and textured Karandi fabric.", descriptionUrdu: "گرم اور موٹی کرنڈی۔",
    wholesalePrice: 1800, minOrderMeters: 4.5, designCode: "WC-M-K001", isNew: false, isFeatured: false, inStock: true, images: ["/products/mens-karandi.jpg"]
  },

  // 16-20: Men's Khaddar and other blends
  {
    id: "p16", slug: "mens-kamalia-khaddar", name: "Original Kamalia Khaddar", nameUrdu: "اصلی کمالیہ کھدر",
    fabric: "Khaddar", gender: "Men", season: "Winter", description: "Famous handmade Kamalia khaddar in natural dyes.", descriptionUrdu: "مشہور ہاتھ کی بنی کمالیہ کھدر۔",
    wholesalePrice: 1650, minOrderMeters: 7, designCode: "WC-M-K002", isNew: true, isFeatured: true, inStock: true, images: ["/products/kamalia-khaddar.jpg"]
  },
  {
    id: "p17", slug: "mens-blended-suit", name: "Blended Tropical Suiting", nameUrdu: "بلینڈڈ ٹراپیکل سوٹنگ",
    fabric: "Cotton", gender: "Men", season: "All Season", description: "Durable wear for office, doesn't crease easily.", descriptionUrdu: "دفتر کے لئے پائیدار سوٹنگ۔",
    wholesalePrice: 1100, minOrderMeters: 4, designCode: "WC-M-B001", isNew: false, isFeatured: false, inStock: true, images: ["/products/mens-blended.jpg"]
  },
  {
    id: "p18", slug: "mens-winter-khaddar", name: "Thick Winter Khaddar", nameUrdu: "موٹی سردیوں کی کھدر",
    fabric: "Khaddar", gender: "Men", season: "Winter", description: "Extra thick khaddar for harsh winters.", descriptionUrdu: "سخت سردی کے لیئے موٹی کھدر۔",
    wholesalePrice: 1550, minOrderMeters: 7, designCode: "WC-M-K003", isNew: false, isFeatured: false, inStock: true, images: ["/products/mens-thickkhaddar.jpg"]
  },
  {
    id: "p19", slug: "mens-lawn-stiff", name: "Stiff Finish Men's Lawn", nameUrdu: "کلف والی مَردانہ لان",
    fabric: "Lawn", gender: "Men", season: "Summer", description: "Lawn with a stiff traditional finish.", descriptionUrdu: "روایتی کلف والی لان۔",
    wholesalePrice: 1150, minOrderMeters: 4.5, designCode: "WC-M-L001", isNew: false, isFeatured: false, inStock: true, images: ["/products/mens-lawn.jpg"]
  },
  {
    id: "p20", slug: "mens-premium-boss", name: "Boss Edition Wash & Wear", nameUrdu: "بوس ایڈیشن واش اینڈ ویئر",
    fabric: "Cotton", gender: "Men", season: "All Season", description: "High-end wash and wear for special occasions.", descriptionUrdu: "خاص تقریبات کے لیے پریمیم واش اینڈ ویئر۔",
    wholesalePrice: 1950, minOrderMeters: 4.5, designCode: "WC-M-W002", isNew: true, isFeatured: false, inStock: true, images: ["/products/mens-boss.jpg"]
  }
];

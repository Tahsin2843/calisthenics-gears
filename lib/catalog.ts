import type { StaticImageData } from 'next/image';

// Temporary placeholder. Replace with your real photo, e.g. '/images/products/doorway-pull-up-bar-pro/gallery-1.jpg'
const doorwayPullupBarImg = 'https://picsum.photos/seed/forge-pullup/900/900';

// Builds /images/products/<product-id>/<file> so paths are never typed by hand
export function productImg(productId: string, file: string): string {
  return `/images/products/${productId}/${file}`;
}

export const HERO_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCkzn4_UV3GFLiEiGGFpa4-M5_bYHBTVd0DatGSz_Z8SOL2ozVVNNYRfttAI4hsyQVlY-qafSmtZIdRrKTLUzZj_XEpSKD_QGrVjkSj_IpaoDJD_gF_iFwlHZXyds8vIBjgUrwsSwzSXgF91dwg27zD0cUgV_Mk95RoSF1zTxj2wDf2T8In5azUefqWODUSNArSYvUenc56HU832Pqkp4KqPF40HW1LH7Kt1DoM1GEaL5dVsfMgGgw';

export type ProductCategory = 'All' | 'Bars & Rings' | 'Strength & Grip' | 'Mats & Bands';

export type HighlightIcon = 'load' | 'no-drill' | 'fit' | 'grip' | 'mount';

export interface ProductHighlight {
  icon: HighlightIcon;
  title: string;
  desc: string;
}

export interface ProductLoadTest {
  eyebrow: string;
  title: string;
  image: string;
  imageAlt: string;
  caption: string;
  bulletsTitle: string;
  bullets: string[];
}

export interface ProductLockSystem {
  image: string;
  imageAlt: string;
  tag: string;
  label: string;
  title: string;
  description: string;
}

export interface InstallStep {
  title: string;
  desc: string;
  image: string;
  imageAlt: string;
}

export interface ProductExercise {
  title: string;
  target: string;
  image: string;
  imageAlt: string;
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'All'>;
  tagline: string;
  description: string;
  price: number;
  originalPrice: number;
  discountLabel: string;
  rating: number;
  reviewCount: number;
  featured?: boolean;
  badge?: string;
  image: string | StaticImageData;
  imageAlt: string;
  variants: string[];
  specs: { label: string; value: string }[];

  // Rich product-page content (all optional)
  gallery?: { src: string; alt: string }[];
  badges?: string[];
  highlights?: ProductHighlight[];
  loadTest?: ProductLoadTest;
  lockSystem?: ProductLockSystem;
  techSpecs?: { label: string; value: string }[];
  installation?: { steps: InstallStep[]; notice: string };
  exercises?: ProductExercise[];
  pairWith?: string[]; // ids of other products
  kitBundleId?: string; // id of the bundle shown as the "kit" option
  faqs?: FaqItem[];
}

export interface BundleKit {
  id: string;
  name: string;
  tierLabel: string;
  tagline: string;
  price: number;
  originalPrice: number;
  savings: number;
  highlighted?: boolean;
  items: string[];
  image: string | StaticImageData;
}

export interface ReviewItem {
  id: string;
  name: string;
  location: string;
  rating: number;
  quote: string;
  verifiedItem: string;
}

export interface CommunityReel {
  id: string;
  handle: string;
  views: string;
  title: string;
  location: string;
  image: string;
  imageAlt: string;
  gearId: string;
  workoutNote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CartItem {
  id: string;
  name: string;
  variant: string;
  price: number;
  originalPrice: number;
  quantity: number;
  image: string | StaticImageData;
  isBundle?: boolean;
}

export interface OrderRecord {
  orderId: string;
  customerName: string;
  phone: string;
  division: string;
  address: string;
  paymentMethod: 'cod' | 'bkash' | 'nagad';
  courier: 'Pathao Express' | 'Steadfast Courier';
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number; // always 0: delivery is included in the product price
  total: number;
  statusStep: number; // 0: Placed, 1: Packed at Banani Hub, 2: Courier Dispatched, 3: Out for Delivery
  createdAt: string;
  etaText: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'doorway-pull-up-bar-pro',
    name: 'Doorway Pull Up Bar Pro',
    category: 'Bars & Rings',
    tagline: 'Zero Drilling',
    description:
      'Heavy-gauge alloy pipe with anti-slip silicone lock mounts. Multi-grip ergonomics for wide, close, and hammer-grip chin ups.',
    price: 1490,
    originalPrice: 2200,
    discountLabel: '32% OFF',
    rating: 4.9,
    reviewCount: 126,
    featured: true,
    badge: 'Best Seller',
    image: doorwayPullupBarImg,
    imageAlt:
      'Forge Nation Doorway Pull Up Bar Pro mounted securely on industrial steel doorframe with heavy foam grips',
    variants: ['Standard (65-95cm Doorway)', 'Wide Frame (75-105cm)'],
    specs: [
      { label: 'Max Load Capacity', value: '150 kg Tested' },
      { label: 'Steel Gauge', value: '2.0mm Cold-Rolled' },
      { label: 'Frame Protection', value: 'Medical Silicone Pads' },
      { label: 'Installation', value: 'Zero Drilling / 10 Sec' },
    ],
    badges: ['Heavy Industrial Steel', '150 kg Load Tested'],
    gallery: [
      { src: productImg('doorway-pull-up-bar-pro', 'gallery-1.jpg'), alt: 'Doorway Pull Up Bar Pro mounted in a doorframe' },
      { src: productImg('doorway-pull-up-bar-pro', 'gallery-2.jpg'), alt: 'Pull up bar close-up of the foam grips' },
      { src: productImg('doorway-pull-up-bar-pro', 'gallery-3.jpg'), alt: 'Pull up bar in a home gym setup' },
      { src: productImg('doorway-pull-up-bar-pro', 'gallery-4.jpg'), alt: 'Pull up bar steel frame detail' },
      { src: productImg('doorway-pull-up-bar-pro', 'gallery-5.jpg'), alt: 'Pull up bar silicone guards and hardware' },
    ],
    kitBundleId: 'pro-home-gym-combo',
    highlights: [
      { icon: 'load', title: '150 kg Tested Load', desc: '2.0mm industrial carbon steel built for heavy weighted work.' },
      { icon: 'no-drill', title: 'Zero Screws / No Drilling', desc: 'Silicone wedge pressure clamping leaves zero wall marks.' },
      { icon: 'fit', title: 'Fits BD Doorways (65-95cm)', desc: 'Engineered for standard Dhaka apartment doorframes.' },
      { icon: 'grip', title: 'Sweat-Resistant EVA Grip', desc: 'Triple-layered non-absorbent foam keeps your grip secure.' },
      { icon: 'mount', title: '10-Second Quick Mount', desc: 'Tool-free instant setup and compact storage.' },
    ],
    loadTest: {
      eyebrow: 'Tension Mechanics',
      title: 'Proven Under Maximum Load',
      image: productImg('doorway-pull-up-bar-pro', 'load-test.jpg'),
      imageAlt: 'Athlete performing strict pull-ups on the Forge Nation bar',
      caption: 'Strict calisthenics load test',
      bulletsTitle: 'Kinetic Calibration',
      bullets: [
        'Laser-cut reinforced triangle bracket joints',
        '360° anti-slip silicone buffer blocks (zero wall marks)',
        'Multi-grip positioning for wide, neutral & close grip',
      ],
    },
    lockSystem: {
      image: productImg('doorway-pull-up-bar-pro', 'lock-system.jpg'),
      imageAlt: 'Close-up of the wedge lock clamping against a wooden door jamb',
      tag: 'Zero-Drill Lock System',
      label: 'Wedge Lock',
      title: 'Bodyweight Mechanical Leverage',
      description:
        'The wedge geometry turns your downward pull into outward clamping pressure. The heavier your pull, the tighter it binds against the door jamb.',
    },
    techSpecs: [
      { label: 'Material Grade', value: 'Carbon Steel (2.0mm Tube)' },
      { label: 'Max Tested Load', value: '150 kg (330 lbs) Dynamic' },
      { label: 'Frame Width Range', value: '65 cm - 95 cm (Standard BD)' },
      { label: 'Frame Depth Needed', value: '12 cm - 21 cm' },
      { label: 'Grip Compound', value: 'Triple-Layer High Density EVA' },
      { label: 'Hardware Weight', value: '2.1 kg (Solid Stability)' },
      { label: 'In The Box', value: 'Bar, 2x Silicone Guards, Hex Tool' },
    ],
    installation: {
      steps: [
        { title: 'Extend To Fit', desc: 'Telescope both ends to your doorway width.', image: productImg('doorway-pull-up-bar-pro', 'install-1.jpg'), imageAlt: 'Extending the bar to fit the doorway' },
        { title: 'Twist Tight', desc: 'Twist the center bar until firmly locked.', image: productImg('doorway-pull-up-bar-pro', 'install-2.jpg'), imageAlt: 'Twisting the center bar tight' },
        { title: 'Latch & Test', desc: 'Snap the safety locks down and test hang.', image: productImg('doorway-pull-up-bar-pro', 'install-3.jpg'), imageAlt: 'Latching the safety locks and test hanging' },
      ],
      notice:
        'Fits solid wood (Segun, Gamari, Sheesham), concrete lintels, and steel-reinforced door jambs. Not suitable for hollow PVC bathroom doors or frameless glass.',
    },
    exercises: [
      { title: 'Wide-Grip Pullups', target: 'Lats & Back V-Taper', image: productImg('doorway-pull-up-bar-pro', 'exercise-wide-pullups.jpg'), imageAlt: 'Wide-grip pullups' },
      { title: 'Close-Grip Chins', target: 'Biceps & Inner Chest', image: productImg('doorway-pull-up-bar-pro', 'exercise-close-chins.jpg'), imageAlt: 'Close-grip chin-ups' },
      { title: 'Hanging Raises', target: 'Core & Lower Abs', image: productImg('doorway-pull-up-bar-pro', 'exercise-hanging-raises.jpg'), imageAlt: 'Hanging leg raises' },
      { title: 'Floor Deficit', target: 'Deep Chest Stretch', image: productImg('doorway-pull-up-bar-pro', 'exercise-floor-deficit.jpg'), imageAlt: 'Deficit push-ups on the floor' },
    ],
    pairWith: [
      'heavy-duty-push-up-bars',
      'heavy-resistance-bands-set',
      'metal-hand-grips',
    ],
    faqs: [
      {
        id: 'pb-faq-1',
        question: 'Will this scratch or dent my wooden door frame?',
        answer:
          'No. The contact points use high-density silicone cushions, so the bar protects polished wood and painted frames from dents and scuffs. No drilling or screws.',
      },
      {
        id: 'pb-faq-2',
        question: 'Can I do weighted pullups or muscle-ups safely?',
        answer:
          'The bar is tested to 150 kg total load. Start with bodyweight, check the lock after each set, and make sure your doorframe is solid wood or concrete before adding weight.',
      },
      {
        id: 'pb-faq-3',
        question: 'Can I inspect the parcel before paying cash on delivery?',
        answer:
          'Yes. We offer open-box delivery nationwide. Check the bar and accessories with the rider, and pay only when you are satisfied.',
      },
      {
        id: 'pb-faq-4',
        question: 'What is your exchange and return policy?',
        answer:
          'Every order has our 7-day exchange guarantee. If there is a manufacturing flaw, a missing piece, or a fit issue with your doorframe, message us on WhatsApp and we will send a replacement.',
      },
    ],
  },
  {
    id: 'heavy-duty-push-up-bars',
    name: 'Heavy-Duty Push Up Bars',
    category: 'Bars & Rings',
    tagline: 'Wrist-Safe Angle',
    description:
      'Matte black steel parallettes with knurled rubber grip pads and non-slip rubberized base feet for deep chest and triceps range of motion.',
    price: 850,
    originalPrice: 1200,
    discountLabel: '-29%',
    rating: 4.8,
    reviewCount: 84,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBah4LuHos4UvJHIp3yNfGgxPI1YzKgJ64cQRk9iD-34lJrhwNiNHMkNjcXzmtwRn-CeoL_aRZ-UeIkT6--kA7h9fuGR2MoKWsp7V-3703REsmwQ1XuFimSEfCNMvAFHl4XWii1VWMW9DmurdhUFkQtCkP1qa8m7W1lbCjgEpw4qDmmLbOc5ZH4TwcbkFNSFYOCK1VKR6C4dtPOK_-FwFCC1XXX8L4bYno-k3npCa8Ef6dgRCYjieI',
    imageAlt:
      'Pair of heavy-duty matte black steel push up bars with knurled rubber grips on concrete floor',
    variants: ['Matte Black Steel', 'Blaze Orange Accent'],
    specs: [
      { label: 'Max Load Capacity', value: '200 kg Static' },
      { label: 'Elevation Height', value: '14 cm Deep ROM' },
      { label: 'Base Feet', value: 'Anti-Skid Tiled Grip' },
      { label: 'Weight', value: '1.6 kg Pair' },
    ],
  },
  {
    id: 'metal-hand-grips',
    name: 'Metal Hand Grips (100-300 lbs)',
    category: 'Strength & Grip',
    tagline: 'Diamond Knurling',
    description:
      'Calibrated aircraft-grade aluminum knurled handles with high-tensile carbon steel torsion spring for relentless forearm and deadlift grip power.',
    price: 650,
    originalPrice: 950,
    discountLabel: '-31%',
    rating: 4.8,
    reviewCount: 92,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDQfa-I2nfvOGwIxCTqns7Al3uh7jaAk0ahbCnXUR9mx-D2f7DcfsATg3LokocRAFt1NHQSAQBFCloBPuIrBart9RDjfv9SsSVSn-9OKUAhB8s1is-D_U-aDyDnn81CQ_xH7Yw-CdHa1QYgqfnV_2biOo3L_cUXdM7J0uBqG46jiamPjphcJiqn9Xlai12eQXcx4qhYDa3ZgupaP-qr4yEuQ5jvc4Y11lL55tel4V60PhCY3RyB8-w',
    imageAlt:
      'Calibrated aluminum knurled metal hand gripper on dark textured raw steel surface',
    variants: ['100 lbs (Beginner)', '150 lbs (Intermediate)', '200 lbs (Heavy)', '250 lbs (Pro)'],
    specs: [
      { label: 'Handle Material', value: 'CNC Knurled Aluminum' },
      { label: 'Spring Steel', value: 'Heat-Treated Alloy' },
      { label: 'Calibration', value: '100 - 300 lbs Options' },
      { label: 'Included', value: '2x Grip Foam Sleeves' },
    ],
  },
  {
    id: 'high-density-mat-10mm',
    name: 'High-Density Mat (10mm)',
    category: 'Mats & Bands',
    tagline: 'Anti-Slip Texture',
    description:
      'Extra-thick 10mm closed-cell NBR calisthenics mat engineered to absorb joint impact on hard Dhaka tile and concrete floors.',
    price: 1150,
    originalPrice: 1650,
    discountLabel: '-30%',
    rating: 4.7,
    reviewCount: 61,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBijAc1ln9KqOmTwjmAkoZSEurvXq7NcCdEZ5SJbtYWCv_OsJtwctzi3n_P695iJ-0-C-u4E0z8I1TP8dgpeLwE-CgxHDJ_A4UG6NVizLJadft3WWGJFfwzLD2Vts5dr01macuQSjjxdJPNHDdfgLvfuvtcjHoQzhlkEexelJRDRYa3_rGqacOZ--Hd44p_DC-8zLwTbNhsE7JM1ZN87zIIK1V5mXtlIQGKXsKkYK7HVR2tjRtPRa4',
    imageAlt:
      'Extra thick 10mm dark charcoal black calisthenics workout mat rolled out in home gym',
    variants: ['Charcoal Black (183x61cm)', 'XL Wide (185x80cm)'],
    specs: [
      { label: 'Thickness', value: '10 mm High-Density' },
      { label: 'Surface', value: 'Dual-Grip Ribbed' },
      { label: 'Sweat Resistance', value: '100% Waterproof NBR' },
      { label: 'Carry Accessory', value: 'Nylon Strap Included' },
    ],
  },
  {
    id: 'heavy-resistance-bands-set',
    name: 'Heavy Resistance Bands Set',
    category: 'Mats & Bands',
    tagline: 'Natural Latex',
    description:
      'Continuous loop calisthenics bands engineered for assisted pull-ups, muscle-up progressions, shoulder prehab, and weighted push-ups.',
    price: 990,
    originalPrice: 1450,
    discountLabel: '-31%',
    rating: 4.9,
    reviewCount: 108,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDRzL3fRcw6viQ-vkUcY0dCENZFLJvLUr43quiO_kSy1DdkCsk_rCdGtXiuviZ8lNwOXvFpY0ukLVmotR_1QMi62oRwGd1pWuBaWq1j5YY-LyGtZZGAp9ZicQSFexXRkyJTha2qhPyiDO1KAfppwQfF_B7Gjc-kIxg91l7mcE_SxzKJn4STeI_HYjGR-AH3Kod3gOhz7k9TDYqqk1nAAkOvfm0Qpe4hGfLDl73Ka0u1OeniNXWR7CU',
    imageAlt:
      'Set of heavy-duty calisthenics pull up assist resistance loop bands in tactical black and orange',
    variants: ['3-Band Core Set (15-85 lbs)', '5-Band Pro Set (10-175 lbs)'],
    specs: [
      { label: 'Material', value: '100% Layered Natural Latex' },
      { label: 'Loop Length', value: '208 cm Standard' },
      { label: 'Snap Guard', value: 'Multi-Layer Anti-Tear' },
      { label: 'Bonus', value: 'Door Anchor + Bag' },
    ],
  },
];

export const BUNDLES: BundleKit[] = [
  {
    id: 'beginner-calisthenics-kit',
    name: 'Beginner Calisthenics Kit',
    tierLabel: 'Popular',
    tagline: 'Essential foundation for upper body development.',
    price: 2190,
    originalPrice: 2850,
    savings: 660,
    items: [
      'Heavy-Duty Push Up Bars',
      'Calibrated Hand Grip (150 lbs)',
      'Tactical Heavy Resistance Band',
    ],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBah4LuHos4UvJHIp3yNfGgxPI1YzKgJ64cQRk9iD-34lJrhwNiNHMkNjcXzmtwRn-CeoL_aRZ-UeIkT6--kA7h9fuGR2MoKWsp7V-3703REsmwQ1XuFimSEfCNMvAFHl4XWii1VWMW9DmurdhUFkQtCkP1qa8m7W1lbCjgEpw4qDmmLbOc5ZH4TwcbkFNSFYOCK1VKR6C4dtPOK_-FwFCC1XXX8L4bYno-k3npCa8Ef6dgRCYjieI',
  },
  {
    id: 'pro-home-gym-combo',
    name: 'Pro Home Gym Combo',
    tierLabel: 'Best Value Pick',
    tagline: 'The complete calisthenics mass & strength station.',
    price: 2390,
    originalPrice: 3650,
    savings: 1260,
    highlighted: true,
    items: [
      'Doorway Pull Up Bar Pro',
      'Heavy-Duty Push Up Bars',
      '35lb Loop Resistance Band',
      'Heavy Metal Hand Grip',
    ],
    image: doorwayPullupBarImg,
  },
  {
    id: 'ultimate-beast-system',
    name: 'Ultimate Beast System',
    tierLabel: 'All-In-One',
    tagline: 'Zero compromises. Full-spectrum body remodeling suite.',
    price: 3490,
    originalPrice: 4990,
    savings: 1500,
    items: [
      'Doorway Pull Up Bar Pro',
      '10mm High-Density Workout Mat',
      'Full Resistance Bands Set (5-Level)',
      'Push Up Bars + Heavy Wrist Wraps',
    ],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDRzL3fRcw6viQ-vkUcY0dCENZFLJvLUr43quiO_kSy1DdkCsk_rCdGtXiuviZ8lNwOXvFpY0ukLVmotR_1QMi62oRwGd1pWuBaWq1j5YY-LyGtZZGAp9ZicQSFexXRkyJTha2qhPyiDO1KAfppwQfF_B7Gjc-kIxg91l7mcE_SxzKJn4STeI_HYjGR-AH3Kod3gOhz7k9TDYqqk1nAAkOvfm0Qpe4hGfLDl73Ka0u1OeniNXWR7CU',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Tanvir R.',
    location: 'Dhanmondi, Dhaka',
    rating: 5,
    verifiedItem: 'Doorway Pull Up Bar Pro',
    quote:
      'I was skeptical about doorway bars leaving marks on wooden frames, but the silicone pads on this Pro bar don’t even leave a scuff. Sturdy as iron even at my 82kg bodyweight.',
  },
  {
    id: 'rev-2',
    name: 'Shakil A.',
    location: 'Agrabad, Chittagong',
    rating: 5,
    verifiedItem: 'Pro Home Gym Combo',
    quote:
      'Ordered the Pro Home Gym Combo to Chittagong. Delivery took only 3 days via Steadfast. Opened the carton, inspected with rider, paid cash. Top-notch build quality.',
  },
  {
    id: 'rev-3',
    name: 'Mahmud H.',
    location: 'Uttara Sector 11, Dhaka',
    rating: 5,
    verifiedItem: 'Metal Hand Grips (200 lbs)',
    quote:
      'The metal hand grip knurling is crisp and aggressive. Hands feel indestructible after 3 weeks of training. Forge Nation is the best fitness brand for real athletes here.',
  },
];

export const COMMUNITY_REELS: CommunityReel[] = [
  {
    id: 'reel-1',
    handle: '@siam_lifts',
    views: '120K',
    title: 'Weighted Pull-Up Progression at Home',
    location: 'Mirpur DOHS, Dhaka',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBJpJwcU57B5gU_8P4KPH27BluZqBBRBX2P1cGOBEowlphh72vVkV5iD0YUHnxsqALzxnIicDXCYzySNH23D0V-Kod-RfuFxpX7y-kv48sUXkTj7k2r-mXuIM1_DrCFKTBJCte2DCUUqpklCgBHrNSLp9fjmEY5aYF7MsV3-CIS4mf9KlxtmJgbVNhtUEOV-nykeTaXrISWv4q4wLSKO60d06OFn65-H4KehNCCQZFwddg5qTD3RrE',
    imageAlt: 'Young Bangladeshi athlete performing weighted pull-ups in home apartment gym',
    gearId: 'doorway-pull-up-bar-pro',
    workoutNote: '5 sets x 8 strict chest-to-bar pull-ups + 45 sec dead hang finisher.',
  },
  {
    id: 'reel-2',
    handle: '@bd_calisthenics',
    views: '68K',
    title: 'Zero-Screw Bedroom Doorway Setup',
    location: 'Banani, Dhaka',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBhFMa_m3ln2vANhcA7WLIoMLauFfSD_mJZaBV5TAhK7L0biCifduMVphxk_Ywt1f2GJbTb9dCD3QDD6GtLTGqKQdTx9l-tnLERFYeX00KbgUWDexsS71k2y1ru0YDZC_OTYGlYyJaEZN60XQ4F7Gciybgs31H-1pvtdwZ4GOr8u-FE5uMaEXUtDiNWJ2tjxNlqJE5P58T9FXPo_RjSZOogP-TGQtAwEzzNLFhIJQSKD5CH2B4HJo4',
    imageAlt: 'Urban Dhaka home calisthenics bedroom setup with doorway pull up bar',
    gearId: 'heavy-duty-push-up-bars',
    workoutNote: 'Superset: 12 wide pull-ups immediately into 18 deep parallette push-ups.',
  },
  {
    id: 'reel-3',
    handle: '@tasnim_raw',
    views: '45K',
    title: '200 lb Forearm Grip Challenge',
    location: 'Zindabazar, Sylhet',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCMKcOzRIvQB2_yYehvU-qfSWftD-3I8bbbZnp7XQs3q1NEMLCZCJ1obQeeweagolLWahelsjT6aFxQYAjnOO9M1MklsAzS8hWCGDGE6vbU0x-bZhtit-uwuP9vT2HwDHCu1L1UX-tnworO8V5d3XFu8L4R-c7D1ILnol4SWYG37VNXumfhO3w6UKGjmcqG7GGDAE8YgeZQ_WCAcmS2KAUvBFSJvXLyDYk9PQ9KNrBwen5vXgIhmx0',
    imageAlt: 'Athlete testing heavy calibrated metal hand gripper strength at home',
    gearId: 'metal-hand-grips',
    workoutNote: '3 sets x 10 slow crush reps per hand + 20 sec static close hold.',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How long does delivery take across Bangladesh?',
    answer:
      'Delivery is free all over Bangladesh and is included in the price. Inside Dhaka Metropolitan, we deliver within 24 to 48 hours via Pathao and Steadfast Express. For all other divisions and districts across Bangladesh, delivery takes 3 to 4 business days directly to your home address.',
  },
  {
    id: 'faq-2',
    question: 'Can I inspect the gear before paying Cash on Delivery?',
    answer:
      'Yes, 100%! We provide Open Box Delivery nationwide. When the courier arrives, open the package, check the iron gauge and finish, verify accessories, and pay only after you are completely satisfied.',
  },
  {
    id: 'faq-3',
    question: 'What is your exchange and return policy?',
    answer:
      'We back every piece with our 7-Day Ironclad Guarantee. If there is any manufacturing flaw, missing piece, or fit issue with your doorframe, contact us on WhatsApp and we will dispatch a replacement unit with zero hassle.',
  },
  {
    id: 'faq-4',
    question: 'Will the pull-up bar damage standard wooden doorways?',
    answer:
      'No drilling or screws required. Our Doorway Pull Up Bar Pro uses high-density medical-grade silicone contact cushions and kinetic leverage distribution. It protects polished wood and concrete frames from dents, scuffs, or scratches.',
  },
];

export const CHALLENGE_SCHEDULE = [
  {
    week: 'Week 01',
    focus: 'Foundation & Tendon Conditioning',
    split: 'Pull-Up Negatives, Deep Push-Up Bar Reps, 60s Dead Hangs, Hollow Body Holds',
    dietTip: '1.6g protein/kg using local staples: 4 eggs, chicken breast, and lentil dal.',
  },
  {
    week: 'Week 02',
    focus: 'Hypertrophy & Volume Overload',
    split: 'Band-Assisted Strict Pull-Ups, Explosive Deficit Push-Ups, 150lb Gripper Crush Sets',
    dietTip: 'Post-workout meal within 45 min: steamed rice, grilled fish/chicken, and chana.',
  },
  {
    week: 'Week 03',
    focus: 'Strength & Isometric Mastery',
    split: 'Weighted Backpack Chin-Ups, Pseudo-Planche Leans, L-Sit Floor Progressions',
    dietTip: 'Hydration target: 3.5L water + pinch of pink salt before morning sessions.',
  },
  {
    week: 'Week 04',
    focus: 'Peak Endurance & Max Test',
    split: 'EMOM 15-Minute Pull/Push Gauntlet + Max Strict Rep Benchmark Test',
    dietTip: 'Clean caloric surplus (+250 kcal) with nuts, curd (doi), and boiled eggs.',
  },
];

export const BD_DIVISIONS = [
  'Dhaka Metro',
  'Chittagong',
  'Sylhet',
  'Rajshahi',
  'Khulna',
  'Barisal',
  'Rangpur',
  'Mymensingh',
];

export const SAMPLE_ORDERS: OrderRecord[] = [
  {
    orderId: 'FN-8492',
    customerName: 'Tanvir Rahman',
    phone: '01712-884310',
    division: 'Dhaka Metro',
    address: 'House 18, Road 6, Dhanmondi, Dhaka',
    paymentMethod: 'cod',
    courier: 'Pathao Express',
    items: [
      {
        id: 'pro-home-gym-combo',
        name: 'Pro Home Gym Combo',
        variant: 'Complete 4-Piece Bundle',
        price: 2390,
        originalPrice: 3650,
        quantity: 1,
        image: doorwayPullupBarImg,
        isBundle: true,
      },
    ],
    subtotal: 2390,
    discount: 0,
    deliveryFee: 0,
    total: 2390,
    statusStep: 2,
    createdAt: 'Today, 09:40 AM',
    etaText: 'Arriving tomorrow by 6:00 PM (Open-Box Inspection Ready)',
  },
];

// Start with an empty bag so new visitors don't see items they never added
export const INITIAL_CART_ITEMS: CartItem[] = [];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getBundleById(id: string): BundleKit | undefined {
  return BUNDLES.find((b) => b.id === id);
}

export function formatBDT(amount: number): string {
  return `৳${amount.toLocaleString('en-US')}`;
}

export const DELIVERY_INFO = {
  dhaka: { label: 'Inside Dhaka', time: '24-48 Hours', courier: 'Pathao Express' },
  outside: { label: 'Outside Dhaka', time: '3-4 Business Days', courier: 'Steadfast Courier' },
  priceNote: 'Free delivery, included in the price',
};
import yolosFixedLogo from '../assets/images/yolos_fixed_logo_1797180446619.jpg';
import shirtOvershirtImg from '../assets/images/product_shirt_overshirt_1797179660938.jpg';
import pantsTwillImg from '../assets/images/product_pants_twill_1797179660232.jpg';

export const BRAND_LOGO_SRC = yolosFixedLogo;

export type CategoryId =
  | 'all'
  | 'apparel'
  | 'footwear'
  | 'diecast';

export interface ProductMediaItem {
  id: string;
  label: string;
  type: 'image' | 'video';
  src: string;
  alt: string;
}

export interface ProductColorway {
  id: string;
  name: string;
  dot: string;
  imageSrc?: string;
}

export interface ProductVariantOption {
  label: string;
  note: string;
  priceDelta: number;
}

export interface StoreProduct {
  id: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  subtitle: string;
  name: string;
  basePrice: number;
  compareAtPrice?: number;
  stockNote: string;
  media: ProductMediaItem[];
  variantLabel: string;
  colorways: ProductColorway[];
  variants: ProductVariantOption[];
  specs: { label: string; value: string }[];
}

export interface ReviewItem {
  id: string;
  author: string;
  role: string;
  productPurchased: string;
  rating: string;
  quote: string;
  outcome: string;
}

export const CATEGORY_TABS: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'All Stock' },
  { id: 'apparel', label: 'Shirts, Pants & Caps' },
  { id: 'footwear', label: 'Shoes & Sneakers' },
  { id: 'diecast', label: 'Diecast Cars' },
];

export const STORE_PRODUCTS: StoreProduct[] = [
  {
    id: 'diecast-jaguar-ftype-v8s',
    category: 'diecast',
    categoryLabel: '1:43 Diecast',
    subtitle: 'Officially Licensed · Salsa Red',
    name: 'Jaguar F-Type V8-S (1:43)',
    basePrice: 68,
    compareAtPrice: 88,
    stockNote: 'Collector Video · In Stock',
    media: [
      {
        id: 'ftype-video',
        label: 'Collector Reel',
        type: 'video',
        src: '/assets/aistudio/Jaguar_F-Type_V8-S_1_43___collector_s_showcase_13a66ef5.mp4',
        alt: 'Collector showcase video of Salsa Red 1:43 Jaguar F-Type V8-S diecast convertible',
      },
      {
        id: 'ftype-box',
        label: 'Official Jaguar Box',
        type: 'image',
        src: '/assets/aistudio/15291_9c9767f9.jpg',
        alt: 'Officially licensed red Jaguar 1:43 collector presentation box',
      },
    ],
    variantLabel: 'Packaging',
    colorways: [
      { id: 'salsa-red', name: 'Salsa Red Metallic', dot: '#B91C1C' },
    ],
    variants: [
      { label: 'Retail Window Box', note: 'Original Jaguar sleeve & base', priceDelta: 0 },
      { label: 'Acrylic Case + Base', note: 'Clear dust cover included (+$18)', priceDelta: 18 },
    ],
    specs: [
      { label: 'Scale & License', value: '1:43 scale · Officially licensed Jaguar model' },
      { label: 'Body & Finish', value: 'Die-cast metal in Salsa Red with black wheels' },
      { label: 'Detail', value: 'Open roadster cockpit, Michelin-scripted tires' },
      { label: 'Packaging', value: 'Factory window box + foam transit wrap' },
    ],
  },
  {
    id: 'sneakers-vans-velcro',
    category: 'footwear',
    categoryLabel: 'Shoes & Sneakers',
    subtitle: 'Sky Blue Suede · 3-Strap Velcro',
    name: 'Vans UltraCush 3-Strap Sneakers',
    basePrice: 64,
    compareAtPrice: 85,
    stockNote: 'In Stock · 3 Photos',
    media: [
      {
        id: 'vans-front',
        label: 'Top & Straps',
        type: 'image',
        src: '/assets/aistudio/122149191824736547_3c1c06ee.jpg',
        alt: 'Vans sky blue suede and perforated white leather 3-strap velcro sneakers',
      },
      {
        id: 'vans-sole',
        label: 'Waffle Outsole',
        type: 'image',
        src: '/assets/aistudio/122149191848736547_6768b1ff.jpg',
        alt: 'Blue Vans waffle grip rubber outsole and heel logo plate',
      },
      {
        id: 'vans-insole',
        label: 'Tongue & UltraCush',
        type: 'image',
        src: '/assets/aistudio/122149191812736547_f590e2ac.jpg',
        alt: 'Top-down view of Vans tongue label and UltraCush padded footbed',
      },
    ],
    variantLabel: 'US Size',
    colorways: [
      { id: 'sky-white', name: 'Sky Blue Suede / White', dot: '#6D9DC5' },
    ],
    variants: [
      { label: 'US 8', note: 'EU 41 · True to size', priceDelta: 0 },
      { label: 'US 9', note: 'EU 42 · True to size', priceDelta: 0 },
      { label: 'US 10', note: 'EU 43 · True to size', priceDelta: 0 },
      { label: 'US 11', note: 'EU 44 · True to size', priceDelta: 0 },
    ],
    specs: [
      { label: 'Upper', value: 'Sky blue brushed suede & perforated white leather' },
      { label: 'Closure', value: 'Triple hook-and-loop velcro straps' },
      { label: 'Footbed', value: 'Vans UltraCush cushioned insole & padded collar' },
      { label: 'Outsole', value: 'Signature blue waffle tread rubber sole' },
    ],
  },
  {
    id: 'apparel-carhartt-cap',
    category: 'apparel',
    categoryLabel: 'Caps & Apparel',
    subtitle: 'Carhartt Force Sweatband · Cobalt',
    name: 'Carhartt Force Work Cap',
    basePrice: 24,
    compareAtPrice: 32,
    stockNote: 'In Stock',
    media: [
      {
        id: 'carhartt-front',
        label: 'Front View',
        type: 'image',
        src: '/assets/aistudio/913264551_29241065222211256_1535133178381959003_n_e1580d15.jpg',
        alt: 'Cobalt blue Carhartt Force cap with woven square logo patch and Force visor decal',
      },
    ],
    variantLabel: 'Fit',
    colorways: [
      { id: 'cobalt-blue', name: 'Cobalt Blue', dot: '#1D4ED8' },
    ],
    variants: [
      { label: 'Adjustable OSFA', note: 'Hook-and-loop back strap', priceDelta: 0 },
    ],
    specs: [
      { label: 'Fabric', value: 'FastDry breathable cotton-poly canvas' },
      { label: 'Sweatband', value: 'Carhartt Force wicking & odor-fighting band' },
      { label: 'Crown', value: 'Medium-profile structured front with embroidered patch' },
      { label: 'Condition', value: 'Brand new with original Force visor sticker' },
    ],
  },
  {
    id: 'diecast-autoart-mustang',
    category: 'diecast',
    categoryLabel: '1:18 Diecast',
    subtitle: 'AUTOart Performance · Window Box',
    name: 'AUTOart 1:18 Ford Mustang GT',
    basePrice: 165,
    compareAtPrice: 215,
    stockNote: '2 Colors In Stock',
    media: [
      {
        id: 'mustang-navy',
        label: 'Deep Metallic Blue',
        type: 'image',
        src: '/assets/aistudio/15728__1__df4fad63.jpg',
        alt: 'AUTOart Performance 1:18 Ford Mustang GT in deep metallic blue inside display box',
      },
      {
        id: 'mustang-green',
        label: 'Highland Forest Green',
        type: 'image',
        src: '/assets/aistudio/15733_c67ae322.jpg',
        alt: 'AUTOart Performance 1:18 Ford Mustang GT in highland forest green inside display box',
      },
    ],
    variantLabel: 'Edition',
    colorways: [
      {
        id: 'navy-blue',
        name: 'Deep Metallic Blue',
        dot: '#1E3A5F',
        imageSrc: '/assets/aistudio/15728__1__df4fad63.jpg',
      },
      {
        id: 'forest-green',
        name: 'Highland Forest Green',
        dot: '#214232',
        imageSrc: '/assets/aistudio/15733_c67ae322.jpg',
      },
    ],
    variants: [
      { label: 'Factory AUTOart Box', note: 'Original blue Performance box', priceDelta: 0 },
      { label: 'Acrylic Display Case', note: 'Fits 1:18 scale cleanly (+$28)', priceDelta: 28 },
    ],
    specs: [
      { label: 'Maker & Scale', value: 'AUTOart Performance · 1:18 scale diecast' },
      { label: 'Opening Parts', value: 'Doors, hood, and trunk with detailed V8 bay' },
      { label: 'Wheels', value: '5-spoke alloy rims with grooved disc brakes' },
      { label: 'Condition', value: 'Mint in original AUTOart window box' },
    ],
  },
  {
    id: 'diecast-autoart-veyron',
    category: 'diecast',
    categoryLabel: '1:18 Diecast',
    subtitle: 'AUTOart · Two-Tone Grey & Silver',
    name: 'AUTOart Bugatti Veyron 16.4',
    basePrice: 245,
    compareAtPrice: 310,
    stockNote: 'Collector Grade · 2 Photos',
    media: [
      {
        id: 'veyron-angle-1',
        label: 'Top Quarter View',
        type: 'image',
        src: '/assets/aistudio/15485_5d7733a5.jpg',
        alt: 'AUTOart Bugatti Veyron 16.4 in silver and metallic grey inside blue Bugatti window box',
      },
      {
        id: 'veyron-angle-2',
        label: 'Production Plaque View',
        type: 'image',
        src: '/assets/aistudio/15486_39855d6d.jpg',
        alt: 'AUTOart Bugatti Veyron 16.4 showing beige interior and Bugatti box badge',
      },
    ],
    variantLabel: 'Edition',
    colorways: [
      { id: 'grey-silver', name: 'Metallic Grey / Silver', dot: '#8E9498' },
    ],
    variants: [
      { label: 'Original Blue Box', note: 'Window presentation box', priceDelta: 0 },
      { label: 'Acrylic Display Case', note: 'UV dust shield (+$28)', priceDelta: 28 },
    ],
    specs: [
      { label: 'Maker & Model', value: 'AUTOart · Bugatti Veyron 16.4 Production Model' },
      { label: 'Interior', value: 'Tan/beige leather-tone cabin with alloy console' },
      { label: 'Engine', value: 'Exposed W16 chrome intake plenums' },
      { label: 'Packaging', value: 'Official blue Bugatti oval window box' },
    ],
  },
  {
    id: 'diecast-autoart-jaguar-etype',
    category: 'diecast',
    categoryLabel: '1:43 Diecast',
    subtitle: 'AUTOart · British Racing Green',
    name: 'AUTOart 1:43 Jaguar E-Type',
    basePrice: 54,
    compareAtPrice: 72,
    stockNote: 'In Stock',
    media: [
      {
        id: 'etype-box',
        label: 'Display Box',
        type: 'image',
        src: '/assets/aistudio/890792707_122144151938736547_1299141848655019876_n_1766a737.jpg',
        alt: 'AUTOart 1:43 Jaguar E-Type convertible in British Racing Green with tan interior',
      },
    ],
    variantLabel: 'Condition',
    colorways: [
      { id: 'brg-tan', name: 'British Racing Green / Tan', dot: '#1E462F' },
    ],
    variants: [
      { label: 'Sealed Display Case', note: 'Original AUTOart acrylic box', priceDelta: 0 },
    ],
    specs: [
      { label: 'Maker & Scale', value: 'AUTOart · 1:43 collectible scale' },
      { label: 'Colorway', value: 'British Racing Green with tan roadster seats' },
      { label: 'Trim', value: 'Chrome bumpers, wire-spoke style rims, folded top' },
      { label: 'Case', value: 'Includes clear acrylic display cover & Jaguar backdrop' },
    ],
  },
  {
    id: 'diecast-autoart-jaguar-xkr',
    category: 'diecast',
    categoryLabel: '1:43 Diecast',
    subtitle: 'AUTOart · British Racing Green',
    name: 'AUTOart 1:43 Jaguar XKR Coupe',
    basePrice: 52,
    compareAtPrice: 68,
    stockNote: 'In Stock',
    media: [
      {
        id: 'xkr-box',
        label: 'Display Box',
        type: 'image',
        src: '/assets/aistudio/14988_56ce527d-5e6a-4e17-8cce-2206560fb9d6_8cbabe84.jpg',
        alt: 'AUTOart 1:43 Jaguar XKR Coupe in dark metallic green inside clear display box',
      },
    ],
    variantLabel: 'Condition',
    colorways: [
      { id: 'brg-dark', name: 'Emerald Metallic Green', dot: '#1F3A2C' },
    ],
    variants: [
      { label: 'Sealed Display Case', note: 'Original AUTOart plinth & cover', priceDelta: 0 },
    ],
    specs: [
      { label: 'Maker & Scale', value: 'AUTOart · 1:43 collectible scale' },
      { label: 'Exterior', value: 'Deep metallic green with louvered hood vents' },
      { label: 'Wheels', value: 'Multi-spoke alloy wheels & amber side markers' },
      { label: 'Case', value: 'Mounted on glossy black Jaguar XKR plinth' },
    ],
  },
  {
    id: 'diecast-hw-ff-gt3',
    category: 'diecast',
    categoryLabel: '1:64 Diecast',
    subtitle: 'Hot Wheels Premium · Metal/Metal',
    name: 'Hot Wheels F&F GT3 (4/5)',
    basePrice: 12,
    compareAtPrice: 16,
    stockNote: 'Carded Mint',
    media: [
      {
        id: 'hw-gt3',
        label: 'Carded Front',
        type: 'image',
        src: '/assets/aistudio/853441224_28777872455197204_1322862547775747404_n_927b68ac.jpg',
        alt: 'Hot Wheels Premium Fast and Furious white and burgundy GT3 race car 4 of 5 in blister card',
      },
    ],
    variantLabel: 'Packaging',
    colorways: [
      { id: 'white-burgundy', name: 'White / Crimson Racing', dot: '#881337' },
    ],
    variants: [
      { label: 'Carded Blister', note: 'HNW46 · Metal/Metal chassis', priceDelta: 0 },
      { label: 'With Clamshell Protector', note: 'Clear card protector (+$3)', priceDelta: 3 },
    ],
    specs: [
      { label: 'Series', value: 'Hot Wheels Premium · Fast & Furious (4/5)' },
      { label: 'Construction', value: 'Metal/Metal body & base with Real Riders' },
      { label: 'Casting', value: 'GT3 widebody coupe with rear wing' },
      { label: 'Condition', value: 'Factory sealed blister card' },
    ],
  },
  {
    id: 'diecast-hw-skyline-39',
    category: 'diecast',
    categoryLabel: '1:64 Diecast',
    subtitle: 'Car Culture · Japan Historics 4 (1/5)',
    name: 'Hot Wheels Skyline 2000GT-R #39',
    basePrice: 14,
    compareAtPrice: 20,
    stockNote: 'Carded · Real Riders',
    media: [
      {
        id: 'hw-skyline',
        label: 'Carded Front',
        type: 'image',
        src: '/assets/aistudio/854235962_28777873318530451_5042316091514712706_n_661b3c85.jpg',
        alt: 'Hot Wheels Car Culture Japan Historics 4 blue number 39 Nissan Skyline 1 of 5 carded',
      },
    ],
    variantLabel: 'Packaging',
    colorways: [
      { id: 'racing-blue', name: 'Heritage Blue #39', dot: '#1D6FA5' },
    ],
    variants: [
      { label: 'Carded Blister', note: 'FPY86 · Japan Historics 4', priceDelta: 0 },
      { label: 'With Clamshell Protector', note: 'Clear card protector (+$3)', priceDelta: 3 },
    ],
    specs: [
      { label: 'Series', value: 'Hot Wheels Car Culture · Japan Historics 4 (1/5)' },
      { label: 'Construction', value: 'Metal/Metal with Real Riders rubber tires' },
      { label: 'Livery', value: 'Classic #39 racing roundels & black 8-spoke rims' },
      { label: 'Condition', value: 'Unopened blister package' },
    ],
  },
  {
    id: 'diecast-hw-motu-van',
    category: 'diecast',
    categoryLabel: '1:64 Diecast',
    subtitle: 'Pop Culture · Real Riders',
    name: 'Hot Wheels Masters of the Universe Van',
    basePrice: 11,
    compareAtPrice: 15,
    stockNote: 'Carded Mint',
    media: [
      {
        id: 'hw-motu',
        label: 'Carded Front',
        type: 'image',
        src: '/assets/aistudio/856630299_28777871688530614_6415217214302311725_n_aeb74c40.jpg',
        alt: 'Hot Wheels Premium Pop Culture Masters of the Universe green and purple van in blister pack',
      },
    ],
    variantLabel: 'Packaging',
    colorways: [
      { id: 'neon-purple', name: 'Lime / Skeletor Violet', dot: '#6D28D9' },
    ],
    variants: [
      { label: 'Carded Blister', note: 'HXD63 · Metal/Metal', priceDelta: 0 },
      { label: 'With Clamshell Protector', note: 'Clear card protector (+$3)', priceDelta: 3 },
    ],
    specs: [
      { label: 'Series', value: 'Hot Wheels Premium · Pop Culture' },
      { label: 'Construction', value: 'Metal/Metal body & base with Real Riders' },
      { label: 'Artwork', value: 'Full side-panel He-Man & Skeletor mural' },
      { label: 'Condition', value: 'Factory sealed collector card' },
    ],
  },
  {
    id: 'apparel-boxy-overshirt',
    category: 'apparel',
    categoryLabel: 'Caps & Apparel',
    subtitle: '420 gsm Brushed Cotton Twill',
    name: 'Heavyweight Boxy Overshirt',
    basePrice: 58,
    compareAtPrice: 82,
    stockNote: 'In Stock',
    media: [
      {
        id: 'overshirt-front',
        label: 'Front View',
        type: 'image',
        src: shirtOvershirtImg,
        alt: 'Heavyweight olive-sage cotton twill overshirt on minimalist matte black hanger',
      },
    ],
    variantLabel: 'Size',
    colorways: [
      { id: 'sage', name: 'Mineral Sage', dot: '#5B6753' },
      { id: 'slate', name: 'Charcoal Slate', dot: '#2C3130' },
    ],
    variants: [
      { label: 'S', note: 'Chest 42" · Relaxed', priceDelta: 0 },
      { label: 'M', note: 'Chest 44" · Relaxed', priceDelta: 0 },
      { label: 'L', note: 'Chest 46" · Relaxed', priceDelta: 0 },
      { label: 'XL', note: 'Chest 48" · Relaxed', priceDelta: 0 },
    ],
    specs: [
      { label: 'Fabric', value: '420 gsm organic cotton cavalry twill' },
      { label: 'Hardware', value: 'Matte corozo buttons & dual chest pockets' },
      { label: 'Cut', value: 'Boxy dropped-shoulder layering fit' },
      { label: 'Care', value: 'Cold gentle wash, hang dry' },
    ],
  },
  {
    id: 'apparel-twill-pants',
    category: 'apparel',
    categoryLabel: 'Caps & Apparel',
    subtitle: 'Double-Pleat Relaxed Taper',
    name: 'Tailored Twill Work Pants',
    basePrice: 62,
    compareAtPrice: 88,
    stockNote: 'In Stock',
    media: [
      {
        id: 'pants-front',
        label: 'Flat Lay',
        type: 'image',
        src: pantsTwillImg,
        alt: 'Tailored relaxed pleated charcoal-slate cotton twill trousers',
      },
    ],
    variantLabel: 'Waist',
    colorways: [
      { id: 'charcoal', name: 'Basalt Charcoal', dot: '#393E40' },
      { id: 'olive', name: 'Field Olive', dot: '#505B49' },
    ],
    variants: [
      { label: '30', note: '30" waist · 30.5" inseam', priceDelta: 0 },
      { label: '32', note: '32" waist · 31.5" inseam', priceDelta: 0 },
      { label: '34', note: '34" waist · 32" inseam', priceDelta: 0 },
      { label: '36', note: '36" waist · 32" inseam', priceDelta: 0 },
    ],
    specs: [
      { label: 'Fabric', value: '340 gsm compact-weave cotton twill' },
      { label: 'Architecture', value: 'Twin front pleats & reinforced utility pockets' },
      { label: 'Closure', value: 'Heavy metal zip & horn button' },
      { label: 'Silhouette', value: 'Relaxed thigh with clean 8" leg opening' },
    ],
  },
];

export const CUSTOMER_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Marco Reyes',
    role: 'Scale Diecast Collector · San Diego',
    productPurchased: 'AUTOart 1:18 Bugatti Veyron + Mustang GT',
    rating: '5.0',
    quote:
      'Both AUTOart boxes arrived wrapped in thick bubble padding inside a rigid outer carton. Mint paint, untouched window seals, and well below hobby-shop prices.',
    outcome: 'Mint box seals · $115 saved vs retail',
  },
  {
    id: 'rev-2',
    author: 'Jalen Ortiz',
    role: 'Sneaker & Streetwear Buyer · Austin',
    productPurchased: 'Vans 3-Strap Sneakers + Carhartt Force Cap',
    rating: '4.9',
    quote:
      'The sky-blue suede Vans looked even cleaner in hand than the photos, with crisp waffle soles and UltraCush comfort right out of the parcel.',
    outcome: 'True-to-size fit · Same-week delivery',
  },
  {
    id: 'rev-3',
    author: 'Kenji Watanabe',
    role: 'Hot Wheels & 1:43 Collector · Seattle',
    productPurchased: 'Jaguar F-Type 1:43 + Japan Historics Skyline',
    rating: '5.0',
    quote:
      'Loved being able to watch the F-Type collector reel before ordering. Carded Hot Wheels Premiums came completely unbent with sharp corners.',
    outcome: 'Unbent J-hooks · Zero shelf wear',
  },
];

export const FREE_SHIPPING_THRESHOLD = 95;

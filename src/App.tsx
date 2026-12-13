import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import Lenis from 'lenis';
import { initHeroCanvas } from './webgl/heroCanvas';
import { ResilientImage } from './components/ResilientImage';
import {
  BRAND_LOGO_SRC,
  CATEGORY_TABS,
  CUSTOMER_REVIEWS,
  FREE_SHIPPING_THRESHOLD,
  STORE_PRODUCTS,
  type CategoryId,
  type StoreProduct,
} from './data/product';

interface BagItem {
  key: string;
  productId: string;
  title: string;
  categoryLabel: string;
  colorwayName: string;
  variantLabel: string;
  unitPrice: number;
  qty: number;
  imageSrc: string;
}

type SortOrder = 'featured' | 'price-asc' | 'price-desc';
type DrawerStep = 'bag' | 'checkout' | 'confirmed';
type PaymentMethod = 'card' | 'cod';

interface ConfirmedReceipt {
  orderNumber: string;
  customerName: string;
  address: string;
  paymentMethod: PaymentMethod;
  total: number;
  items: BagItem[];
}

const HERO_SPOTLIGHT_IDS = [
  'diecast-jaguar-ftype-v8s',
  'sneakers-vans-velcro',
  'apparel-carhartt-cap',
];

function getProductThumbSrc(product: StoreProduct, colorwayImage?: string): string {
  if (colorwayImage) return colorwayImage;
  const firstImg = product.media.find((m) => m.type === 'image');
  return firstImg ? firstImg.src : product.media[0].src;
}

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('light');
  const [heroSpotlightId, setHeroSpotlightId] = useState<string>(
    HERO_SPOTLIGHT_IDS[0]
  );
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('featured');

  const [selectedProductId, setSelectedProductId] = useState<string>(
    STORE_PRODUCTS[0].id
  );
  const [selectedColorIdx, setSelectedColorIdx] = useState<number>(0);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState<number>(0);
  const [selectedMediaIdx, setSelectedMediaIdx] = useState<number>(0);
  const [configQty, setConfigQty] = useState<number>(1);

  const [bag, setBag] = useState<BagItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [drawerStep, setDrawerStep] = useState<DrawerStep>('bag');
  const [promoInput, setPromoInput] = useState<string>('');
  const [promoApplied, setPromoApplied] = useState<boolean>(false);
  const [promoError, setPromoError] = useState<string>('');

  const [customerName, setCustomerName] = useState<string>('');
  const [customerEmail, setCustomerEmail] = useState<string>('');
  const [shippingAddress, setShippingAddress] = useState<string>('');
  const [postalCode, setPostalCode] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [formError, setFormError] = useState<string>('');
  const [receipt, setReceipt] = useState<ConfirmedReceipt | null>(null);

  const heroCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const heroStageRef = useRef<HTMLDivElement | null>(null);
  const tiltWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const cleanupHeroGl = initHeroCanvas(heroCanvasRef.current);

    let lenis: InstanceType<typeof Lenis> | null = null;
    let lenisTicker: ((time: number) => void) | null = null;
    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 0.95,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenisTicker = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(lenisTicker);
      gsap.ticker.lagSmoothing(0);
    }

    let targetRotX = 0;
    let targetRotY = 0;
    let curRotX = 0;
    let curRotY = 0;
    let velX = 0;
    let velY = 0;
    let tiltTicker: (() => void) | null = null;

    const heroStage = heroStageRef.current;
    const onHeroMove = (e: PointerEvent) => {
      if (!heroStage) return;
      const rect = heroStage.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetRotY = nx * 6;
      targetRotX = -ny * 4;
    };
    const onHeroLeave = () => {
      targetRotX = 0;
      targetRotY = 0;
    };

    if (heroStage && tiltWrapRef.current && !prefersReduced) {
      heroStage.addEventListener('pointermove', onHeroMove);
      heroStage.addEventListener('pointerleave', onHeroLeave);
      tiltTicker = () => {
        const ax = (targetRotX - curRotX) * 0.08;
        const ay = (targetRotY - curRotY) * 0.08;
        velX = (velX + ax) * 0.82;
        velY = (velY + ay) * 0.82;
        curRotX += velX;
        curRotY += velY;
        if (tiltWrapRef.current) {
          tiltWrapRef.current.style.transform = `rotateX(${curRotX.toFixed(2)}deg) rotateY(${curRotY.toFixed(2)}deg)`;
        }
      };
      gsap.ticker.add(tiltTicker);
    }

    return () => {
      cleanupHeroGl();
      if (tiltTicker) gsap.ticker.remove(tiltTicker);
      if (lenisTicker) gsap.ticker.remove(lenisTicker);
      lenis?.destroy();
      heroStage?.removeEventListener('pointermove', onHeroMove);
      heroStage?.removeEventListener('pointerleave', onHeroLeave);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && drawerOpen) {
        setDrawerOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const heroSpotlightProduct =
    STORE_PRODUCTS.find((p) => p.id === heroSpotlightId) ?? STORE_PRODUCTS[0];
  const heroPrimaryMedia = heroSpotlightProduct.media[0];

  const activeProduct: StoreProduct =
    STORE_PRODUCTS.find((p) => p.id === selectedProductId) ?? STORE_PRODUCTS[0];

  const safeColorIdx = Math.min(
    selectedColorIdx,
    activeProduct.colorways.length - 1
  );
  const safeVariantIdx = Math.min(
    selectedVariantIdx,
    activeProduct.variants.length - 1
  );
  const safeMediaIdx = Math.min(
    selectedMediaIdx,
    activeProduct.media.length - 1
  );
  const activeColorway = activeProduct.colorways[safeColorIdx];
  const activeVariant = activeProduct.variants[safeVariantIdx];
  const activeMedia = activeProduct.media[safeMediaIdx];
  const activeUnitPrice = activeProduct.basePrice + activeVariant.priceDelta;
  const activeLineTotal = activeUnitPrice * configQty;

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const base = STORE_PRODUCTS.filter((p) => {
      const matchesCat =
        activeCategory === 'all' || p.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q)
      );
    });
    if (sortOrder === 'price-asc') {
      return [...base].sort((a, b) => a.basePrice - b.basePrice);
    }
    if (sortOrder === 'price-desc') {
      return [...base].sort((a, b) => b.basePrice - a.basePrice);
    }
    return base;
  }, [activeCategory, searchQuery, sortOrder]);

  const openProductInConfigurator = (productId: string) => {
    const target = STORE_PRODUCTS.find((p) => p.id === productId);
    if (!target) return;
    setSelectedProductId(productId);
    setSelectedColorIdx(0);
    setSelectedVariantIdx(0);
    setSelectedMediaIdx(0);
    setConfigQty(1);
    document.getElementById('configure')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNavCategory = (cat: CategoryId) => {
    setActiveCategory(cat);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  const addItemToBag = (
    product: StoreProduct,
    colorwayName: string,
    variantLabel: string,
    unitPrice: number,
    qty: number,
    thumbSrc: string,
    jumpToCheckout = false
  ) => {
    const key = `${product.id}-${colorwayName}-${variantLabel}`;
    setBag((prev) => {
      const next = [...prev];
      const idx = next.findIndex((item) => item.key === key);
      if (idx >= 0) {
        next[idx] = { ...next[idx], qty: next[idx].qty + qty };
      } else {
        next.push({
          key,
          productId: product.id,
          title: product.name,
          categoryLabel: product.categoryLabel,
          colorwayName,
          variantLabel,
          unitPrice,
          qty,
          imageSrc: thumbSrc,
        });
      }
      return next;
    });
    setDrawerStep(jumpToCheckout ? 'checkout' : 'bag');
    setFormError('');
    setDrawerOpen(true);
  };

  const quickAddProduct = (product: StoreProduct) => {
    const defaultColor = product.colorways[0];
    const defaultVariant = product.variants[0];
    addItemToBag(
      product,
      defaultColor.name,
      defaultVariant.label,
      product.basePrice + defaultVariant.priceDelta,
      1,
      getProductThumbSrc(product, defaultColor.imageSrc),
      false
    );
  };

  const updateBagQty = (idx: number, delta: number) => {
    setBag((prev) => {
      const next = [...prev];
      const updatedQty = next[idx].qty + delta;
      if (updatedQty <= 0) {
        next.splice(idx, 1);
      } else {
        next[idx] = { ...next[idx], qty: updatedQty };
      }
      return next;
    });
  };

  const removeBagItem = (idx: number) => {
    setBag((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      setPromoError('Enter a code (try YOLO10).');
      return;
    }
    if (code === 'YOLO10' || code === 'COLLECTOR10') {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoApplied(false);
      setPromoError('Code not recognized. Try YOLO10 for 10% off.');
    }
  };

  const subtotal = bag.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const promoDiscount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const afterDiscount = Math.max(0, subtotal - promoDiscount);
  const freeShippingRemaining = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - afterDiscount
  );
  const shippingCost =
    bag.length === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : 9;
  const orderTotal = afterDiscount + shippingCost;
  const totalQty = bag.reduce((sum, item) => sum + item.qty, 0);
  const shippingProgress = Math.min(
    1,
    afterDiscount / FREE_SHIPPING_THRESHOLD
  );

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !customerName.trim() ||
      !customerEmail.trim() ||
      !shippingAddress.trim() ||
      !postalCode.trim()
    ) {
      setFormError('Please fill in all delivery fields to place your order.');
      return;
    }
    setFormError('');
    const orderNumber = String(Math.floor(4100 + Math.random() * 5800));
    setReceipt({
      orderNumber,
      customerName: customerName.trim(),
      address: `${shippingAddress.trim()}, ${postalCode.trim()}`,
      paymentMethod,
      total: orderTotal,
      items: [...bag],
    });
    setBag([]);
    setPromoApplied(false);
    setPromoInput('');
    setDrawerStep('confirmed');
  };

  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />

      {/* Top Bar Contract: Zone 1 Brand — Zone 2 Nav Links — Zone 3 Primary Bag Action */}
      <header className="site-header" id="site-header">
        <div className="container header-inner">
          <a
            href="#hero"
            className="brand-lockup"
            aria-label="Yolo's Dress For Less Online Shop Home"
          >
            <img
              src={BRAND_LOGO_SRC}
              alt="Yolo's Dress For Less emblem"
              className="brand-logo-img"
              width={36}
              height={36}
            />
            <span className="brand-wordmark">Yolo&apos;s Dress For Less</span>
          </a>

          <nav className="header-nav" aria-label="Store categories">
            <button
              type="button"
              className="nav-link"
              onClick={() => handleNavCategory('all')}
            >
              All Stock
            </button>
            <button
              type="button"
              className="nav-link"
              onClick={() => handleNavCategory('apparel')}
            >
              Apparel &amp; Caps
            </button>
            <button
              type="button"
              className="nav-link"
              onClick={() => handleNavCategory('footwear')}
            >
              Sneakers
            </button>
            <button
              type="button"
              className="nav-link"
              onClick={() => handleNavCategory('diecast')}
            >
              Diecast Cars
            </button>
            <a href="#reviews" className="nav-link">
              Reviews
            </a>
          </nav>

          <div className="header-action">
            <button
              type="button"
              className="bag-header-btn"
              id="bag-trigger"
              aria-label={`Open shopping bag (${totalQty} items)`}
              onClick={() => {
                setDrawerStep('bag');
                setDrawerOpen(true);
              }}
            >
              <span>Bag</span>
              <span className="bag-count-inline tabular-nums" id="bag-count">
                ({totalQty})
              </span>
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* SECTION 1: Storefront Split Hero */}
        <section id="hero" className="hero">
          <canvas
            ref={heroCanvasRef}
            id="hero-gl-canvas"
            className="hero-canvas"
            aria-hidden="true"
          />

          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="hero-brand-lockup">
                <img
                  src={BRAND_LOGO_SRC}
                  alt="Yolo's Dress For Less refined crest"
                  className="hero-logo-crest"
                  width={72}
                  height={72}
                />
                <p className="hero-meta-line">
                  <span>Shirts, Pants &amp; Caps</span>
                  <span aria-hidden="true">·</span>
                  <span>Vans Sneakers</span>
                  <span aria-hidden="true">·</span>
                  <span>AUTOart &amp; Hot Wheels Diecast</span>
                </p>
              </div>

              <h1 className="hero-title">Dressed sharp. Priced for less.</h1>

              <p className="hero-sub">
                Yolo&apos;s Dress For Less Online Shop pairs Carhartt headwear,
                heavyweight shirts &amp; pants, and sky-blue suede Vans sneakers
                with collector-grade AUTOart 1:18, 1:43, and Hot Wheels Premium
                diecast models.
              </p>

              <div className="hero-actions">
                <a href="#catalog" className="btn btn-primary">
                  Shop All 12 Releases
                </a>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => openProductInConfigurator(heroSpotlightProduct.id)}
                >
                  Inspect {heroSpotlightProduct.name}
                </button>
              </div>

              <p className="hero-trust-line">
                <span>Free shipping over ${FREE_SHIPPING_THRESHOLD}</span>
                <span aria-hidden="true">·</span>
                <span>Mint window-box &amp; clamshell packing</span>
                <span aria-hidden="true">·</span>
                <span>Code YOLO10 for 10% off</span>
              </p>
            </div>

            <div className="hero-stage" ref={heroStageRef} id="hero-stage">
              <div className="hero-card-tilt" ref={tiltWrapRef}>
                <div className="hero-spotlight-frame">
                  {heroPrimaryMedia.type === 'video' ? (
                    <video
                      key={heroPrimaryMedia.src}
                      src={heroPrimaryMedia.src}
                      className="hero-spotlight-video"
                      autoPlay
                      muted
                      loop
                      playsInline
                      controls
                      aria-label={heroPrimaryMedia.alt}
                    />
                  ) : (
                    <ResilientImage
                      src={heroPrimaryMedia.src}
                      alt={heroPrimaryMedia.alt}
                      className="hero-spotlight-img"
                      fallbackLabel={heroSpotlightProduct.name}
                    />
                  )}
                </div>
                <div className="hero-spotlight-caption">
                  <div>
                    <p className="hero-spot-kicker">
                      {heroSpotlightProduct.categoryLabel} ·{' '}
                      {heroSpotlightProduct.subtitle}
                    </p>
                    <h2 className="hero-spot-title">
                      {heroSpotlightProduct.name}
                    </h2>
                  </div>
                  <div className="hero-spot-pricing">
                    {heroSpotlightProduct.compareAtPrice && (
                      <span className="hero-spot-compare tabular-nums">
                        ${heroSpotlightProduct.compareAtPrice}
                      </span>
                    )}
                    <span className="hero-spot-price tabular-nums">
                      ${heroSpotlightProduct.basePrice}
                    </span>
                  </div>
                </div>
              </div>

              <div
                className="hero-swatches"
                role="tablist"
                aria-label="Featured stock highlights"
              >
                {HERO_SPOTLIGHT_IDS.map((pid) => {
                  const prod = STORE_PRODUCTS.find((p) => p.id === pid);
                  if (!prod) return null;
                  const isActive = heroSpotlightId === pid;
                  return (
                    <button
                      key={pid}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`swatch-btn${isActive ? ' is-active' : ''}`}
                      onClick={() => setHeroSpotlightId(pid)}
                    >
                      <span className="swatch-label">{prod.categoryLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Curated Collection Grid */}
        <section id="catalog" className="catalog-section">
          <div className="container">
            <div className="catalog-header">
              <div>
                <p className="section-kicker">
                  <span className="tabular-nums">
                    {STORE_PRODUCTS.length} Items In Stock
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Direct Studio &amp; Collector Pricing</span>
                </p>
                <h2 className="section-title">Shop by Category</h2>
              </div>

              <div className="catalog-controls">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Vans, Carhartt, AUTOart, Hot Wheels..."
                  className="catalog-search-input"
                  aria-label="Search store catalog"
                />

                <div
                  className="filter-tabs"
                  role="tablist"
                  aria-label="Filter products by category"
                >
                  {CATEGORY_TABS.map((tab) => {
                    const isActive = activeCategory === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className={`filter-tab-btn${
                          isActive ? ' is-active' : ''
                        }`}
                        onClick={() => setActiveCategory(tab.id)}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <label className="sort-select-wrap">
                  <span className="sr-only">Sort products</span>
                  <select
                    className="sort-select"
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                    aria-label="Sort products"
                  >
                    <option value="featured">Sort: Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </label>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="catalog-empty">
                <p>No items matched “{searchQuery}”.</p>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('all');
                  }}
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="product-grid">
                {filteredProducts.map((product) => {
                  const thumbSrc = getProductThumbSrc(product);
                  const firstIsVideo = product.media[0].type === 'video';
                  return (
                    <article key={product.id} className="product-card">
                      <button
                        type="button"
                        className="product-card-media"
                        aria-label={`Inspect ${product.name}`}
                        onClick={() => openProductInConfigurator(product.id)}
                      >
                        {firstIsVideo ? (
                          <video
                            src={product.media[0].src}
                            className="product-card-media-el"
                            autoPlay
                            muted
                            loop
                            playsInline
                            aria-label={product.media[0].alt}
                          />
                        ) : (
                          <ResilientImage
                            src={thumbSrc}
                            alt={product.media[0].alt}
                            className="product-card-media-el"
                            fallbackLabel={product.name}
                          />
                        )}
                      </button>

                      <div className="product-card-body">
                        <div className="product-card-meta">
                          <span>{product.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span>{product.stockNote}</span>
                        </div>

                        <div className="product-card-title-row">
                          <h3 className="product-card-title">{product.name}</h3>
                          <div className="product-card-price-stack">
                            {product.compareAtPrice && (
                              <span className="product-card-compare tabular-nums">
                                ${product.compareAtPrice}
                              </span>
                            )}
                            <span className="product-card-price tabular-nums">
                              ${product.basePrice}
                            </span>
                          </div>
                        </div>

                        <p className="product-card-sub">{product.subtitle}</p>

                        <div className="product-card-swatches">
                          {product.colorways.map((cw) => (
                            <span
                              key={cw.id}
                              className="mini-dot"
                              title={cw.name}
                              style={{ background: cw.dot }}
                            />
                          ))}
                          <span className="product-card-variants">
                            {product.colorways.length}{' '}
                            {product.colorways.length === 1
                              ? 'finish'
                              : 'finishes'}{' '}
                            · {product.variants.length}{' '}
                            {product.category === 'diecast'
                              ? product.variants.length === 1
                                ? 'edition'
                                : 'editions'
                              : product.variants.length === 1
                                ? 'fit'
                                : 'sizes'}
                          </span>
                        </div>

                        <div className="product-card-actions">
                          <button
                            type="button"
                            className="btn btn-primary btn-sm card-action-btn"
                            onClick={() => quickAddProduct(product)}
                          >
                            Quick Add
                          </button>
                          <button
                            type="button"
                            className="btn btn-ghost btn-sm card-action-btn"
                            onClick={() => openProductInConfigurator(product.id)}
                          >
                            Inspect Item
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* SECTION 3: Contiguous Purchase Studio (PDP Configurator + Multi-Angle/Video Viewer) */}
        <section id="configure" className="order-section">
          <div className="container">
            <div className="configure-switcher-bar">
              <span className="configure-switcher-label">Inspect Stock</span>
              <div
                className="configure-switcher-list"
                role="tablist"
                aria-label="Select product to inspect"
              >
                {STORE_PRODUCTS.map((prod) => (
                  <button
                    key={prod.id}
                    type="button"
                    role="tab"
                    aria-selected={prod.id === activeProduct.id}
                    className={`configure-pill-tab${
                      prod.id === activeProduct.id ? ' is-active' : ''
                    }`}
                    onClick={() => openProductInConfigurator(prod.id)}
                  >
                    {prod.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="order-grid">
              <div className="order-gallery-col">
                <div className="order-preview" id="order-preview">
                  {activeMedia.type === 'video' ? (
                    <video
                      key={activeMedia.src}
                      src={activeMedia.src}
                      className="order-media-el"
                      controls
                      autoPlay
                      loop
                      muted
                      playsInline
                      aria-label={activeMedia.alt}
                    />
                  ) : (
                    <ResilientImage
                      src={activeMedia.src}
                      alt={activeMedia.alt}
                      className="order-media-el"
                      fallbackLabel={activeProduct.name}
                    />
                  )}
                </div>

                {activeProduct.media.length > 1 && (
                  <div
                    className="order-thumbs"
                    role="tablist"
                    aria-label="Product angles and video"
                  >
                    {activeProduct.media.map((m, idx) => (
                      <button
                        key={m.id}
                        type="button"
                        role="tab"
                        aria-selected={safeMediaIdx === idx}
                        className={`order-thumb-btn${
                          safeMediaIdx === idx ? ' is-active' : ''
                        }`}
                        onClick={() => setSelectedMediaIdx(idx)}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                )}

                <div className="order-preview-caption">
                  <span>{activeProduct.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProduct.subtitle}</span>
                </div>
              </div>

              <div className="order-panel">
                <p className="stock-line">
                  <span>{activeProduct.stockNote}</span>
                  <span aria-hidden="true">·</span>
                  <span>Ships within 24 hours</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {activeProduct.category === 'diecast'
                      ? 'Foam-padded collector transit'
                      : '30-day size exchanges'}
                  </span>
                </p>

                <h2 className="section-title">{activeProduct.name}</h2>

                <div className="order-price-row">
                  <span className="order-price tabular-nums" id="order-price">
                    ${activeLineTotal}
                  </span>
                  {activeProduct.compareAtPrice && (
                    <span className="order-compare-price tabular-nums">
                      ${activeProduct.compareAtPrice * configQty}
                    </span>
                  )}
                  {configQty > 1 && (
                    <span className="order-unit-note tabular-nums">
                      (${activeUnitPrice} each × {configQty})
                    </span>
                  )}
                </div>

                <div className="config-group">
                  <div className="config-header-row">
                    <span className="config-label">Finish / Colorway</span>
                    <span className="config-selected-val">
                      {activeColorway.name}
                    </span>
                  </div>
                  <div className="option-row">
                    {activeProduct.colorways.map((cw, idx) => (
                      <button
                        key={cw.id}
                        type="button"
                        className={`option-btn${
                          safeColorIdx === idx ? ' is-active' : ''
                        }`}
                        onClick={() => {
                          setSelectedColorIdx(idx);
                          if (cw.imageSrc) {
                            const matchedMediaIdx = activeProduct.media.findIndex(
                              (m) => m.src === cw.imageSrc
                            );
                            if (matchedMediaIdx >= 0) {
                              setSelectedMediaIdx(matchedMediaIdx);
                            }
                          }
                        }}
                      >
                        <span
                          className="dot"
                          style={{ background: cw.dot }}
                        />
                        <span>{cw.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="config-group">
                  <div className="config-header-row">
                    <span className="config-label">
                      {activeProduct.variantLabel}
                    </span>
                    <span className="config-selected-val">
                      {activeVariant.note}
                    </span>
                  </div>
                  <div className="option-row">
                    {activeProduct.variants.map((variant, idx) => (
                      <button
                        key={variant.label}
                        type="button"
                        className={`option-btn tabular-nums${
                          safeVariantIdx === idx ? ' is-active' : ''
                        }`}
                        onClick={() => setSelectedVariantIdx(idx)}
                      >
                        {variant.label}
                        {variant.priceDelta > 0
                          ? ` (+$${variant.priceDelta})`
                          : ''}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="config-group">
                  <div className="config-header-row">
                    <span className="config-label">Quantity</span>
                    <span className="config-selected-val">
                      Free shipping over ${FREE_SHIPPING_THRESHOLD}
                    </span>
                  </div>
                  <div className="qty-stepper-box">
                    <button
                      type="button"
                      className="qty-btn"
                      aria-label="Decrease quantity"
                      onClick={() => setConfigQty((q) => Math.max(1, q - 1))}
                    >
                      -
                    </button>
                    <span className="bag-qty tabular-nums">{configQty}</span>
                    <button
                      type="button"
                      className="qty-btn"
                      aria-label="Increase quantity"
                      onClick={() => setConfigQty((q) => Math.min(10, q + 1))}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="order-cta-stack">
                  <button
                    type="button"
                    className="btn btn-primary btn-full"
                    id="add-to-bag-btn"
                    onClick={() =>
                      addItemToBag(
                        activeProduct,
                        activeColorway.name,
                        activeVariant.label,
                        activeUnitPrice,
                        configQty,
                        getProductThumbSrc(activeProduct, activeColorway.imageSrc),
                        false
                      )
                    }
                  >
                    <span className="tabular-nums">
                      Add to Bag — ${activeLineTotal}
                    </span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-full"
                    onClick={() =>
                      addItemToBag(
                        activeProduct,
                        activeColorway.name,
                        activeVariant.label,
                        activeUnitPrice,
                        configQty,
                        getProductThumbSrc(activeProduct, activeColorway.imageSrc),
                        true
                      )
                    }
                  >
                    Buy Now with Express Checkout
                  </button>
                </div>

                <div className="spec-list">
                  {activeProduct.specs.map((spec) => (
                    <div key={spec.label} className="spec-row">
                      <span className="spec-key">{spec.label}</span>
                      <span className="spec-val">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: Verified Customer & Collector Reviews */}
        <section id="reviews" className="reviews-section">
          <div className="container">
            <div className="reviews-header">
              <div>
                <p className="reviews-kicker">
                  <span>4.9 / 5.0 average</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">890 verified buyers</span>
                  <span aria-hidden="true">·</span>
                  <span>Apparel, Sneakers &amp; Diecast</span>
                </p>
                <h2 className="section-title">Real stock. Zero middlemen.</h2>
              </div>
              <a href="#catalog" className="btn btn-ghost">
                Back to Catalog
              </a>
            </div>

            <div className="reviews-grid">
              {CUSTOMER_REVIEWS.map((review) => (
                <article key={review.id} className="review-card">
                  <div className="review-meta-top">
                    <span className="review-rating tabular-nums">
                      {review.rating} / 5.0
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{review.productPurchased}</span>
                  </div>
                  <blockquote className="review-quote">
                    “{review.quote}”
                  </blockquote>
                  <div className="review-footer">
                    <div>
                      <div className="review-author">{review.author}</div>
                      <div className="review-role">{review.role}</div>
                    </div>
                    <span className="review-outcome">{review.outcome}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-left">
            <img
              src={BRAND_LOGO_SRC}
              alt="Yolo's Dress For Less logo"
              className="footer-logo-img"
              width={32}
              height={32}
            />
            <span className="footer-brand">Yolo&apos;s Dress For Less Online Shop</span>
            <span aria-hidden="true">·</span>
            <span>Shirts, Pants, Sneakers &amp; Diecast Cars</span>
          </div>

          <div className="footer-right">
            <button
              type="button"
              className="footer-theme-btn"
              id="theme-toggle"
              aria-label="Toggle light or dark appearance"
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            >
              {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
            </button>
            <span aria-hidden="true">·</span>
            <span className="footer-copy">© 2026 Yolo&apos;s Dress For Less</span>
          </div>
        </div>
      </footer>

      {/* Slide-Over Shopping Bag & Checkout Drawer */}
      <div
        className="drawer-backdrop"
        id="drawer-backdrop"
        hidden={!drawerOpen}
        onClick={() => setDrawerOpen(false)}
      />
      <aside
        className="bag-drawer"
        id="bag-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        hidden={!drawerOpen}
      >
        <div className="drawer-header">
          <h2 id="drawer-title" className="drawer-title">
            {drawerStep === 'bag' && 'Your Bag'}
            {drawerStep === 'checkout' && 'Checkout'}
            {drawerStep === 'confirmed' && 'Order Receipt'}
          </h2>
          <button
            type="button"
            className="icon-btn"
            id="drawer-close"
            aria-label="Close bag"
            onClick={() => setDrawerOpen(false)}
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 256 256"
              fill="none"
              aria-hidden="true"
            >
              <line
                x1="200"
                y1="56"
                x2="56"
                y2="200"
                stroke="currentColor"
                strokeWidth="20"
                strokeLinecap="round"
              />
              <line
                x1="200"
                y1="200"
                x2="56"
                y2="56"
                stroke="currentColor"
                strokeWidth="20"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {drawerStep !== 'confirmed' && bag.length > 0 && (
          <div className="shipping-progress-wrap">
            <p className="shipping-progress-text">
              {freeShippingRemaining === 0
                ? 'Unlocked: Free insured express shipping'
                : `Add $${freeShippingRemaining} more for free express shipping`}
            </p>
            <div className="shipping-track" aria-hidden="true">
              <div
                className="shipping-fill"
                style={{ transform: `scaleX(${shippingProgress})` }}
              />
            </div>
          </div>
        )}

        <div className="drawer-body" id="drawer-body">
          {drawerStep === 'confirmed' && receipt ? (
            <div className="receipt-panel">
              <p className="receipt-kicker">
                Order #{receipt.orderNumber} Confirmed — Preparing Shipment
              </p>
              <h3 className="receipt-heading">
                Thank you, {receipt.customerName}.
              </h3>
              <p className="receipt-sub">
                Dispatching to {receipt.address} ·{' '}
                {receipt.paymentMethod === 'cod'
                  ? 'Cash on Delivery'
                  : 'Card Paid'}
              </p>

              <div className="receipt-items">
                {receipt.items.map((item) => (
                  <div key={item.key} className="receipt-line">
                    <span>
                      {item.qty}× {item.title} ({item.colorwayName} ·{' '}
                      {item.variantLabel})
                    </span>
                    <span className="tabular-nums">
                      ${item.unitPrice * item.qty}
                    </span>
                  </div>
                ))}
              </div>

              <div className="receipt-total-row">
                <span>Total</span>
                <span className="tabular-nums">${receipt.total}</span>
              </div>

              <button
                type="button"
                className="btn btn-primary btn-full"
                onClick={() => {
                  setDrawerOpen(false);
                  setDrawerStep('bag');
                }}
              >
                Continue Shopping
              </button>
            </div>
          ) : bag.length === 0 ? (
            <div className="drawer-empty" id="drawer-empty">
              <p>Your bag is currently empty.</p>
              <a
                href="#catalog"
                className="btn btn-primary btn-sm"
                id="drawer-empty-cta"
                onClick={() => setDrawerOpen(false)}
              >
                Browse Catalog
              </a>
            </div>
          ) : drawerStep === 'bag' ? (
            <div className="drawer-items" id="drawer-items">
              {bag.map((item, idx) => (
                <div key={item.key} className="bag-item">
                  <ResilientImage
                    src={item.imageSrc}
                    alt={item.title}
                    className="bag-item-thumb"
                    fallbackLabel={item.title}
                  />
                  <div className="bag-item-info">
                    <div className="bag-item-top">
                      <div className="bag-item-name">{item.title}</div>
                      <span className="bag-item-price tabular-nums">
                        ${item.unitPrice * item.qty}
                      </span>
                    </div>
                    <div className="bag-item-meta">
                      {item.colorwayName} · {item.variantLabel}
                    </div>
                    <div className="bag-qty-row">
                      <button
                        type="button"
                        className="qty-btn"
                        aria-label="Decrease quantity"
                        onClick={() => updateBagQty(idx, -1)}
                      >
                        -
                      </button>
                      <span className="bag-qty tabular-nums">{item.qty}</span>
                      <button
                        type="button"
                        className="qty-btn"
                        aria-label="Increase quantity"
                        onClick={() => updateBagQty(idx, 1)}
                      >
                        +
                      </button>
                      <button
                        type="button"
                        className="remove-item-btn"
                        onClick={() => removeBagItem(idx)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              <form className="promo-form" onSubmit={handleApplyPromo}>
                <label htmlFor="promo-input" className="promo-label">
                  Promo code (try YOLO10)
                </label>
                <div className="promo-row">
                  <input
                    id="promo-input"
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="YOLO10"
                    className="text-input promo-input"
                  />
                  <button type="submit" className="btn btn-ghost btn-sm">
                    Apply
                  </button>
                </div>
                {promoApplied && (
                  <p className="promo-success">
                    Promo applied — 10% saved (-${promoDiscount})
                  </p>
                )}
                {promoError && <p className="promo-error">{promoError}</p>}
              </form>
            </div>
          ) : (
            <form
              id="checkout-form"
              className="checkout-form"
              onSubmit={handleCheckoutSubmit}
            >
              <button
                type="button"
                className="back-to-bag-btn"
                onClick={() => setDrawerStep('bag')}
              >
                ← Back to bag
              </button>

              <div className="form-field">
                <label htmlFor="cust-name" className="form-label">
                  Full Name
                </label>
                <input
                  id="cust-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Marco Reyes"
                  className="text-input"
                />
              </div>

              <div className="form-field">
                <label htmlFor="cust-email" className="form-label">
                  Email for Receipt
                </label>
                <input
                  id="cust-email"
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="marco@example.com"
                  className="text-input"
                />
              </div>

              <div className="form-field">
                <label htmlFor="cust-address" className="form-label">
                  Street Address
                </label>
                <input
                  id="cust-address"
                  type="text"
                  required
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  placeholder="742 Oak Terrace Ave"
                  className="text-input"
                />
              </div>

              <div className="form-field">
                <label htmlFor="cust-postal" className="form-label">
                  Postal / ZIP Code
                </label>
                <input
                  id="cust-postal"
                  type="text"
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="92101"
                  className="text-input"
                />
              </div>

              <div className="form-field">
                <span className="form-label">Payment Method</span>
                <div className="payment-toggle">
                  <button
                    type="button"
                    className={`payment-btn${
                      paymentMethod === 'card' ? ' is-active' : ''
                    }`}
                    onClick={() => setPaymentMethod('card')}
                  >
                    Credit / Debit Card
                  </button>
                  <button
                    type="button"
                    className={`payment-btn${
                      paymentMethod === 'cod' ? ' is-active' : ''
                    }`}
                    onClick={() => setPaymentMethod('cod')}
                  >
                    Cash on Delivery
                  </button>
                </div>
              </div>

              {formError && <p className="promo-error">{formError}</p>}
            </form>
          )}
        </div>

        {bag.length > 0 && drawerStep !== 'confirmed' && (
          <div className="drawer-footer" id="drawer-footer">
            <div className="drawer-summary-rows">
              <div className="drawer-sub-row">
                <span>Subtotal</span>
                <span className="tabular-nums">${subtotal}</span>
              </div>
              {promoDiscount > 0 && (
                <div className="drawer-sub-row">
                  <span>Promo (10% off)</span>
                  <span className="tabular-nums">-${promoDiscount}</span>
                </div>
              )}
              <div className="drawer-sub-row">
                <span>Insured Shipping</span>
                <span className="tabular-nums">
                  {shippingCost === 0 ? 'Free' : `$${shippingCost}`}
                </span>
              </div>
            </div>
            <div className="drawer-total-row">
              <span>Total</span>
              <span className="drawer-total tabular-nums" id="drawer-total">
                ${orderTotal}
              </span>
            </div>

            {drawerStep === 'bag' ? (
              <button
                type="button"
                className="btn btn-primary btn-full"
                id="proceed-checkout-btn"
                onClick={() => setDrawerStep('checkout')}
              >
                Proceed to Checkout — ${orderTotal}
              </button>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                className="btn btn-primary btn-full"
                id="checkout-btn"
              >
                Place Order — ${orderTotal}
              </button>
            )}
          </div>
        )}
      </aside>
    </>
  );
}

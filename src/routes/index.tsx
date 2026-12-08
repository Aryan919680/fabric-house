import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDownRight, ArrowRight, ChevronLeft, ChevronRight, Heart, Layers, Pause, Play, ShoppingBag, Sparkles } from "lucide-react";
import campaign from "@/assets/home-campaign.webp";
import garden from "@/assets/garden-party-campaign.webp";
import violet from "@/assets/violet-windbreaker.webp";
import knit from "@/assets/cobalt-knit.webp";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { GarmentMockup } from "@/components/store/garment";
import { VariantControls } from "@/components/store/variant-controls";
import { useStore } from "@/components/store/store-shell";
import { categories, products, formatPrice, garmentColorOptions, type CategoryFilter, type GarmentColor, type Product, type Size } from "@/lib/catalog";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Threadline — Wear what feels like you" }, { name: "description", content: "Discover everyday clothing, shop blank garments and explore Threadline collections." }] }),
  component: Home,
});
const SLIDE_DURATION_MS = 3000;
const slides = [
  { image: campaign, alt: "Fashion model in a purple jacket and wide-leg green trousers against a forest green studio", label: "THE NEW SEASON / 01", title: ["Wear what", "feels like you."], text: "Everyday essentials. Endless ways to express yourself.", action: "Explore the collection", filter: "All pieces" as CategoryFilter, className: "original-campaign" },
  { image: garden, alt: "Garden Party fashion campaign", label: "THE EVERYDAY EDIT / 02", title: ["Good basics.", "Better your way."], text: "Easy silhouettes, thoughtful colors and a canvas for your style.", action: "Shop T-shirts", filter: "T-shirts" as CategoryFilter, className: "garden-campaign" },
  { image: violet, alt: "Violet windbreaker fashion editorial", label: "THE LAYERING EDIT / 03", title: ["More than", "just a layer."], text: "Comfortable pieces for the days that take you everywhere.", action: "Explore hoodies", filter: "Hoodies" as CategoryFilter, className: "layer-campaign" },
];
function Home() {
  const store = useStore();
  const filter = store.category;
  const setFilter = store.setCategory;
  const [sort, setSort] = useState("featured");
  const [{ index, previous, direction }, setScene] = useState({ index: 0, previous: -1, direction: 1 });
  const homeRef = useRef<HTMLDivElement>(null);
  const [colorFilter, setColorFilter] = useState<GarmentColor | "all">("all");
  const [selectedColors, setSelectedColors] = useState<Record<string, GarmentColor>>({});
  const [limit, setLimit] = useState(12);
  const currentColor = (p: Product) => selectedColors[p.id] ?? (colorFilter === "all" ? p.color : colorFilter);
  const [playing, setPlaying] = useState(true);
  const [copyHovered, setCopyHovered] = useState(false);
  const [copyFocused, setCopyFocused] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const autoRotate = playing && !copyHovered && !copyFocused && pageVisible;
  const [quick, setQuick] = useState<Product | null>(null);
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => { if (reducedMotion.matches) setPlaying(false); };
    const syncVisibility = () => setPageVisible(!document.hidden);
    syncMotion();
    syncVisibility();
    reducedMotion.addEventListener("change", syncMotion);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      reducedMotion.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);
  useEffect(() => {
    if (!autoRotate) return;
    const id = window.setTimeout(() => setScene(s => ({ index: (s.index + 1) % slides.length, previous: s.index, direction: 1 })), SLIDE_DURATION_MS);
    return () => window.clearTimeout(id);
  }, [autoRotate, index]);
  function move(delta: number) { setScene(s => ({ index: (s.index + delta + slides.length) % slides.length, previous: s.index, direction: delta })); }
  function selectSlide(next: number) { setScene(s => next === s.index ? s : ({ index: next, previous: s.index, direction: next > s.index ? 1 : -1 })); }
  useEffect(() => { setLimit(12); }, [filter, store.query, store.savedOnly, colorFilter, sort]);
  useEffect(() => {
    if (!homeRef.current || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) { entry.target.setAttribute("data-revealed", "true"); observer.unobserve(entry.target); }
    }, { threshold: 0.12 });
    homeRef.current.querySelectorAll(".section-heading, .category-tile, .shop-product, .editorial-banner, .home-end-banner").forEach(el => { if (!el.hasAttribute("data-revealed")) observer.observe(el); });
    return () => observer.disconnect();
  }, [filter, store.query, store.savedOnly, colorFilter, sort, limit]);
  function shop(category: CategoryFilter) { setColorFilter("all"); setFilter(category); store.setQuery(""); store.setSavedOnly(false); document.getElementById("collection")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }
  const visible = products.filter(p => (store.savedOnly || store.query.trim() || filter === "All pieces" || p.category === filter) && (!store.savedOnly || store.favorites.includes(p.id)) && `${p.name} ${p.category} ${p.description} ${garmentColorOptions.find(c => c.id === p.color)?.label ?? p.color}`.toLowerCase().includes(store.query.trim().toLowerCase())).sort((a,b) => sort === "price-low" ? a.price-b.price : sort === "price-high" ? b.price-a.price : 0);
  const slide = slides[index]!;
  return <div className="home-page" ref={homeRef}>
    <section className="home-hero" aria-label="Featured collections" aria-roledescription="carousel" data-playing={autoRotate} data-direction={direction < 0 ? "back" : "forward"} data-transition={previous >= 0}>
      {slides.map((item, i) => (
        <div className={`hero-visual ${item.className}`} key={item.label} data-active={index === i} data-previous={previous === i} aria-hidden={index !== i}>
          <img src={item.image} alt={item.alt} loading="eager" fetchPriority={i === 0 ? "high" : "auto"}/>
          <div className="hero-shade"/>
        </div>
      ))}
      <div className="hero-light-sweep" key={`light-${index}`} aria-hidden="true"/>
      <div className="hero-content"
        onPointerEnter={event => { if (event.pointerType === "mouse") setCopyHovered(true); }}
        onPointerLeave={() => setCopyHovered(false)}
        onFocusCapture={() => setCopyFocused(true)}
        onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setCopyFocused(false); }}
        aria-live={autoRotate ? "off" : "polite"}>
        <div className="hero-copy" key={`copy-${index}`}>
          <span className="hero-kicker"><i/>{slide.label}</span>
          <h1>{slide.title.map((line, i) => <span className="hero-title-line" key={i}><span>{line}</span></span>)}</h1>
          <p>{slide.text}</p>
          <button className="hero-cta" onClick={() => shop(slide.filter)}>{slide.action}<ArrowRight size={20}/></button>
          <a className="hero-scroll" href="#categories"><ArrowDownRight size={20}/> DISCOVER YOUR STYLE</a>
        </div>
      </div>
      <div className="hero-bottom">
        <div className="hero-dots" role="group" aria-label="Choose banner">
          {slides.map((s,i) => <button aria-label={`Banner ${i+1}: ${s.label}`} aria-current={index === i ? "true" : undefined} key={s.label} onClick={() => selectSlide(i)}><span>{index === i && autoRotate && <i className="hero-progress" key={index}/>}</span></button>)}
        </div>
        <div className="hero-controls">
          <span className="hero-counter">0{index+1}<i/> 0{slides.length}</span>
          <button aria-label={playing ? "Pause banner slideshow" : "Play banner slideshow"} onClick={() => setPlaying(v => !v)}>{playing ? <Pause size={16}/> : <Play size={16}/>}</button>
          <button aria-label="Previous banner" onClick={() => move(-1)}><ChevronLeft size={20}/></button>
          <button aria-label="Next banner" onClick={() => move(1)}><ChevronRight size={20}/></button>
        </div>
      </div>
    </section>
    <div className="shop-strip"><span><Sparkles size={17}/> Your style, your way</span><span><Layers size={17}/> Everyday essentials</span><span><ShoppingBag size={17}/> Shop blanks or personalize</span></div>
    <section className="home-section" id="categories"><div className="section-heading"><div><span className="atelier-kicker">01 / THE COLLECTIONS</span><h2>Find your fit.</h2></div><p>Start with the pieces you love.<br/>Make every day your own.</p></div><div className="category-grid">{categories.slice(1).map((category,i) => {const product = products.find(p => p.category === category)!; return <button className={`category-tile category-${i}`} key={category} onClick={() => shop(category)}><span className="category-index">0{i+1} / COLLECTION</span><GarmentMockup shape={product.shape} color={product.color} compact/><span className="category-caption"><span><strong>{category}</strong><small>{products.filter(p => p.category === category).length} pieces</small></span><span className="category-arrow"><ArrowRight size={22}/></span></span></button>;})}</div></section>
    <section className="home-section product-section" id="collection"><div className="section-heading"><div><span className="atelier-kicker">02 / THE EVERYDAY ROTATION</span><h2>{store.savedOnly ? "Your saved pieces." : store.query.trim() ? "Search results." : "Made for every day."}</h2></div><p>Blank by design.<br/>Ready for your imagination.</p></div><div className="product-toolbar"><div className="filter-tabs" role="group" aria-label="Filter products">{categories.map(category => <button key={category} aria-pressed={!store.savedOnly && !store.query.trim() && filter === category} onClick={() => {setColorFilter("all");setFilter(category);store.setSavedOnly(false);store.setQuery("");}}>{category}</button>)}</div><div className="catalog-controls"><label>Color <select aria-label="Preview collection color" value={colorFilter} onChange={event => {setSelectedColors({});setColorFilter(event.target.value as GarmentColor | "all");}}><option value="all">Original colors</option>{garmentColorOptions.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}</select></label><label>Sort by <select value={sort} onChange={event => setSort(event.target.value)}><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></label></div></div><p className="results-count" aria-live="polite">{visible.length} {visible.length === 1 ? "piece" : "pieces"}{store.query.trim() ? ` matching “${store.query.trim()}”` : ""} {(store.savedOnly || store.query) && <button onClick={() => {store.setSavedOnly(false);store.setQuery("");setFilter("All pieces");}}>Clear filter</button>}</p><div className="shop-product-grid">{visible.slice(0,limit).map((product, i) => <article key={product.id} className="shop-product" style={{"--motion-order": i % 4} as CSSProperties}><div className="shop-product-image"><button className="product-visual-button" onClick={() => setQuick({...product,color:currentColor(product)})} aria-label={`Shop ${product.name}`}><GarmentMockup shape={product.shape} color={currentColor(product)} compact/></button>{product.note && <span className="product-label">{product.note}</span>}<button className="product-heart" aria-label={`${store.favorites.includes(product.id) ? "Remove" : "Save"} ${product.name}`} aria-pressed={store.favorites.includes(product.id)} onClick={() => store.toggleFavorite(product.id)}><Heart size={19} fill={store.favorites.includes(product.id) ? "currentColor" : "none"}/></button><button className="quick-shop" onClick={() => setQuick({...product,color:currentColor(product)})}>Quick shop <ArrowRight size={17}/></button></div><div className="shop-product-meta"><div><span>{product.category}</span><h3><button onClick={() => setQuick({...product,color:currentColor(product)})}>{product.name}</button></h3><p>{product.description}</p></div><strong>{formatPrice(product.price)}</strong></div><div className="product-swatches" aria-label="Available garment colors">{garmentColorOptions.map(c => <button type="button" key={c.id} data-color-option={c.id} title={c.label} aria-label={`${product.name}: ${c.label}`} aria-pressed={currentColor(product) === c.id} className="mini-swatch" onClick={() => setSelectedColors(old => ({...old,[product.id]:c.id}))}/>)}<small>{garmentColorOptions.length} colors</small></div><Link className="customize-link" to="/customize" search={{ product: product.id, color: currentColor(product) }}>Customize this piece <ArrowDownRight size={17}/></Link></article>)}</div>{visible.length > limit && <div className="load-more"><Button variant="outline" onClick={() => setLimit(n => n + 8)}>Explore more pieces <ArrowDownRight size={17}/></Button><span>Showing {Math.min(limit,visible.length)} of {visible.length} pieces</span></div>}{!visible.length && <div className="empty-shop"><h3>No pieces found.</h3><p>Try another search or explore the full collection.</p><Button onClick={() => shop("All pieces")}>Browse all pieces</Button></div>}</section>
    <section className="editorial-banners home-section" aria-label="More collections"><div className="section-heading"><div><span className="atelier-kicker">03 / MORE TO EXPLORE</span><h2>Wear it your way.</h2></div><p>Two edits. Endless combinations.</p></div><div className="editorial-grid"><article className="editorial-banner"><img src={violet} alt="Violet and green fashion editorial" loading="lazy"/><div className="editorial-copy"><span>THE LAYERING EDIT</span><h3>Make room<br/>for layers.</h3><button onClick={() => shop("Hoodies")}>Shop hoodies <ArrowRight size={17}/></button></div></article><article className="editorial-banner"><img src={knit} alt="Blue knitwear fashion editorial" loading="lazy"/><div className="editorial-copy"><span>THE COMFORT EDIT</span><h3>Soft looks.<br/>Strong style.</h3><button onClick={() => shop("Sweatshirts")}>Shop sweatshirts <ArrowRight size={17}/></button></div></article></div></section>
    <section className="home-end-banner"><div><span>THREADLINE / THE EVERYDAY, REWORKED</span><h2>Good things<br/>come in layers.</h2><p>Explore all of our blank garments and find your next everyday essential.</p><button className="hero-cta" onClick={() => shop("All pieces")}>Shop the collection <ArrowRight size={18}/></button></div><div className="end-garments"><GarmentMockup color="chalk" shape="tee" compact/><GarmentMockup color="citron" shape="hoodie" compact/></div></section>
    <Dialog open={!!quick} onOpenChange={open => {if(!open)setQuick(null);}}><DialogContent className="quick-dialog" data-palette="garden-party">{quick && <QuickShop key={quick.id} product={quick} close={() => setQuick(null)}/>}</DialogContent></Dialog>
  </div>;
}
function QuickShop({ product, close }: { product: Product; close: () => void }) {
  const [color,setColor] = useState<GarmentColor>(product.color); const [size,setSize] = useState<Size>("M"); const store = useStore();
  return <><DialogHeader><DialogTitle>{product.name}</DialogTitle><DialogDescription>{product.description} · {formatPrice(product.price)} CAD</DialogDescription></DialogHeader><div className="quick-grid"><div className="quick-preview"><GarmentMockup color={color} shape={product.shape}/></div><div><VariantControls color={color} size={size} onColor={setColor} onSize={setSize}/><Button className="quick-add" onClick={() => {close();store.addToBag(product,color,size);}}>Add to bag <ShoppingBag size={16}/></Button><Link className="customize-link" to="/customize" search={{ product:product.id, color }} onClick={close}>Customize instead <ArrowRight size={16}/></Link></div></div></>;
}

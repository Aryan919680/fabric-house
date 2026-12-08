import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Heart, Minus, Plus, Search, ShoppingBag, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { GarmentMockup } from "./garment";
import { formatPrice, garmentColorOptions, products, type CategoryFilter, type Artwork, type CartLine, type GarmentColor, type Product, type Size } from "@/lib/catalog";

type Store = {
  category: CategoryFilter; setCategory: (v: CategoryFilter) => void;
  query: string; setQuery: (s: string) => void; favorites: string[]; toggleFavorite: (id: string) => void;
  savedOnly: boolean; setSavedOnly: (v: boolean) => void;
  addToBag: (product: Product, color: GarmentColor, size: Size, artwork?: Artwork | null) => void;
  createArtworkUrl: (file: File) => string;
};
const StoreContext = createContext<Store | null>(null);
export function useStore() { const store = useContext(StoreContext); if (!store) throw new Error("Store provider missing"); return store; }
export function StoreShell({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("All pieces");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [savedOnly, setSavedOnly] = useState(false);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notice, setNotice] = useState(false);
  const urls = useRef(new Set<string>());
  const counter = useRef(0);
  useEffect(() => { const owned = urls.current; return () => { owned.forEach((url) => URL.revokeObjectURL(url)); owned.clear(); }; }, []);
  const count = cart.reduce((n, line) => n + line.quantity, 0);
  const total = cart.reduce((n, line) => n + (products.find(p => p.id === line.productId)?.price ?? 0) * line.quantity, 0);
  function addToBag(product: Product, color: GarmentColor, size: Size, artwork: Artwork | null = null) {
    const key = `line-${++counter.current}`;
    setCart(current => [...current, { key, productId: product.id, color, size, quantity: 1, artwork: artwork ? { ...artwork } : null }]);
    setNotice(false); setCartOpen(true);
  }
  function change(key: string, delta: number) { setCart(current => current.map(line => line.key === key ? { ...line, quantity: line.quantity + delta } : line).filter(line => line.quantity > 0)); }
  const store: Store = { category, setCategory, query, setQuery, favorites, savedOnly, setSavedOnly, toggleFavorite: id => setFavorites(current => current.includes(id) ? current.filter(x => x !== id) : [...current, id]), addToBag, createArtworkUrl: file => { const url = URL.createObjectURL(file); urls.current.add(url); return url; } };
  function browse() { setCategory("All pieces"); setSavedOnly(false); setQuery(""); setSearchOpen(false); void navigate({ to: "/", hash: "collection" }); }
  return <StoreContext.Provider value={store}><div className="atelier-shell" data-palette="garden-party" id="top">
    <div className="atelier-announcement"><span><Sparkles size={13} aria-hidden="true" /> YOUR VISION. OUR FABRIC. YOUR BRAND.</span><span className="atelier-announcement-note">Canada storefront · CAD</span></div>
    <header className="shop-header">
      <div className="atelier-header"><Link className="atelier-wordmark" to="/" onClick={() => { setCategory("All pieces"); setSavedOnly(false); setQuery(""); }}>THREAD<span>LINE</span><sup>®</sup></Link>
      <nav className="atelier-nav" aria-label="Main navigation"><Link to="/" onClick={() => { setCategory("All pieces"); setSavedOnly(false); setQuery(""); }}>Home</Link><button onClick={browse}>Shop</button><Link to="/" hash="categories" onClick={() => { setCategory("All pieces"); setSavedOnly(false); setQuery(""); }}>Collections</Link><Link to="/customize" search={{ product: undefined }} className="studio-nav">Design studio <ArrowRight size={14} /></Link></nav>
      <div className="atelier-header-actions"><Button aria-label="Search products" aria-expanded={searchOpen} className="atelier-icon-button" variant="ghost" size="icon" onClick={() => setSearchOpen(v => !v)}><Search /></Button><Button aria-label={`Saved products (${favorites.length})`} className="atelier-icon-button" variant="ghost" size="icon" onClick={() => { setSavedOnly(true); setQuery(""); void navigate({ to: "/", hash: "collection" }); }}><Heart fill={savedOnly ? "currentColor" : "none"}/></Button><Button variant="outline" className="atelier-bag-button" onClick={() => setCartOpen(true)}><ShoppingBag/><span className="bag-label">Bag</span><span className="atelier-bag-count">{count}</span></Button></div></div>
      {searchOpen && <form className="shop-search" onSubmit={event => { event.preventDefault(); setSavedOnly(false); setSearchOpen(false); void navigate({ to: "/", hash: "collection" }); }}><Search size={18}/><input autoFocus value={query} onChange={event => setQuery(event.target.value)} placeholder="Search tees, hoodies, polos…" aria-label="Search products"/><Button type="submit">Search</Button><Button type="button" size="icon" variant="ghost" aria-label="Close search" onClick={() => {setSearchOpen(false);setQuery("");}}><X/></Button></form>}
    </header>
    <main>{children}</main>
    <footer className="shop-footer"><div><Link className="atelier-wordmark" to="/">THREAD<span>LINE</span><sup>®</sup></Link><p>Everyday essentials. Endless possibilities.</p><span>Canada · CAD $</span></div><div><strong>Explore</strong><Link to="/" hash="categories">Collections</Link><Link to="/" hash="collection">Shop essentials</Link><Link to="/customize" search={{ product: undefined }}>Design studio</Link></div><div><strong>Make it yours.</strong><p>Start with a blank. Finish with something uniquely you.</p><Link to="/customize" search={{ product: undefined }} className="footer-cta">Start designing <ArrowRight size={16}/></Link></div><small>© 2026 Threadline. Storefront preview.</small></footer>
    <Sheet open={cartOpen} onOpenChange={setCartOpen}><SheetContent className="atelier-cart-drawer" data-palette="garden-party" side="right"><SheetHeader className="atelier-cart-heading"><SheetTitle>Your bag <span>{count}</span></SheetTitle><SheetDescription>Good things, all together. Prices in CAD.</SheetDescription></SheetHeader>{cart.length ? <div className="atelier-cart-body"><div className="atelier-cart-lines">{cart.map(line => {const product = products.find(p => p.id === line.productId); if (!product) return null; return <div className="atelier-cart-line" key={line.key}><div className="atelier-cart-thumbnail"><GarmentMockup color={line.color} shape={product.shape} artwork={line.artwork} compact/></div><div className="atelier-cart-line-details"><div className="atelier-cart-line-title"><div><strong>{product.name}</strong><span>{garmentColorOptions.find(c => c.id === line.color)?.label} / {line.size}</span>{line.artwork && <small>Custom artwork: {line.artwork.fileName}</small>}</div><b>{formatPrice(product.price * line.quantity)}</b></div><div className="atelier-quantity-control"><Button aria-label={`Remove one ${product.name}`} variant="ghost" size="icon" onClick={() => change(line.key,-1)}><Minus/></Button><span>{line.quantity}</span><Button aria-label={`Add one ${product.name}`} variant="ghost" size="icon" onClick={() => change(line.key,1)}><Plus/></Button></div></div></div>;})}</div><div className="atelier-cart-total"><span>Subtotal</span><strong>{formatPrice(total)}</strong></div><p className="atelier-checkout-note">Shipping, tax and printing charges are not calculated in this demo.</p><Button className="atelier-checkout-button" onClick={() => setNotice(true)}>Continue to checkout <ArrowRight/></Button>{notice && <p role="status" className="atelier-checkout-response">Checkout is not connected yet.</p>}</div> : <div className="atelier-empty-bag"><ShoppingBag/><h3>Your bag is empty.</h3><p>Find something that feels like you.</p><Button onClick={() => setCartOpen(false)}>Keep shopping</Button></div>}</SheetContent></Sheet>
  </div></StoreContext.Provider>;
}

'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { whatsappUrl } from '@/lib/business';
import { shopCategories, shopGroups, shopVariants } from '@/lib/shop';

type Cart = Record<string, number>;
const cartKey = 'rss-dairy-cart';
const maxQuantity = 99;

function ProductCard({ group, add, cart }: { group: (typeof shopGroups)[number]; add: (id: string) => void; cart: Cart }) {
  const [selected, setSelected] = useState(group.variants[0].id);
  const variant = group.variants.find(({ id }) => id === selected) ?? group.variants[0];
  return (
    <article className="shop-product">
      <div className="shop-product-photo">
        <Image src={variant.image} alt={group.name + ', ' + variant.size + ' pack illustration'} fill sizes="(max-width: 600px) 95vw, (max-width: 900px) 46vw, 30vw" />
      </div>
      <div className="shop-product-body">
        <h3>{group.name}</h3>
        <p>{group.description}</p>
        <div className="shop-sizes" role="group" aria-label={group.name + ' pack size'}>
          {group.variants.map(({ id, size }) => <button key={id} type="button" aria-pressed={variant.id === id} onClick={() => setSelected(id)}>{size}</button>)}
        </div>
        <div className="shop-buy">
          <button className="journey-button" type="button" onClick={() => add(variant.id)}><Plus size={17} aria-hidden="true" /> Add to cart{cart[variant.id] ? ` (${cart[variant.id]} in cart)` : null}</button>
        </div>
      </div>
    </article>
  );
}

export function DairyShop({ cartOpen, setCartOpen, onCountChange, searchQuery, onClearSearch }: {
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  onCountChange: (count: number) => void;
  searchQuery: string;
  onClearSearch: () => void;
}) {
  const [cart, setCart] = useState<Cart>({});
  const [ready, setReady] = useState(false);
  const [category, setCategory] = useState('all');
  const terms = searchQuery.toLowerCase().split(/\s+/).filter(Boolean);
  const visibleProducts = shopGroups.filter((group) => {
    if (!terms.length) return category === 'all' || group.id === category;
    const searchable = [group.name, group.description, group.eyebrow, group.id, ...group.variants.map(({ size }) => size)].join(' ').toLowerCase();
    return terms.every((term) => searchable.includes(term));
  });
  const [notice, setNotice] = useState('');
  const categoryStrip = useRef<HTMLDivElement>(null);
  const products = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(cartKey) ?? '{}');
      if (saved && typeof saved === 'object' && !Array.isArray(saved)) {
        setCart(Object.fromEntries(Object.entries(saved).filter(([id, quantity]) =>
          shopVariants.has(id) && Number.isInteger(quantity) && quantity > 0 && quantity <= maxQuantity,
        )));
      }
    } catch {
      // Shopping remains available if local storage cannot be read.
    }
    setReady(true);
  }, []);

  const lines = Object.entries(cart).flatMap(([id, quantity]) => {
    const variant = shopVariants.get(id);
    return variant ? [{ ...variant, quantity }] : [];
  });
  const count = lines.reduce((total, line) => total + line.quantity, 0);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(cartKey, JSON.stringify(cart));
    } catch {
      // The current cart remains usable without storage.
    }
  }, [cart, ready]);

  useEffect(() => onCountChange(count), [count, onCountChange]);

  useEffect(() => {
    const element = dialog.current;
    if (!element || element.open === cartOpen) return;
    if (cartOpen) element.showModal();
    else element.close();
  }, [cartOpen]);

  const change = (id: string, delta: number) => {
    setCart((current) => {
      const next = { ...current };
      const quantity = (next[id] ?? 0) + delta;
      if (quantity <= 0) delete next[id];
      else next[id] = Math.min(quantity, maxQuantity);
      return next;
    });
  };

  const add = (id: string) => {
    const item = shopVariants.get(id);
    if (!item) return;
    if ((cart[id] ?? 0) >= maxQuantity) {
      setNotice('This pack has reached the cart limit of ' + maxQuantity + '.');
      return;
    }
    change(id, 1);
    setNotice(item.name + ' (' + item.size + ') added to your cart.');
  };

  const orderMessage = [
    'Hello RSS Milk & Dairy Products. Please confirm availability and delivery for this order enquiry.',
    '',
    ...lines.map(({ quantity, name, size }) => quantity + ' x ' + name + ' (' + size + ')'),
    '',
    'Delivery locality and PIN code:',
  ].join('\n');

  const scrollCategories = (direction: number) => {
    categoryStrip.current?.scrollBy({ left: direction * 320, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  return (
    <section className="dairy-shop" id="products" aria-labelledby="shop-title">
      <div className="journey-shell">
        <div className="shop-heading">
          <div><p className="journey-kicker">RSS Milk &amp; Dairy Products</p><h2 id="shop-title">Shop by <em>category.</em></h2></div>
          <button className="journey-button shop-cart-button" type="button" onClick={() => setCartOpen(true)}><ShoppingBag size={18} aria-hidden="true" /> Cart ({count})</button>
        </div>
        <div className="shop-category-layout">
          <button type="button" className="shop-strip-arrow" aria-label="Scroll categories left" onClick={() => scrollCategories(-1)}><ChevronLeft aria-hidden="true" /></button>
          <div className="shop-category-strip" ref={categoryStrip} role="group" aria-label="Dairy categories">
            {shopCategories.map(({ id, name, image }) => (
              <button key={id} type="button" data-category={id} aria-pressed={!searchQuery && category === id} onClick={() => {
                onClearSearch();
                setCategory(id);
                products.current?.scrollIntoView({ block: 'start' });
              }}>
                <span className="shop-category-photo"><Image src={image} alt="" fill sizes="180px" /></span>
                <strong>{name}</strong>
              </button>
            ))}
          </div>
          <button type="button" className="shop-strip-arrow" aria-label="Scroll categories right" onClick={() => scrollCategories(1)}><ChevronRight aria-hidden="true" /></button>
        </div>
        <div id="shop-catalogue" className="shop-catalogue-head" ref={products}>
          <div><h3>{searchQuery ? 'Results for ' + searchQuery : shopCategories.find(({ id }) => id === category)?.name ?? 'All dairy products'}</h3><p>Browse pack sizes or enquire about a bulk order.</p></div>
          {(searchQuery || category !== 'all') && <button type="button" className="journey-link" onClick={() => { setCategory('all'); onClearSearch(); }}>View all products</button>}
        </div>
        <p className="sr-only" role="status">{notice} {count ? count + ' items in cart.' : ''}</p>
        {searchQuery && <p className="sr-only" role="status">{visibleProducts.length} matching products</p>}
        {!visibleProducts.length && <p className="shop-search-empty">No products match this search. Try milk, curd, paneer or a pack size.</p>}
        <div className="shop-product-grid">
          {visibleProducts.map((group) => <ProductCard key={group.name} group={group} add={add} cart={cart} />)}
        </div>
      </div>
      <dialog ref={dialog} className="shop-cart-dialog" aria-labelledby="cart-title" onClose={() => { if (!dialog.current?.open) setCartOpen(false); }} onClick={(event) => { if (event.target === event.currentTarget) setCartOpen(false); }}>
        <div className="shop-cart-panel">
          <header><h2 id="cart-title">Your cart</h2><button type="button" aria-label="Close cart" onClick={() => setCartOpen(false)}><X aria-hidden="true" /></button></header>
          {lines.length ? (
            <>
              <ul className="shop-cart-lines">
                {lines.map(({ id, name, size, quantity }) => (
                  <li key={id}>
                    <div><strong>{name}</strong><p>{size} per pack</p><button type="button" className="shop-remove" onClick={() => change(id, -quantity)}>Remove <span className="sr-only">{name} {size}</span></button></div>
                    <div className="shop-cart-quantity">
                      <div><button type="button" aria-label={'Decrease ' + name + ' ' + size} onClick={() => change(id, -1)}><Minus size={15} /></button><span>{quantity}</span><button type="button" aria-label={'Increase ' + name + ' ' + size} disabled={quantity >= maxQuantity} onClick={() => change(id, 1)}><Plus size={15} /></button></div>
                    </div>
                  </li>
                ))}
              </ul>
              <footer><a className="journey-button" href={whatsappUrl(orderMessage)}>Send order enquiry on WhatsApp</a></footer>
            </>
          ) : <p className="shop-empty">Your cart is empty. Choose a dairy product to get started.</p>}
        </div>
      </dialog>
    </section>
  );
}

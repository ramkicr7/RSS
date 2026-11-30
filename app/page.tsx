'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Clock3, Leaf, Menu, MessageCircle, Phone, Search, ShoppingBag, X } from 'lucide-react';
import { business, whatsappMessage, whatsappUrl } from '@/lib/business';

import { DairyJourney } from '@/components/dairy-journey';
import { DeliveryMap } from '@/components/delivery-map';
import { DairyShop } from '@/components/dairy-shop';
import { AboutSection } from '@/components/about-section';
import { CustomerShowcase } from '@/components/customer-showcase';

function PeacockFeather({ size = 24, className = '' }: { size?: number; className?: string }) {
  return <span className={['peacock-feather', className].join(' ')} style={{ '--feather-size': size + 'px' } as React.CSSProperties} aria-hidden="true" />;
}

function PeacockPointer() {
  const featherRef = useRef<HTMLDivElement>(null);
  const dropsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const feather = featherRef.current;
    const drops = dropsRef.current;
    if (!feather || !drops) return;

    const enabled = window.matchMedia('(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)');
    let frame = 0;
    let x = 0;
    let y = 0;

    const hide = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      feather.removeAttribute('data-visible');
      drops.removeAttribute('data-visible');
    };

    const follow = (event: PointerEvent) => {
      if (!enabled.matches || event.pointerType !== 'mouse') {
        hide();
        return;
      }

      x = event.clientX;
      y = event.clientY;
      if (frame) return;

      frame = requestAnimationFrame(() => {
        frame = 0;
        const left = x + 72 > window.innerWidth ? x - 62 : x + 11;
        const top = y + 64 > window.innerHeight ? y - 61 : y + 5;
        feather.style.transform = 'translate3d(' + left + 'px,' + top + 'px,0)';
        feather.setAttribute('data-visible', '');
        drops.style.transform = 'translate3d(' + left + 'px,' + top + 'px,0)';
        drops.setAttribute('data-visible', '');
      });
    };

    window.addEventListener('pointermove', follow, { passive: true });
    document.documentElement.addEventListener('pointerleave', hide);
    window.addEventListener('blur', hide);
    enabled.addEventListener('change', hide);

    return () => {
      window.removeEventListener('pointermove', follow);
      document.documentElement.removeEventListener('pointerleave', hide);
      window.removeEventListener('blur', hide);
      enabled.removeEventListener('change', hide);
      hide();
    };
  }, []);

  return <>
    <div className="peacock-pointer" ref={featherRef} aria-hidden="true" />
    <div className="pointer-droplets" ref={dropsRef} aria-hidden="true"><span /><span /><span /></div>
  </>;
}

function BrandMark() {
  return <a className="brand-mark" href="#home" aria-label="RSS Milk & Dairy Products home"><span className="brand-logo-circle"><Image src="/images/logo/unnamed.webp" alt="RSS Milk & Dairy Products circular logo" fill sizes="58px" priority /></span><span className="brand-copy"><b>RSS</b><small>Milk & Dairy Products</small></span></a>;
}

function SectionKicker({ children }: { children: React.ReactNode }) {
  return <p className="section-kicker"><span className="kicker-line" />{children}</p>;
}

export default function Home() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: business.name,
    description: 'Family-run dairy business in Chennai, established in 2018 and backed by 25+ years of practical dairy experience.',
    telephone: `+91-${business.phones[0]}`,
    address: { '@type': 'PostalAddress', streetAddress: 'GROUND FLOOR, NO.1/8 SSJL COMPLEX, JANAPANCHATRAM KOOT ROAD, ALINJIVAKKAM', addressLocality: 'Chennai', addressRegion: 'Tamil Nadu', addressCountry: 'IN' },
    areaServed: business.serviceArea,
    foundingDate: String(business.established),
  };
  const [menuOpen, setMenuOpen] = useState(false);
  const [enquiryUrl, setEnquiryUrl] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [searchInput, setSearchInput] = useState('');
  const [shopQuery, setShopQuery] = useState('');
  const navItems = [['Home', 'home'], ['Shop', 'products'], ['About', 'story'], ['Contact', 'contact'], ['Bulk Orders', 'enquire']];

  return <main><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    <PeacockPointer />
    <div className="dairy-backdrop" aria-hidden="true">
      <div className="dairy-reflection motion-safe:animate-krishna-shimmer" />
      <div className="feather-sideline feather-sideline-left motion-safe:animate-feather-sway">
        <PeacockFeather />
        <PeacockFeather />
      </div>
      <div className="feather-sideline feather-sideline-right motion-safe:animate-feather-sway">
        <PeacockFeather />
        <PeacockFeather />
      </div>
    </div>
    <header className="site-header rss-header">
      <div className="rss-shop-strip">
        <div className="rss-shop-strip-track">
          {Array.from({ length: 12 }, (_, index) => (
            <div className="rss-shop-strip-pair" key={index} aria-hidden={index > 0 ? true : undefined}>
              <a href="#enquire" tabIndex={index > 0 ? -1 : undefined}>Bulk orders welcome</a>
              <span aria-hidden="true" />
              <a href={'tel:+91' + business.phones[0]} tabIndex={index > 0 ? -1 : undefined}>+91 {business.phones[0]}</a>
              <span aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
      <div className="nav-wrap"><BrandMark />
        <nav id="site-navigation" aria-label="Main navigation" className={menuOpen ? 'nav-links is-open' : 'nav-links'}>
          {navItems.map(([label, id]) => (
            <a key={id} className={id === 'enquire' ? 'nav-cta' : undefined} href={id === 'contact' ? whatsappUrl(whatsappMessage) : '#' + id} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <form className="rss-header-search" role="search" aria-label="Search dairy products" onSubmit={(event) => {
          event.preventDefault();
          setShopQuery(searchInput.trim());
          setMenuOpen(false);
          document.getElementById('shop-catalogue')?.scrollIntoView({ block: 'start' });
        }}>
          <input type="search" aria-label="Search products" placeholder="Search for milk, paneer, ghee..." value={searchInput} onChange={(event) => setSearchInput(event.target.value)} />
          <button type="submit" aria-label="Submit product search"><Search size={19} aria-hidden="true" /></button>
        </form>
        <button type="button" className="header-cart" aria-label={'Open cart, ' + cartCount + ' items'} onClick={() => setCartOpen(true)}><ShoppingBag size={18} aria-hidden="true" /><span>{cartCount}</span></button>
        <a className="mobile-whatsapp" href={whatsappUrl(whatsappMessage)} aria-label="WhatsApp RSS Milk"><MessageCircle size={19} /></a>
        <button className="menu-button" type="button" aria-controls="site-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X /> : <Menu />}</button>
      </div>
    </header>

    <DairyJourney />
    <section id="enquire" className="enquire-section" aria-labelledby="bulk-orders-title">
      <div className="section-shell enquire-grid">
        <div className="enquire-copy">
          <h2 id="bulk-orders-title">Bulk dairy orders <em>in Chennai</em></h2>
          <p>Ordering for a restaurant, catering business, shop or event? Share what you need and where you need it. We will confirm availability and delivery.</p>
          <a className="whatsapp-link" href={whatsappUrl(whatsappMessage)}><MessageCircle size={20} /> Chat directly on WhatsApp <PeacockFeather size={21} /></a>
        </div>
        <div className="enquire-form-wrap">
          <form method="post" onSubmit={(event) => {
            event.preventDefault();
            const fields = new FormData(event.currentTarget);
            const details = [
              ['Name', fields.get('name')],
              ['Phone', fields.get('phone')],
              ['Email', fields.get('email')],
              ['Business or event', fields.get('organisation')],
              ['Delivery area and PIN code', fields.get('delivery')],
              ['Products and quantities', fields.get('requirement')],
              ['Delivery date or frequency', fields.get('schedule')],
            ];
            const message = ['Hello RSS Milk & Dairy Products, I would like to enquire about a bulk dairy order.', '', ...details.flatMap(([label, value]) => {
              const text = String(value ?? '').trim();
              return text ? [label + ': ' + text] : [];
            })].join('\n');
            setEnquiryUrl(whatsappUrl(message));
          }} onChange={() => setEnquiryUrl('')}>
            <div className="form-row">
              <label>Name<input name="name" autoComplete="name" required placeholder="Your name" /></label>
              <label>Phone<input name="phone" autoComplete="tel" required type="tel" placeholder="Your phone number" /></label>
            </div>
            <div className="form-row">
              <label>Email <span>(optional)</span><input name="email" autoComplete="email" type="email" placeholder="you@example.com" /></label>
              <label>Business or event <span>(optional)</span><input name="organisation" autoComplete="organization" /></label>
            </div>
            <div className="form-row">
              <label>Delivery area and PIN code<input name="delivery" required placeholder="e.g. Anna Nagar, 600040" /></label>
              <label>Delivery date or frequency <span>(optional)</span><input name="schedule" placeholder="e.g. Every weekday morning" /></label>
            </div>
            <label>Products and quantities<textarea name="requirement" required placeholder="e.g. 20 litres of cow milk and 5 kg of paneer" rows={4} /></label>
            {enquiryUrl ? (
              <div className="enquiry-ready" role="status">
                <p>Your message is ready. Open WhatsApp to review and send it.</p>
                <a className="button button-primary" href={enquiryUrl}>Open WhatsApp <MessageCircle size={19} /></a>
              </div>
            ) : <button className="button button-primary" type="submit">Prepare bulk enquiry <PeacockFeather size={21} /></button>}
          </form>
        </div>
      </div>
    </section>

    <CustomerShowcase />
    <AboutSection />

    <DeliveryMap />

    <section className="trust-strip"><div className="trust-inner">{[['25+', 'Years of experience'], ['2018', 'Established'], ['Family', 'Run business'], ['Chennai', 'Local roots'], ['7 days', 'Here for you']].map(([number, label]) => <div className="trust-item" key={label}><strong>{number}</strong><span>{label}</span></div>)}</div></section>

    <DairyShop cartOpen={cartOpen} setCartOpen={setCartOpen} onCountChange={setCartCount} searchQuery={shopQuery} onClearSearch={() => { setShopQuery(''); setSearchInput(''); }} />

    <section id="contact" className="contact-section section-shell"><div><SectionKicker>Find us in Chennai</SectionKicker><h2>Here when you<br /><em>need us.</em></h2></div><div className="contact-details"><div className="contact-block"><span className="contact-icon"><Phone size={18} /></span><div><small>Call us</small><a href={`tel:${business.phones[0]}`}>{business.phones[0]}</a><a href={`tel:${business.phones[1]}`}>{business.phones[1]}</a></div></div><div className="contact-block"><span className="contact-icon"><MessageCircle size={18} /></span><div><small>WhatsApp</small><a href={whatsappUrl(whatsappMessage)}>9344314146</a><p>Fastest way to reach us</p></div></div><div className="contact-block"><span className="contact-icon"><Leaf size={18} /></span><div><small>Address</small><p>{business.address.map((line) => <span key={line}>{line}<br /></span>)}</p></div></div><div className="contact-block"><span className="contact-icon"><Clock3 size={18} /></span><div><small>Working hours</small><p>{business.workingDays}<br />{business.workingHours}</p></div></div></div></section>

    <footer className="footer"><div className="footer-main section-shell"><div><BrandMark /><p className="footer-tagline">Blessed by tradition.<br />Guided by trust.</p></div><div className="footer-links"><div><small>Explore</small><a href="#story">Our Story</a><a href="#products">Products</a></div><div><small>Connect</small><a href="#contact">Contact</a><a href={whatsappUrl(whatsappMessage)}>WhatsApp</a><a href="#enquire">Bulk Orders</a></div></div></div><div className="footer-bottom section-shell"><span>© {new Date().getFullYear()} RSS Milk & Dairy Products</span><span>Made with care in Chennai</span></div></footer><div className="floating-contact-actions" role="group" aria-label="Quick contact">
      <a href={'tel:+91' + business.phones[0]} aria-label={'Call RSS Milk at +91 ' + business.phones[0]}><Phone size={17} aria-hidden="true" />+91 {business.phones[0]}</a>
      <a href={whatsappUrl(whatsappMessage)} aria-label="Contact RSS Milk on WhatsApp"><MessageCircle size={18} aria-hidden="true" />Contact</a>
    </div>
  </main>;
}

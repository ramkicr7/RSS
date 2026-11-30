'use client';

import { useEffect, useRef, useState } from 'react';
import { Building2, Heart, Home, MapPin, Pause, Play } from 'lucide-react';
import { business, whatsappMessage, whatsappUrl } from '@/lib/business';
import { chapters, journeyImages, journeyMetrics, journeySteps, productShowcase, serviceAreas } from '@/lib/dairy-journey';

function JourneyImage({ image, priority = false }: { image: { src: string; alt: string }; priority?: boolean }) {
  const small = image.src.replace('.webp', '-720.webp');
  return <img src={image.src} srcSet={small + ' 720w, ' + image.src + ' 1440w'} sizes="(max-width: 820px) calc(100vw - 32px), 58vw" width={1440} height={960} alt={image.alt} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async" />;
}

function ProductShowcase() {
  const [selected, setSelected] = useState<number | null>(null);
  const product = selected === null ? null : productShowcase[selected];
  return (
    <section className="journey-slide journey-products" aria-labelledby="journey-products-title">
      <div className="journey-shell journey-hero-grid">
        <div className="journey-copy">
          <p className="journey-kicker">Chennai dairy <span /> Since {business.established}</p>
          <h1 id="journey-products-title">Fresh dairy for <em>bulk orders.</em></h1>
          <p>From everyday milk to traditional dairy essentials, RSS Milk &amp; Dairy Products brings together quality, experience and personal service for homes and businesses.</p>
          <div className="journey-actions">
            <a href="#enquire" className="journey-button">Enquire about bulk orders</a>
            <a href="#products" className="journey-link">Browse dairy products</a>
          </div>
        </div>
        <div className="journey-product-visual">
          <div className="journey-product-options" role="group" aria-label="Explore our dairy products">
            {productShowcase.map(({ label }, index) => (
              <button key={label} type="button" aria-pressed={selected === index} onClick={() => setSelected(selected === index ? null : index)}>{label}</button>
            ))}
          </div>
          <figure className="journey-product-showcase journey-photo journey-product-photo">
            <JourneyImage image={journeyImages.products} priority />
            <figcaption className="journey-photo-notes" aria-live="polite">
              {product && (
                <div className="journey-photo-anchor" style={{ '--note-x': product.target[0] + '%', '--note-y': product.target[1] + '%' } as React.CSSProperties}>
                  <span className="journey-photo-pin" aria-hidden="true" />
                  <div className="journey-photo-note" key={product.label}>
                    <strong>{product.products.map(({ name }) => name).join(' & ')}</strong>
                    <span>{product.note}</span>
                  </div>
                </div>
              )}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

function CustomerStory() {
  return (
    <figure className="journey-photo journey-customer-photo">
      <JourneyImage image={journeyImages.customers} />
      <span className="journey-customer-location"><MapPin size={15} aria-hidden="true" /> {serviceAreas[0].name}</span>
      <figcaption className="journey-customer-caption">
        <p><Heart size={17} aria-hidden="true" /> Care in every conversation</p>
        <div className="journey-customer-audiences">
          <span><Home size={15} aria-hidden="true" /> For homes</span>
          <span><Building2 size={15} aria-hidden="true" /> For food businesses</span>
        </div>
        <small>Illustrative dairy shop scene</small>
      </figcaption>
    </figure>
  );
}

function AnimatedMetrics({ active }: { active: boolean }) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    if (!active) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (preference.matches) {
      setProgress(1);
      return;
    }
    let frame: number;
    const start = performance.now() + 175;
    const tick = (now: number) => {
      const elapsed = Math.min(Math.max((now - start) / 1050, 0), 1);
      setProgress(1 - (1 - elapsed) ** 3);
      if (elapsed < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active]);

  return (
    <dl className="journey-metrics">
      {journeyMetrics.map(({ value, suffix, label }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd><span className="sr-only">{value}{suffix}</span><span aria-hidden="true">{Math.round(value * progress)}{progress === 1 ? suffix : ''}</span></dd>
        </div>
      ))}
    </dl>
  );
}

function PeopleSlide({ active }: { active: boolean }) {
  return (
    <section className="journey-slide journey-people" id="journey-people" data-visited={active} aria-labelledby="journey-people-title">
      <div className="journey-shell journey-people-grid">
        <div className="journey-copy">
          <p className="journey-kicker">The people we serve</p>
          <h2 id="journey-people-title">From Our Dairy Journey to <em>the People We Serve.</em></h2>
          <p>From a family breakfast to a busy kitchen, we help Chennai households and food businesses find the dairy products they need.</p>
          <AnimatedMetrics key={String(active)} active={active} />
          <a className="journey-link" href={whatsappUrl(whatsappMessage)}>{serviceAreas[0].description}</a>
        </div>
        <CustomerStory />
      </div>
    </section>
  );
}

function ProcessSlide({ selected, setSelected }: { selected: number; setSelected: (index: number) => void }) {
  const step = journeySteps[selected];
  const stepList = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = stepList.current;
    const shown = list?.querySelector<HTMLButtonElement>('[aria-pressed="true"]');
    if (!list || !shown || list.scrollWidth <= list.clientWidth) return;
    const offset = shown.getBoundingClientRect().left - list.getBoundingClientRect().left;
    list.scrollLeft += offset + (shown.clientWidth - list.clientWidth) / 2;
  }, [selected]);

  return (
    <section className="journey-slide journey-process" id="journey-process" aria-labelledby="journey-process-title">
      <div className="journey-shell">
        <div className="journey-process-grid">
          <div className="journey-copy">
            <p className="journey-kicker">From farm to dairy</p>
            <h2 id="journey-process-title">Where Every Dairy <em>Journey Begins.</em></h2>
            <p>Behind every dairy product is a journey of care, experience and responsibility.</p>
            <div className="journey-step-description"><strong>{step.title}</strong><p>{step.detail}</p></div>
          </div>
          <figure className="journey-photo journey-process-photo">
            <JourneyImage key={step.image.src} image={step.image} />
            <figcaption key={step.title}>{step.title} <span aria-hidden="true">&#183;</span> Dairy journey</figcaption>
          </figure>
        </div>
        <ol className="journey-steps" ref={stepList} aria-label="Stages in the dairy journey">
          {journeySteps.map(({ title }, index) => (
            <li key={title}><button type="button" aria-pressed={index === selected} onClick={() => setSelected(index)}><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>{title}</button></li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function DairyJourney() {
  const [slide, setSlide] = useState({ active: 0, previous: -1, direction: 1 });
  const [playing, setPlaying] = useState(false);
  const [processStep, setProcessStep] = useState(0);
  const [available, setAvailable] = useState(false);
  const [hovered, setHovered] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const carousel = root.current;
    if (!carousel) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    const update = () => setAvailable(visible && !document.hidden && !preference.matches);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .2;
      update();
    }, { threshold: .2 });
    const resetHome = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest('a[href="#home"]')) {
        setSlide((current) => current.active === 0 ? current : { active: 0, previous: current.active, direction: -1 });
      }
    };
    observer.observe(carousel);
    document.addEventListener('visibilitychange', update);
    document.addEventListener('click', resetHome);
    preference.addEventListener('change', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
      document.removeEventListener('click', resetHome);
      preference.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    if (!playing || !available || hovered) return;
    const isProcess = slide.active === 2;
    const timer = window.setTimeout(() => {
      if (isProcess && processStep < journeySteps.length - 1) {
        setProcessStep(processStep + 1);
        return;
      }

      const next = (slide.active + 1) % chapters.length;
      if (next === 2) setProcessStep(0);
      setSlide({ active: next, previous: slide.active, direction: 1 });
    }, isProcess ? 2400 : 3000);
    return () => window.clearTimeout(timer);
  }, [available, hovered, playing, processStep, slide.active]);

  const select = (index: number, direction?: number) => {
    setPlaying(false);
    const next = (index + chapters.length) % chapters.length;
    const carousel = root.current;
    const headerBottom = document.querySelector('.rss-header')?.getBoundingClientRect().bottom ?? 0;
    if (carousel && next !== slide.active && carousel.getBoundingClientRect().top < headerBottom) {
      carousel.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
    if (next === 2 && slide.active !== 2) setProcessStep(0);
    setSlide(({ active, previous, direction: currentDirection }) => {
      return next === active
        ? { active, previous, direction: currentDirection }
        : { active: next, previous: active, direction: direction ?? (next > active ? 1 : -1) };
    });
  };

  return (
    <div className="dairy-journey" id="home" ref={root} role="region" aria-roledescription="carousel" aria-label="The dairy journey">
      <div className="journey-playback-control" role="group" aria-label="Slideshow controls">
        {chapters.map(({ id, label }, index) => (
          <button key={id} className="journey-slide-dot" type="button" aria-label={'Show ' + label} aria-current={slide.active === index ? 'true' : undefined}
            onClick={() => select(index)}><span aria-hidden="true" /></button>
        ))}
        <button type="button" className="journey-playback journey-toggle" aria-label={playing ? 'Pause automatic rotation' : 'Play automatic rotation'}
          onClick={() => { setHovered(false); setPlaying((value) => !value); }}>
          {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
        </button>
      </div>
      <div className="journey-viewport"
        onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHovered(true); }}
        onPointerLeave={(event) => { if (event.pointerType === 'mouse') setHovered(false); }}
        onFocusCapture={() => setPlaying(false)}
        onTouchStart={(event) => {
          setPlaying(false);
          const touch = event.touches[0];
          touchStart.current = { x: touch.clientX, y: touch.clientY };
        }}
        onTouchEnd={(event) => {
          const start = touchStart.current;
          const touch = event.changedTouches[0];
          touchStart.current = null;
          if (!start) return;
          const dx = touch.clientX - start.x;
          const dy = touch.clientY - start.y;
          if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.35) {
            const direction = dx < 0 ? 1 : -1;
            select(slide.active + direction, direction);
          }
        }}
        onTouchCancel={() => { touchStart.current = null; }}
        style={{ '--journey-direction': slide.direction } as React.CSSProperties}>
        {[<ProductShowcase key="products" />, <PeopleSlide key="people" active={slide.active === 1} />, <ProcessSlide key="process" selected={processStep} setSelected={(index) => { setPlaying(false); setProcessStep(index); }} />].map((content, index) => {
          const current = index === slide.active;
          const state = current ? (slide.previous === -1 ? 'initial' : 'entering') : index === slide.previous ? 'leaving' : 'hidden';
          return (
            <div key={chapters[index].id} id={'journey-panel-' + index} className="journey-panel" data-state={state} aria-hidden={!current} aria-label={chapters[index].label + ', ' + (index + 1) + ' of ' + chapters.length} aria-roledescription="slide" role="group" {...(!current ? { inert: '' } : {})}>
              {content}
            </div>
          );
        })}
      </div>
    </div>
  );
}

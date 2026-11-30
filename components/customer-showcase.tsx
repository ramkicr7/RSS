'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { customers } from '@/lib/customers';

function CustomerCard({ customer, duplicate }: { customer: (typeof customers)[number]; duplicate: boolean }) {
  const { name, area, story, photo } = customer;
  const [photoFailed, setPhotoFailed] = useState(false);
  return (
    <li className="customer-card" aria-hidden={duplicate || undefined}>
      {photo && !photoFailed && (
        <figure className="customer-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo.url} alt="" loading="lazy" decoding="async" onError={() => setPhotoFailed(true)} />
        </figure>
      )}
      <div className="customer-caption">
        {area && <p className="customer-area">{area}</p>}
        <h3>{name}</h3>
        <p>{story}</p>
      </div>
    </li>
  );
}

export function CustomerShowcase() {
  const track = useRef<HTMLUListElement>(null);
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPlaying(!motion.matches);
    update();
    motion.addEventListener('change', update);

    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (track.current) observer.observe(track.current);
    return () => {
      motion.removeEventListener('change', update);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const list = track.current;
    if (!list || !playing || hovered || !visible) return;
    const first = list.children[0] as HTMLElement;
    const copy = list.children[customers.length] as HTMLElement;
    let position = list.scrollLeft;
    let previous = 0;
    let frame = 0;

    const advance = (time: number) => {
      const loopWidth = copy.offsetLeft - first.offsetLeft;
      if (previous && loopWidth > 0) {
        position = (position + Math.min(time - previous, 50) * 0.045) % loopWidth;
        list.scrollLeft = position;
      }
      previous = time;
      frame = requestAnimationFrame(advance);
    };

    frame = requestAnimationFrame(advance);
    return () => cancelAnimationFrame(frame);
  }, [playing, hovered, visible]);

  function move(direction: number) {
    const list = track.current;
    if (!list) return;
    setPlaying(false);
    const first = list.children[0] as HTMLElement;
    const second = list.children[1] as HTMLElement;
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
    list.scrollBy({ left: direction * (second.offsetLeft - first.offsetLeft), behavior });
  }

  return (
    <section id="customers" className="customer-showcase" aria-labelledby="customer-title">
      <div className="section-shell">
        <header className="customer-heading">
          <div>
            <h2 id="customer-title">Our trusted <em>customers</em></h2>
            <p>From bulk dairy orders for an engineering institute to Chennai caf?s and temples, meet the customers we are proud to serve.</p>
          </div>
          <a className="journey-button" href="#enquire">Enquire about bulk orders</a>
        </header>
        <div className="customer-controls">
          <button type="button" aria-label="Previous customer" aria-controls="customer-track" onClick={() => move(-1)}><ChevronLeft aria-hidden="true" /></button>
          <button type="button" aria-label={playing ? 'Pause slideshow' : 'Play slideshow'} aria-controls="customer-track" onClick={() => setPlaying(!playing)}>{playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}</button>
          <button type="button" aria-label="Next customer" aria-controls="customer-track" onClick={() => move(1)}><ChevronRight aria-hidden="true" /></button>
        </div>
        <ul id="customer-track" className="customer-track" ref={track} tabIndex={0} aria-label="Customer stories"
          onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHovered(true); }}
          onPointerLeave={() => setHovered(false)}
          onPointerDown={() => setPlaying(false)}
          onFocus={() => setPlaying(false)}
          onKeyDown={(event) => {
            if (event.target !== event.currentTarget || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
            event.preventDefault();
            move(event.key === 'ArrowLeft' ? -1 : 1);
          }}>
          {customers.map((customer) => <CustomerCard key={customer.name} customer={customer} duplicate={false} />)}
          {customers.map((customer) => <CustomerCard key={'repeat-' + customer.name} customer={customer} duplicate />)}
        </ul>
      </div>
    </section>
  );
}

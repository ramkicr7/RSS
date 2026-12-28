'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AboutStoryArt } from './about-story-art';

const chapters = [
  {
    label: 'The beginning',
    title: 'How our dairy',
    emphasis: 'began.',
    scene: 'family',
    copy: [
      'Our family started RSS Milk & Dairy Products in 2018 to earn a steady living. We looked after each batch and listened to what customers needed from one delivery to the next.',
      'As customers came back and told their neighbours, the dairy grew by word of mouth.',
    ],
  },
  {
    label: 'Work',
    title: 'From our dairy',
    emphasis: 'to Chennai tables.',
    scene: 'table',
    copy: [
      'We supply milk, curd and paneer to households and businesses across Chennai. We check each batch and plan deliveries around our ’ daily needs.',
      'For the families we serve, that means milk for breakfast, curd with lunch and paneer for dinner.',
    ],
  },
] as const;

export function AboutSection() {
  const [active, setActive] = useState(0);

  return (
    <section id="story" className="about-story" aria-labelledby="about-title">
      <div className="section-shell">
        <h2 id="about-title">The story of <em>our family dairy.</em></h2>
        <div className="about-story-nav" role="group" aria-label="Story chapters">
          {chapters.map(({ label }, index) => (
            <button key={label} type="button" aria-controls="about-chapter" aria-current={index === active ? 'step' : undefined} onClick={() => setActive(index)}>
              {label}
            </button>
          ))}
        </div>
        <div id="about-chapter" aria-live="polite" aria-atomic="true">
          {chapters.map(({ label, title, emphasis, scene, copy }, index) => (
            <article key={label} className="about-story-layout" hidden={index !== active} aria-labelledby={`about-chapter-${index}`}>
              <figure className="about-story-image">
                <AboutStoryArt scene={scene} />
              </figure>
              <div className="about-story-copy">
                <h3 id={`about-chapter-${index}`}>{title} <em>{emphasis}</em></h3>
                {copy.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </article>
          ))}
        </div>
        <div className="about-story-controls">
          <button type="button" aria-label="Previous story chapter" aria-controls="about-chapter" onClick={() => setActive((active + chapters.length - 1) % chapters.length)}><ChevronLeft aria-hidden="true" /></button>
          <span aria-hidden="true">{active + 1} / {chapters.length}</span>
          <button type="button" aria-label="Next story chapter" aria-controls="about-chapter" onClick={() => setActive((active + 1) % chapters.length)}><ChevronRight aria-hidden="true" /></button>
        </div>
      </div>
    </section>
  );
}

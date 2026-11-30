'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { aboutEducation } from '@/lib/about-story';
import { AboutStoryArt } from './about-story-art';

const chapters = [
  {
    label: 'The beginning',
    title: 'A family idea they',
    emphasis: 'made their livelihood.',
    scene: 'family',
    copy: [
      `In 2018, as ${aboutEducation.name} was starting college, he and his mother started RSS Milk & Dairy Products to support their family. They took on the work together, looking after each batch and paying attention to what customers needed from one delivery to the next.`,
      'The business grew when customers came back and told their neighbours. Every repeat order gave mother and son another chance to prove that people could count on them.',
    ],
  },
  {
    label: 'Tharun’s education',
    title: 'From the classroom',
    emphasis: 'to the dairy counter.',
    scene: 'study',
    copy: [
      'Tharun helped run the family dairy while studying computer applications, then went on to earn his master’s in data science.',
      'His studies gave him a way to think about patterns, planning and decisions. Working alongside his mother gave those ideas a practical purpose. He could ask better questions about the business he already knew through its customers and its daily work.',
    ],
  },
  {
    label: 'Their work today',
    title: 'From their dairy',
    emphasis: 'to Chennai tables.',
    scene: 'table',
    copy: [
      'Today, Tharun carries forward the habits that earned the dairy its first repeat customers. He keeps quality and dependable service at the centre of the business, whether the order is for a household or a local business.',
      'The work shows up in familiar meals. Milk for breakfast, curd with lunch and paneer for dinner are everyday ways families can include dairy in a balanced diet. Making those staples easy to count on is what keeps the family’s original idea relevant today.',
    ],
  },
] as const;

export function AboutSection() {
  const [active, setActive] = useState(0);

  return (
    <section id="story" className="about-story" aria-labelledby="about-title">
      <div className="section-shell">
        <h2 id="about-title">A mother and son, <em>a family dairy.</em></h2>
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
                {index === 1 && (
                  <dl className="about-story-degrees">
                    {aboutEducation.degrees.map(({ title, school }) => (
                      <div key={title}><dt>{title}</dt><dd>{school}</dd></div>
                    ))}
                  </dl>
                )}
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

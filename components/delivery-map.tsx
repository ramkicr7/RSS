'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Compass, MapPin, MessageCircle } from 'lucide-react';
import { whatsappUrl } from '@/lib/business';
import { deliveryDistricts, deliveryMapLinks } from '@/lib/delivery-areas';
import { districtMap } from '@/lib/delivery-cartography';

export function DeliveryMap() {
  const [streetMap, setStreetMap] = useState(false);
  const [selection, setSelection] = useState({ district: 0, place: 0 });
  const district = deliveryDistricts[selection.district];
  const place = district.places[selection.place];
  const map = deliveryMapLinks(place);
  const overview = useRef<HTMLDivElement>(null);
  const [aspect, setAspect] = useState(1.45);
  const districtGraphic = useMemo(() => districtMap(district.name, aspect), [district.name, aspect]);

  useEffect(() => {
    const element = overview.current;
    if (!element) return;
    const observer = new ResizeObserver(([{ contentRect }]) => {
      if (contentRect.height > 0) setAspect(contentRect.width / contentRect.height);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [streetMap]);
  const deliveryEnquiry = whatsappUrl(
    'Hello RSS Milk & Dairy Products. Could you confirm dairy delivery availability near ' +
    place.name + (place.name === district.name || place.name === district.name + ' district' ? '' : ', ' + district.name) +
    '?\n\nMy locality and PIN code:\nProducts needed:',
  );

  const move = (direction: number) => {
    const next = selection.place + direction;
    if (next >= 0 && next < district.places.length) {
      setSelection({ ...selection, place: next });
      return;
    }
    const nextDistrict = (selection.district + direction + deliveryDistricts.length) % deliveryDistricts.length;
    setSelection({ district: nextDistrict, place: direction > 0 ? 0 : deliveryDistricts[nextDistrict].places.length - 1 });
  };

  return (
    <section id="delivery" className="delivery-section" aria-labelledby="delivery-title">
      <div className="journey-shell delivery-grid">
        <div className="delivery-copy">
          <p className="journey-kicker"><MapPin size={16} aria-hidden="true" /> Delivery enquiries</p>
          <h2 id="delivery-title">Check delivery <em>near you.</em></h2>
          <p>Choose a location, then share your locality and PIN code on WhatsApp so we can confirm delivery to your address.</p>
          <div className="delivery-districts" role="group" aria-label="Select district">
            {deliveryDistricts.map(({ name }, index) => (
              <button key={name} type="button" aria-pressed={selection.district === index} onClick={() => setSelection({ district: index, place: 0 })}>{name}</button>
            ))}
          </div>
          {district.places.length > 1 && (
            <label className="delivery-select">
              {district.name} location
              <select value={selection.place} onChange={(event) => setSelection({ ...selection, place: Number(event.target.value) })}>
                {district.places.map(({ name }, index) => <option key={name} value={index}>{name}{index === 0 ? ' overview' : ''}</option>)}
              </select>
            </label>
          )}
          <a className="journey-button delivery-enquiry" href={deliveryEnquiry}><MessageCircle size={18} aria-hidden="true" /> Enquire to know about delivery</a>
          <a className="delivery-directory" href={district.directory}>{district.name} district directory</a>
        </div>
        <div className="delivery-map-card">
          <div className="delivery-map-toolbar">
            <div className="delivery-map-title" aria-live="polite"><MapPin size={19} aria-hidden="true" /><strong>{place.name}</strong></div>
            <div className="delivery-map-arrows">
              <button type="button" aria-label="Previous map location" onClick={() => move(-1)}><ChevronLeft size={21} aria-hidden="true" /></button>
              <button type="button" aria-label="Next map location" onClick={() => move(1)}><ChevronRight size={21} aria-hidden="true" /></button>
            </div>
          </div>
          {streetMap ? (
            <iframe className="delivery-map-frame" title={'OpenStreetMap of ' + place.name} src={map.embed} loading="lazy" />
          ) : (
            <div className="delivery-map-frame delivery-overview" ref={overview} role="group" aria-label={district.name + ' district map'}>
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="delivery-map-land" aria-hidden="true">
                {districtGraphic.districts.filter(({ name }) => name !== district.name).map(({ name, path }) => <path key={name} className="delivery-district-neighbor" d={path} fillRule="evenodd" />)}
                <path className="delivery-district-outline" d={districtGraphic.districts.find(({ name }) => name === district.name)?.path} fillRule="evenodd" />
              </svg>
              <span className="delivery-map-compass" aria-hidden="true"><Compass size={19} /> N</span>
              {district.places.slice(1).map((location, index) => {
                const active = selection.place === index + 1;
                const { x, y } = districtGraphic.point(location.latitude, location.longitude);
                return (
                  <button key={location.name} type="button"
                    className="delivery-marker" data-active={active}
                    data-label-side={location.labelSide ?? (index % 2 === 0 ? 'below' : 'above')}
                    style={{ left: x + '%', top: y + '%' }}
                    aria-label={'Show ' + location.name}
                    aria-pressed={active}
                    onClick={() => setSelection({ ...selection, place: index + 1 })}>
                    <MapPin size={active ? 21 : 14} aria-hidden="true" />
                    <span>{location.name}</span>
                  </button>
                );
              })}
              <span className="delivery-map-key" aria-hidden="true"><i /> District boundary</span>
            </div>
          )}
          <div className="delivery-map-footer">
            <button type="button" className="delivery-map-toggle" aria-pressed={streetMap} onClick={() => setStreetMap((value) => !value)}>{streetMap ? 'Regional overview' : 'Show street map'}</button>
            <a href={map.full} target="_blank" rel="noreferrer">Open in OpenStreetMap</a>
          </div>
          <div className="delivery-map-credit"><a href="/maps/delivery-boundaries.json">Boundary data</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a></div>
        </div>
      </div>
    </section>
  );
}

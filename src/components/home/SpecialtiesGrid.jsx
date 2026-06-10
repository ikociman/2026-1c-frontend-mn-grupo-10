import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SPECIALTIES } from '../../constants/specialties';
import { Container } from '../ui';
import SpecialtyCard from './SpecialtyCard';
import styles from './SpecialtiesGrid.module.css';

export default function SpecialtiesGrid() {
  const trackRef = useRef(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const updateScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const { scrollLeft, scrollWidth, clientWidth } = track;
    const maxScroll = scrollWidth - clientWidth;
    const slideWidth = track.querySelector(`.${styles.slide}`)?.clientWidth ?? clientWidth;
    const gap = parseFloat(getComputedStyle(track).gap) || 0;

    setCanScrollPrev(scrollLeft > 4);
    setCanScrollNext(scrollLeft < maxScroll - 4);

    const index = Math.round(scrollLeft / (slideWidth + gap));
    setActiveIndex(Math.min(index, SPECIALTIES.length - 1));
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    updateScrollState();

    track.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);

    return () => {
      track.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [updateScrollState]);

  const scrollBySlide = (direction) => {
    const track = trackRef.current;
    if (!track) return;

    const slide = track.querySelector(`.${styles.slide}`);
    if (!slide) return;

    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    const distance = (slide.clientWidth + gap) * direction;

    track.scrollBy({ left: distance, behavior: 'smooth' });
  };

  const scrollToIndex = (index) => {
    const track = trackRef.current;
    if (!track) return;

    const slide = track.querySelector(`.${styles.slide}`);
    if (!slide) return;

    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    const distance = (slide.clientWidth + gap) * index;

    track.scrollTo({ left: distance, behavior: 'smooth' });
  };

  return (
    <section className={styles.section} aria-labelledby="specialties-heading">
      <Container>
        <div className={styles.header}>
          <h2 id="specialties-heading" className={styles.heading}>
            Especialidades Médicas
          </h2>
          <div className={styles.controls}>
            <button
              type="button"
              className={styles.controlBtn}
              onClick={() => scrollBySlide(-1)}
              disabled={!canScrollPrev}
              aria-label="Especialidad anterior"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={styles.controlBtn}
              onClick={() => scrollBySlide(1)}
              disabled={!canScrollNext}
              aria-label="Especialidad siguiente"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className={styles.viewport}>
          <div
            ref={trackRef}
            className={styles.track}
            role="list"
            aria-label="Carrusel de especialidades médicas"
          >
            {SPECIALTIES.map((specialty) => (
              <div key={specialty.id} className={styles.slide}>
                <SpecialtyCard {...specialty} />
              </div>
            ))}
          </div>
        </div>

        <div className={styles.dots} role="tablist" aria-label="Indicadores del carrusel">
          {SPECIALTIES.map((specialty, index) => (
            <button
              key={specialty.id}
              type="button"
              role="tab"
              className={`${styles.dot} ${activeIndex === index ? styles.dotActive : ''}`}
              aria-label={`Ir a ${specialty.name}`}
              aria-selected={activeIndex === index}
              onClick={() => scrollToIndex(index)}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

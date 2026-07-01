import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getProcedures } from '@/services/proceduresService.js';
import { Container } from '@/components/ui';
import SpecialtyCard from './SpecialtyCard';
import SpecialtyCardSkeleton from './SpecialtyCardSkeleton';
import styles from './SpecialtiesGrid.module.css';

const SKELETON_ITEMS = [1, 2, 3, 4];
const ITEMS_PER_PAGE = 3;

function mapProcedureToSpecialty(procedure) {
  return {
    id: procedure._id ?? procedure.code,
    name: procedure.name,
    bookingSearch: procedure.name,
    image: procedure.imageUrl,
    imageAlt: procedure.name,
    description: procedure.description ?? '',
  };
}

export default function SpecialtiesGrid() {
  const trackRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const [specialties, setSpecialties] = useState([]);
  const [error, setError] = useState(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [activePage, setActivePage] = useState(0);

  const itemCount = isLoading ? SKELETON_ITEMS.length : specialties.length;
  const pageCount = Math.max(Math.ceil(itemCount / ITEMS_PER_PAGE), 1);

  useEffect(() => {
    let cancelled = false;
    const fetchSpecialties = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const procedures = await getProcedures();
        if (!cancelled) setSpecialties(procedures.map(mapProcedureToSpecialty));
      } catch {
        if (!cancelled) setError('No se pudieron cargar las especialidades.');
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    fetchSpecialties();
    return () => { cancelled = true; };
  }, []);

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
    const page = Math.floor(index / ITEMS_PER_PAGE);
    setActivePage(Math.min(page, pageCount - 1));
  }, [pageCount]);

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
  }, [updateScrollState, isLoading, specialties]);

  const scrollByPage = (direction) => {
    const track = trackRef.current;
    if (!track || isLoading) return;

    const slide = track.querySelector(`.${styles.slide}`);
    if (!slide) return;

    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    const distance = (slide.clientWidth + gap) * ITEMS_PER_PAGE * direction;

    track.scrollBy({ left: distance, behavior: 'smooth' });
  };

  const scrollToPage = (page) => {
    const track = trackRef.current;
    if (!track || isLoading) return;

    const slide = track.querySelector(`.${styles.slide}`);
    if (!slide) return;

    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    const distance = (slide.clientWidth + gap) * page * ITEMS_PER_PAGE;

    track.scrollTo({ left: distance, behavior: 'smooth' });
  };

  if (error) {
    return (
      <section className={styles.section} aria-labelledby="specialties-heading">
        <Container>
          <div className={styles.header}>
            <h2 id="specialties-heading" className={styles.heading}>
              Especialidades Médicas
            </h2>
          </div>
          <p role="alert" className={styles.error}>{error}</p>
        </Container>
      </section>
    );
  }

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
              onClick={() => scrollByPage(-1)}
              disabled={isLoading || !canScrollPrev}
              aria-label="Página anterior"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={styles.controlBtn}
              onClick={() => scrollByPage(1)}
              disabled={isLoading || !canScrollNext}
              aria-label="Página siguiente"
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
            aria-busy={isLoading}
            aria-live="polite"
            aria-label={
              isLoading
                ? 'Cargando especialidades médicas'
                : 'Carrusel de especialidades médicas'
            }
          >
            {isLoading
              ? SKELETON_ITEMS.map((num) => (
                  <div key={num} className={styles.slide}>
                    <SpecialtyCardSkeleton />
                  </div>
                ))
              : specialties.map((specialty) => (
                  <div key={specialty.id} className={styles.slide}>
                    <SpecialtyCard {...specialty} />
                  </div>
                ))}
          </div>
        </div>

        <div
          className={styles.dots}
          role="tablist"
          aria-label={isLoading ? 'Cargando indicadores' : 'Indicadores del carrusel'}
        >
          {isLoading
            ? Array.from({ length: Math.ceil(SKELETON_ITEMS.length / ITEMS_PER_PAGE) }).map((_, num) => (
                <span key={num} className={`${styles.dotSkeleton} ${styles.pulse}`} aria-hidden="true" />
              ))
            : Array.from({ length: pageCount }).map((_, page) => (
                <button
                  key={page}
                  type="button"
                  role="tab"
                  className={`${styles.dot} ${activePage === page ? styles.dotActive : ''}`}
                  aria-label={`Ir a la página ${page + 1}`}
                  aria-selected={activePage === page}
                  onClick={() => scrollToPage(page)}
                />
              ))}
        </div>
      </Container>
    </section>
  );
}

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import { services } from '../data/services';

const AUTO_SLIDE_INTERVAL_MS = 3500;
const SWIPE_THRESHOLD_PX = 45;

function getVisibleCardsCount() {
  if (typeof window === 'undefined') return 3;
  if (window.innerWidth <= 768) return 1;
  if (window.innerWidth <= 1024) return 2;
  return 3;
}

export default function Services({ onSelectService }) {
  const total = services.length;
  const slides = useMemo(() => [...services, ...services, ...services], []);

  const [visibleCount, setVisibleCount] = useState(getVisibleCardsCount);
  const [trackIndex, setTrackIndex] = useState(total);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isTouching, setIsTouching] = useState(false);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [timerResetKey, setTimerResetKey] = useState(0);

  const trackRef = useRef(null);
  const touchStartRef = useRef({ x: 0, y: 0, isHorizontal: null });

  useEffect(() => {
    const updateVisibleCount = () => {
      setVisibleCount(getVisibleCardsCount());
    };
    updateVisibleCount();
    window.addEventListener('resize', updateVisibleCount, { passive: true });
    return () => window.removeEventListener('resize', updateVisibleCount);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => setPrefersReducedMotion(mediaQuery.matches);
    syncPreference();
    mediaQuery.addEventListener('change', syncPreference);
    return () => mediaQuery.removeEventListener('change', syncPreference);
  }, []);

  // Re-enable CSS transition right after an invisible loop normalization snap
  useEffect(() => {
    if (transitionEnabled) return undefined;
    let raf2 = null;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setTransitionEnabled(true);
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      if (raf2 !== null) cancelAnimationFrame(raf2);
    };
  }, [transitionEnabled]);

  const normalizeIfNeeded = useCallback(
    (idx) => ((idx % total) + total) % total + total,
    [total]
  );

  const stepBy = useCallback(
    (delta, isManual = false) => {
      if (isManual) {
        setTimerResetKey((prev) => prev + 1);
      }

      setTrackIndex((prev) => {
        const next = prev + delta;
        // Guard against rapid clicks exceeding the 3x cloned buffer
        if (next >= total * 3 - visibleCount || next <= 0) {
          return normalizeIfNeeded(next);
        }
        return next;
      });
      setTransitionEnabled(!prefersReducedMotion);
    },
    [normalizeIfNeeded, prefersReducedMotion, total, visibleCount]
  );

  const handleNext = useCallback(() => stepBy(1, true), [stepBy]);
  const handlePrev = useCallback(() => stepBy(-1, true), [stepBy]);

  const handleSelectDot = (dotIndex) => {
    setTimerResetKey((prev) => prev + 1);
    setTransitionEnabled(!prefersReducedMotion);
    setTrackIndex(total + dotIndex);
  };

  const handleTransitionEnd = (event) => {
    if (event.target !== trackRef.current || event.propertyName !== 'transform') {
      return;
    }

    if (trackIndex >= total * 2 || trackIndex < total) {
      setTransitionEnabled(false);
      setTrackIndex(normalizeIfNeeded(trackIndex));
    }
  };

  // Automatic infinite sliding (pauses on hover, focus, touch, hidden tab, or reduced motion)
  useEffect(() => {
    if (prefersReducedMotion || isHovered || isFocused || isTouching) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      if (document.hidden) return;
      stepBy(1, false);
    }, AUTO_SLIDE_INTERVAL_MS);

    return () => window.clearInterval(intervalId);
  }, [
    isFocused,
    isHovered,
    isTouching,
    prefersReducedMotion,
    stepBy,
    timerResetKey,
  ]);

  // Touch / swipe gestures for mobile & tablet
  const handleTouchStart = (event) => {
    const touch = event.touches[0];
    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      isHorizontal: null,
    };
    setIsTouching(true);
    setDragOffsetPx(0);
  };

  const handleTouchMove = (event) => {
    const touch = event.touches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;

    if (touchStartRef.current.isHorizontal === null) {
      if (Math.abs(dx) > 8 || Math.abs(dy) > 8) {
        touchStartRef.current.isHorizontal = Math.abs(dx) > Math.abs(dy);
      }
    }

    if (touchStartRef.current.isHorizontal) {
      setDragOffsetPx(Math.max(-140, Math.min(140, dx)));
    }
  };

  const handleTouchEnd = () => {
    const dx = dragOffsetPx;
    setDragOffsetPx(0);
    setIsTouching(false);

    if (
      touchStartRef.current.isHorizontal &&
      Math.abs(dx) >= SWIPE_THRESHOLD_PX
    ) {
      if (dx < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartRef.current.isHorizontal = null;
  };

  const activeDotIndex = ((trackIndex % total) + total) % total;
  const isAutoPaused = isHovered || isFocused || isTouching || prefersReducedMotion;

  return (
    <section id="services" className="section section--alt services-section">
      <div className="services-section__ambient" aria-hidden="true" />
      <div className="container">
        <div className="services-header-row">
          <SectionHeading
            eyebrow="Services"
            title={
              <>
                What We{' '}
                <span className="highlight section-heading__accent">
                  Create
                </span>
              </>
            }
            subtitle="From intimate celebration invitations to full-scale event hubs and business websites, every build is crafted around your story."
          />

          <div className="services-status" aria-live="polite">
            <span
              className={`services-status__dot ${
                isAutoPaused ? 'services-status__dot--paused' : ''
              }`}
              aria-hidden="true"
            />
            <span className="services-status__count">
              {String(activeDotIndex + 1).padStart(2, '0')} /{' '}
              {String(total).padStart(2, '0')}
            </span>
          </div>
        </div>

        <motion.div
          className="services-carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="KSD Digital Studio Services"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={() => setIsFocused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsFocused(false);
            }
          }}
        >
          <button
            type="button"
            className="services-carousel__arrow services-carousel__arrow--prev services-carousel__arrow--desktop"
            onClick={handlePrev}
            aria-label="Previous service"
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>

          <div
            className="services-carousel__viewport"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
          >
            <div
              ref={trackRef}
              className={`services-carousel__track ${
                transitionEnabled && !isTouching
                  ? 'services-carousel__track--animated'
                  : ''
              }`}
              style={{
                '--visible-cards': visibleCount,
                transform: `translate3d(calc(${
                  (-trackIndex * 100) / visibleCount
                }% + ${dragOffsetPx}px), 0, 0)`,
              }}
              onTransitionEnd={handleTransitionEnd}
            >
              {slides.map((service, idx) => {
                const logicalIndex = idx % total;
                return (
                  <div
                    key={`${service.id}-${idx}`}
                    className="services-carousel__slide"
                    aria-hidden={
                      idx < trackIndex || idx >= trackIndex + visibleCount
                    }
                  >
                    <ServiceCard
                      service={service}
                      index={logicalIndex}
                      isActive={idx === trackIndex}
                      onSelect={onSelectService}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            className="services-carousel__arrow services-carousel__arrow--next services-carousel__arrow--desktop"
            onClick={handleNext}
            aria-label="Next service"
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>

          <div className="services-carousel__controls">
            <button
              type="button"
              className="services-carousel__arrow services-carousel__arrow--mobile"
              onClick={handlePrev}
              aria-label="Previous service"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>

            <div
              className="services-carousel__dots"
              role="tablist"
              aria-label="Choose a service slide"
            >
              {services.map((service, index) => {
                const isActive = index === activeDotIndex;
                return (
                  <button
                    key={service.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Go to ${service.title}`}
                    className={`services-carousel__dot ${
                      isActive ? 'services-carousel__dot--active' : ''
                    }`}
                    onClick={() => handleSelectDot(index)}
                  />
                );
              })}
            </div>

            <button
              type="button"
              className="services-carousel__arrow services-carousel__arrow--mobile"
              onClick={handleNext}
              aria-label="Next service"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

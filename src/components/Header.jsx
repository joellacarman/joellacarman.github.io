import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { OPENER_CONFIG, playOpener, applyWordFinalState } from './openerAnimation';
import { useHeader } from '../context/HeaderContext';
import './Header.scss';

const { words } = OPENER_CONFIG;

const openerReturnScrollBuffer = 200;


export function Header({ publications, isFontListLoaded, onPublicationSelect }) {
  const headerRef = useRef(null);
  const headerNameRef = useRef(null);
  const openerNameRef = useRef(null);
  const openerWordRefs = useRef([]);
  const openerWordAnimationsRef = useRef([]);
  const openerNameAnimationRef = useRef(null);
  const openerAnimationRunRef = useRef(0);
  const scrollTransitionTimeoutRef = useRef(null);
  const contentTransitionTimeoutRef = useRef(null);
  const returnNameFrameRef = useRef(null);
  const returnNameToOpenerRef = useRef(false);
  const hasScrolledRef = useRef(false);
  const topScrollAccumulatorRef = useRef(0);
  const lastTouchYRef = useRef(null);
  const contentTransitionInProgressRef = useRef(false);
  const lockedScrollPositionRef = useRef(null);
  const { setHeaderHeight, closeLightbox } = useHeader();
  const [hasScrolled, setHasScrolled] = useState(false);
  const [showSiteHeader, setShowSiteHeader] = useState(false);
  const [nameTransform, setNameTransform] = useState(null);
  const [nameEntranceComplete, setNameEntranceComplete] = useState(false);
  const [showOpenerName, setShowOpenerName] = useState(true);

  const setOpenerWordsToFinalPositions = () => {
    applyWordFinalState(
      openerWordRefs.current,
      window.matchMedia('(max-width: 1015px)').matches,
    );
  };

  const handlePublicationSelect = (publicationId) => {
    if (closeLightbox()) {
      window.requestAnimationFrame(() => onPublicationSelect(publicationId));
      return;
    }

    onPublicationSelect(publicationId);
  };

  const getNameTransform = (sourceElement = openerNameRef.current) => {
    const targetElement = headerNameRef.current;
    if (!sourceElement || !targetElement) return null;

    const previousTransform = sourceElement.style.transform;
    const previousTransition = sourceElement.style.transition;
    sourceElement.style.transition = 'none';
    sourceElement.style.transform = 'translate(-50%, -50%)';
    const source = sourceElement.getBoundingClientRect();
    const target = targetElement.getBoundingClientRect();
    sourceElement.style.transform = previousTransform;
    sourceElement.style.transition = previousTransition;

    if (!source.width || !source.height) return null;

    const scale = Math.min(target.width / source.width, target.height / source.height);
    const sourceX = source.left + source.width / 2;
    const sourceY = source.top + source.height / 2;
    const targetX = target.left + target.width / 2;
    const targetY = target.top + target.height / 2;

    return `translate(-50%, -50%) translate(${targetX - sourceX}px, ${
      targetY - sourceY
    }px) scale(${scale})`;
  };

  useLayoutEffect(() => {
    const updateHeight = () => {
      if (headerRef.current) {
        setHeaderHeight(headerRef.current.getBoundingClientRect().height);
      }
    };

    updateHeight();
    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, [setHeaderHeight]);

  useLayoutEffect(() => {
    if (!returnNameToOpenerRef.current || !showOpenerName) return undefined;

    const transform = getNameTransform();
    if (!transform) {
      returnNameToOpenerRef.current = false;
      return undefined;
    }

    setNameTransform(transform);
    returnNameFrameRef.current = window.requestAnimationFrame(() => {
      setNameTransform(null);
      returnNameFrameRef.current = null;
      returnNameToOpenerRef.current = false;
    });

    return () => {
      window.cancelAnimationFrame(returnNameFrameRef.current);
      returnNameFrameRef.current = null;
    };
  }, [hasScrolled, showOpenerName]);

  useEffect(() => {
    if (!isFontListLoaded) return undefined;

    const runId = openerAnimationRunRef.current + 1;
    openerAnimationRunRef.current = runId;
    const isCurrentRun = () => openerAnimationRunRef.current === runId;
    const isMobile = window.matchMedia('(max-width: 1015px)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const name = openerNameRef.current;

    if (reducedMotion) {
      setOpenerWordsToFinalPositions();
      setNameEntranceComplete(true);
      return () => {
        if (openerAnimationRunRef.current === runId) openerAnimationRunRef.current += 1;
      };
    }

    const opener = playOpener({
      wordEls: openerWordRefs.current,
      nameEl: name,
      isMobile,
    });
    openerWordAnimationsRef.current = [opener]; // your scroll/cleanup code calls .complete() on this
    opener.finished.then((ranToEnd) => {
      if (!isCurrentRun() || !ranToEnd) return;
      name.style.left = '';
      name.style.opacity = '';
      openerWordAnimationsRef.current = [];
      setOpenerWordsToFinalPositions();
      setNameEntranceComplete(true);
    });

    return () => {
      if (openerAnimationRunRef.current === runId) openerAnimationRunRef.current += 1;
      openerWordAnimationsRef.current.forEach((animation) => animation.complete());
      openerWordAnimationsRef.current = [];
      openerNameAnimationRef.current?.complete();
      openerNameAnimationRef.current = null;
    };
  }, [isFontListLoaded]);

  useEffect(() => {
    if (!isFontListLoaded || (!nameEntranceComplete && !hasScrolled)) return undefined;

    const updateWordPositions = () => setOpenerWordsToFinalPositions();
    window.addEventListener('resize', updateWordPositions);
    return () => window.removeEventListener('resize', updateWordPositions);
  }, [hasScrolled, isFontListLoaded, nameEntranceComplete]);

  useEffect(() => {
    if (!isFontListLoaded) return undefined;

    const finishContentTransition = () => {
      contentTransitionInProgressRef.current = false;
      lockedScrollPositionRef.current = null;
      window.removeEventListener('wheel', preventScrollInput, true);
      window.removeEventListener('touchmove', preventScrollInput, true);
      window.removeEventListener('keydown', preventScrollKey, true);
    };

    const preventScrollInput = (event) => {
      event.preventDefault();
    };

    const preventScrollKey = (event) => {
      const target = event.target;
      const isEditable = target instanceof HTMLElement
        && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName));
      const scrollKeys = ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '];

      if (!isEditable && scrollKeys.includes(event.key)) {
        event.preventDefault();
      }
    };

    const handleScroll = () => {
      if (contentTransitionInProgressRef.current) {
        const lockedPosition = lockedScrollPositionRef.current;
        if (lockedPosition !== null && window.scrollY !== lockedPosition) {
          window.scrollTo(0, lockedPosition);
        }
        return;
      }

      if (window.scrollY <= 1) {
        if (!hasScrolledRef.current
          || topScrollAccumulatorRef.current < openerReturnScrollBuffer) return;

        topScrollAccumulatorRef.current = 0;
        window.clearTimeout(scrollTransitionTimeoutRef.current);
        window.clearTimeout(contentTransitionTimeoutRef.current);
        window.cancelAnimationFrame(returnNameFrameRef.current);
        returnNameFrameRef.current = null;
        scrollTransitionTimeoutRef.current = null;
        contentTransitionTimeoutRef.current = null;
        finishContentTransition();
        hasScrolledRef.current = false;
        setHasScrolled(false);
        setShowSiteHeader(false);
        returnNameToOpenerRef.current = true;
        setShowOpenerName(true);
        return;
      }

      topScrollAccumulatorRef.current = 0;
      if (hasScrolledRef.current) return;

      window.cancelAnimationFrame(returnNameFrameRef.current);
      returnNameFrameRef.current = null;
      returnNameToOpenerRef.current = false;
      openerAnimationRunRef.current += 1;
      openerWordAnimationsRef.current.forEach((animation) => animation.complete());
      openerWordAnimationsRef.current = [];
      openerNameAnimationRef.current?.complete();
      openerNameAnimationRef.current = null;
      setOpenerWordsToFinalPositions();
      if (openerNameRef.current) {
        openerNameRef.current.style.left = '';
        openerNameRef.current.style.opacity = '';
      }
      setNameEntranceComplete(true);

      hasScrolledRef.current = true;
      setHasScrolled(true);
      contentTransitionInProgressRef.current = true;
      window.addEventListener('wheel', preventScrollInput, { capture: true, passive: false });
      window.addEventListener('touchmove', preventScrollInput, { capture: true, passive: false });
      window.addEventListener('keydown', preventScrollKey, true);

      const firstCard = document.querySelector('.image-card');
      const headerHeight = headerRef.current?.getBoundingClientRect().height ?? 0;
      const firstCardTop = firstCard
        ? firstCard.getBoundingClientRect().top + window.scrollY
        : window.scrollY;
      const maxSafeScroll = Math.max(1, firstCardTop - headerHeight - 12);
      const lockedPosition = Math.min(window.scrollY, maxSafeScroll);
      lockedScrollPositionRef.current = lockedPosition;
      if (window.scrollY !== lockedPosition) {
        window.scrollTo(0, lockedPosition);
      }

      scrollTransitionTimeoutRef.current = window.setTimeout(() => {
        setShowSiteHeader(true);
        
      }, 100);
      contentTransitionTimeoutRef.current = window.setTimeout(() => {
        finishContentTransition();
        setShowOpenerName(false);
        contentTransitionTimeoutRef.current = null;
      }, 1150);
    };

    const handleTopWheel = (event) => {
      if (!hasScrolledRef.current || window.scrollY > 1) return;
      if (event.deltaY >= 0) {
        topScrollAccumulatorRef.current = 0;
        return;
      }

      const deltaMultiplier = event.deltaMode === WheelEvent.DOM_DELTA_LINE
        ? 16
        : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
          ? window.innerHeight
          : 1;
      topScrollAccumulatorRef.current += Math.abs(event.deltaY) * deltaMultiplier;

      if (topScrollAccumulatorRef.current >= openerReturnScrollBuffer) {
        handleScroll();
      }
    };

    const handleTouchStart = (event) => {
      lastTouchYRef.current = event.touches[0]?.clientY ?? null;
    };

    const handleTopTouchMove = (event) => {
      const currentY = event.touches[0]?.clientY;
      const previousY = lastTouchYRef.current;
      lastTouchYRef.current = currentY ?? null;

      if (!hasScrolledRef.current || window.scrollY > 1 || currentY === undefined
        || previousY === null) return;

      const deltaY = currentY - previousY;
      if (deltaY <= 0) {
        topScrollAccumulatorRef.current = 0;
        return;
      }

      topScrollAccumulatorRef.current += deltaY;
      if (topScrollAccumulatorRef.current >= openerReturnScrollBuffer) {
        handleScroll();
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('wheel', handleTopWheel, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTopTouchMove, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('wheel', handleTopWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTopTouchMove);
      window.clearTimeout(scrollTransitionTimeoutRef.current);
      window.clearTimeout(contentTransitionTimeoutRef.current);
      window.cancelAnimationFrame(returnNameFrameRef.current);
      finishContentTransition();
    };
  }, [isFontListLoaded]);

  const getWordStyle = ({ start, startMobile, desktop, mobile }) => ({
    '--word-start-x': `${start[0]}px`,
    '--word-start-y': `${start[1]}px`,
    '--word-start-mobile-x': `${startMobile[0]}px`,
    '--word-start-mobile-y': `${startMobile[1]}px`,
    '--word-desktop-x': `${desktop[0]}px`,
    '--word-desktop-y': `${desktop[1]}px`,
    '--word-mobile-x': `${mobile[0]}px`,
    '--word-mobile-y': `${mobile[1]}px`,
  });

  return (
    <>
      <header
        ref={headerRef}
        className={`header ${showSiteHeader ? 'header--visible' : 'header--intro'}`}
      >
        <div className="hed-wrapper">
          <h1 className="header-name" ref={headerNameRef}>
            joella carman
          </h1>
          <nav className="nav">
            {publications.map((pub) => {
              if (pub.navExclude) return null;
              return (
                <div
                  key={pub.id}
                  className="publication-section publication-name"
                  onClick={() => handlePublicationSelect(pub.id)}
                >
                  {pub.name}
                </div>
              );
            })}
          </nav>
        </div>
      </header>

      {isFontListLoaded && (
        <div
          className={`header-opener ${hasScrolled ? 'header-opener--scrolling' : ''} ${
            showSiteHeader ? 'header-opener--header-visible' : ''
          }`}
        >
          <div
            className="header-opener__stage"
          >
            <div className="header-opener__words">
              {words.map((word, index) => (
                <span
                  className="header-opener__word"
                  key={word.text}
                  ref={(element) => {
                    openerWordRefs.current[index] = element;
                  }}
                  style={{ ...getWordStyle(word), '--word-index': index }}
                  aria-hidden="true"
                >
                  {word.text}
                </span>
              ))}
            </div>
            {showOpenerName && (
              <span
                className={`header-opener__name ${
                  nameEntranceComplete ? 'header-opener__name--visible' : ''
                }`}
                ref={openerNameRef}
                style={nameTransform ? { transform: nameTransform } : undefined}
                aria-hidden="true"
              >
                joella carman
              </span>
            )}
            {/* <span className="header-opener__portfolio" aria-hidden="true">portfolio</span> */}
          </div>
          <button
            className="header-opener__scroll"
            type="button"
            aria-label="Scroll to portfolio"
            onClick={() => window.scrollBy({ top: window.innerHeight * 0.75, behavior: 'smooth' })}
          >
            <span />
          </button>
        </div>
      )}
    </>
  );
}

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useHeader } from '../context/HeaderContext';
import './Header.scss';

const words = [
  {
    text: 'design',
    start: [710, 276],
    startMobile: [183, 286],
    desktop: [855, 287],
    mobile: [202, 276],
  },
  {
    text: 'editorial',
    start: [716, 365],
    startMobile: [185, 332],
    desktop: [743, 372],
    mobile: [175, 319],
  },
  {
    text: 'web dev',
    start: [716, 450],
    startMobile: [185, 375],
    desktop: [960, 438],
    mobile: [252, 470],
  },
  {
    text: 'motion graphics',
    start: [716, 535],
    startMobile: [185, 416],
    desktop: [979, 522],
    mobile: [213, 426],
  },
  {
    text: 'data',
    start: [740, 630],
    startMobile: [185, 460],
    desktop: [944, 607],
    mobile: [152, 509],
  },
];

const openerReturnScrollBuffer = 120;

export function Header({ publications, isFontListLoaded, onPublicationSelect }) {
  const headerRef = useRef(null);
  const headerNameRef = useRef(null);
  const openerNameRef = useRef(null);
  const webDevWordRef = useRef(null);
  const scrollTransitionTimeoutRef = useRef(null);
  const contentTransitionTimeoutRef = useRef(null);
  const wordScatterFrameRef = useRef(null);
  const returnNameFrameRef = useRef(null);
  const wordScatterStartedRef = useRef(false);
  const returnNameToOpenerRef = useRef(false);
  const hasScrolledRef = useRef(false);
  const topScrollAccumulatorRef = useRef(0);
  const lastTouchYRef = useRef(null);
  const contentTransitionInProgressRef = useRef(false);
  const lockedScrollPositionRef = useRef(null);
  const { setHeaderHeight } = useHeader();
  const [hasScrolled, setHasScrolled] = useState(false);
  const [showSiteHeader, setShowSiteHeader] = useState(false);
  const [layoutSettled, setLayoutSettled] = useState(false);
  const [nameTransform, setNameTransform] = useState(null);
  const [nameEntranceComplete, setNameEntranceComplete] = useState(false);
  const [showOpenerName, setShowOpenerName] = useState(true);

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
        window.cancelAnimationFrame(wordScatterFrameRef.current);
        window.cancelAnimationFrame(returnNameFrameRef.current);
        wordScatterFrameRef.current = null;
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
      openerNameRef.current?.getAnimations().forEach((animation) => animation.finish());
      window.cancelAnimationFrame(wordScatterFrameRef.current);
      wordScatterFrameRef.current = null;
      wordScatterStartedRef.current = true;
      setLayoutSettled(true);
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
      window.cancelAnimationFrame(wordScatterFrameRef.current);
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
            joella <span>carman</span>
          </h1>
          <nav className="nav">
            {publications.map((pub) => {
              if (pub.navExclude) return null;
              return (
                <div
                  key={pub.id}
                  className="publication-section publication-name"
                  onClick={() => onPublicationSelect(pub.id)}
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
            className={`header-opener__stage ${layoutSettled ? 'header-opener__stage--settled' : ''}`}
          >
            <div className="header-opener__words">
              {words.map((word, index) => (
                <span
                  className="header-opener__word"
                  key={word.text}
                  ref={word.text === 'web dev' ? webDevWordRef : undefined}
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
                  nameEntranceComplete ? 'header-opener__name--settled' : ''
                }`}
                ref={openerNameRef}
                style={nameTransform ? { transform: nameTransform } : undefined}
                onAnimationStart={(event) => {
                  if (event.animationName !== 'opener-name-enter') return;

                  window.cancelAnimationFrame(wordScatterFrameRef.current);
                  wordScatterStartedRef.current = false;
                  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                    wordScatterStartedRef.current = true;
                    setLayoutSettled(true);
                    return;
                  }

                  const textRangeRect = (element, start, end) => {
                    const textNode = element?.firstChild;
                    if (!textNode || textNode.nodeType !== Node.TEXT_NODE) return null;

                    const range = document.createRange();
                    range.setStart(textNode, start);
                    range.setEnd(textNode, end);
                    return range.getBoundingClientRect();
                  };
                  const checkLetterContact = () => {
                    const name = openerNameRef.current;
                    const webDev = webDevWordRef.current;
                    const nameLetter = name
                      ? textRangeRect(name, name.textContent.length - 1, name.textContent.length)
                      : null;
                    const webDevLetter = webDev ? textRangeRect(webDev, 0, 1) : null;

                    if (nameLetter && webDevLetter) {
                      const verticalOverlap = Math.min(nameLetter.bottom, webDevLetter.bottom)
                        - Math.max(nameLetter.top, webDevLetter.top);
                      const horizontalGap = Math.max(
                        webDevLetter.left - nameLetter.right,
                        nameLetter.left - webDevLetter.right,
                        0,
                      );
console.log('verticalOverlap:', verticalOverlap, 'horizontalGap:', horizontalGap)
                      if (verticalOverlap > 0 && horizontalGap <= 2) {
                        
                        wordScatterStartedRef.current = true;
                        setLayoutSettled(true);
                        debugger
                        wordScatterFrameRef.current = null;
                        return;
                      }
                    }

                    if (!wordScatterStartedRef.current) {
                      wordScatterFrameRef.current = window.requestAnimationFrame(checkLetterContact);
                    }
                  };

                  wordScatterFrameRef.current = window.requestAnimationFrame(checkLetterContact);
                }}
                onAnimationEnd={(event) => {
                  if (event.animationName !== 'opener-name-enter') return;
                  window.cancelAnimationFrame(wordScatterFrameRef.current);
                  wordScatterFrameRef.current = null;
                  wordScatterStartedRef.current = true;
                  setNameEntranceComplete(true);
                  setLayoutSettled(true);
                }}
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

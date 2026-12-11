import { useEffect, useRef } from 'react';
import './Lightbox.scss';
import { useHeader } from '../context/HeaderContext';
import { sanitizeHtml } from '../utils/sanitizeHtml';

export function Lightbox({ article, articleIndex, articles, onNavigate, onClose }) {
  const { headerHeight } = useHeader();
  const overlayRef = useRef(null);
  const images = [
    ...(article.images ?? []).map((image) => ({
      src: `/assets/img/${article.publicationId}/${image}`,
      alt: article.title || 'Project image',
    })),
  ];
  const paragraphs = Array.isArray(article.content)
    ? article.content
    : article.content
      ? [article.content]
      : [];
  const nextArticle = articles[(articleIndex + 1) % articles.length];
  const nextStoryTitle = nextArticle.title || nextArticle.specificPub || 'Project';

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onNavigate((articleIndex + 1) % articles.length);
      } else if (event.key === 'ArrowLeft') {
        onNavigate((articleIndex - 1 + articles.length) % articles.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [articleIndex, articles.length, onClose, onNavigate]);

  useEffect(() => {
    overlayRef.current?.scrollTo(0, 0);
  }, [article.id]);

  return (
    <div
      ref={overlayRef}
      className="lightbox-overlay"
      onClick={onClose}
      style={{ top: `${headerHeight}px`, height: `calc(100vh - ${headerHeight}px)` }}
    >
      <section
        className="lightbox-content"
        role="dialog"
        aria-modal="true"
        aria-labelledby="lightbox-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="lightbox-close" onClick={onClose} aria-label="Close story details">
          ×
        </button>
        <div className="lightbox-gallery">
          {images.map((image) => (
            <img key={image.src} src={image.src} alt={image.alt} />
          ))}
        </div>
        <div className="lightbox-info">
          <div className="lightbox-story-heading">
            {article.role && <p className="lightbox-role">{article.role}</p>}
            <h2 id="lightbox-title">{article.title || article.specificPub || 'Project'}</h2>
          </div>
          {article.articleUrl && (
            <a
              href={article.articleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="lightbox-link"
            >
              Read the story
            </a>
          )}
          <div className="lightbox-writeup">
            {paragraphs.map((paragraph, index) => (
              <p
                key={`${article.id}-paragraph-${index}`}
                dangerouslySetInnerHTML={{ __html: sanitizeHtml(paragraph) }}
              />
            ))}
          </div>
          <nav className="lightbox-navigation__desktop" aria-label="Browse stories">
            <button
              type="button"
              onClick={() => onNavigate((articleIndex + 1) % articles.length)}
              aria-label={`Read next: ${nextStoryTitle}`}
            >
              <span className="lightbox-next-label">Read next: {nextStoryTitle}</span>
              <span className="lightbox-next-arrow">→</span>
            </button>
          </nav>
        </div>
                    <nav className="lightbox-navigation__mobile" aria-label="Browse stories">
            <button
              type="button"
              onClick={() => onNavigate((articleIndex + 1) % articles.length)}
              aria-label={`Read next: ${nextStoryTitle}`}
            >
              <span className="lightbox-next-label">Read next: {nextStoryTitle}</span>
              <span className="lightbox-next-arrow">→</span>
            </button>
          </nav>
      </section>
    </div>
  );
}

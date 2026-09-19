import './Lightbox.scss';

export function Lightbox({ isOpen, imageSrc, title, caption, articleUrl, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="lightbox-overlay" onClick={onClose}>
      <div className="lightbox-content" onClick={e => e.stopPropagation()}>
        <button className="lightbox-close" onClick={onClose}>×</button>
        <img src={imageSrc} alt={title} />
        <div className="lightbox-info">
          <h3>{title}</h3>
          {caption && (
            <p className="lightbox-caption">{caption}</p>
          )}
          {articleUrl && (
            <a href={articleUrl} target="_blank" rel="noopener noreferrer" className="lightbox-link">
              View full article →
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

import './Lightbox.scss';
import { useHeader } from '../context/HeaderContext';
export function Lightbox({ isOpen, imageSrc, title, caption, articleUrl, onClose, publication }) {
  if (!isOpen) return null;
  const { headerHeight } = useHeader();


  return (
    <div 
      className="lightbox-overlay" 
      onClick={onClose}
      style={{ top: `${headerHeight}px` }}
    >
      <div className="lightbox-content" onClick={e => e.stopPropagation()}>
        <button className="lightbox-close" onClick={onClose}>×</button>
        <img src={`/assets/img/${publication}/${imageSrc}.webp`}  alt={title} />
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

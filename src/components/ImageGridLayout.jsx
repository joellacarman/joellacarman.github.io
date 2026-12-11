import { useCallback, useEffect, useState } from 'react';
import { Lightbox } from './Lightbox';
import { useHeader } from '../context/HeaderContext';
import './ImageGridLayout.scss';

export function ImageGridLayout({ articles }) {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const { registerLightboxCloser } = useHeader();
  const closeLightbox = useCallback(() => setSelectedIndex(null), []);
  const visibleArticles = articles.filter((article) => !article.hide);
  const lightboxArticles = visibleArticles.filter((article) => article.lightboxReady !== false);
  const selectedArticle = selectedIndex === null ? null : visibleArticles[selectedIndex];
  const selectedLightboxIndex = selectedArticle
    ? lightboxArticles.findIndex((article) => article.id === selectedArticle.id)
    : -1;

  useEffect(() => {
    if (!selectedArticle) return undefined;
    return registerLightboxCloser(closeLightbox);
  }, [closeLightbox, registerLightboxCloser, selectedArticle]);

  return (
    <>
      <div className="image-grid-container">
        <div className="image-grid-layout">
          {visibleArticles.map((article, index) => {
            const storyTitle = article.title || article.specificPub || 'Project';

            return (
              
              <div
                key={article.id}
                className={`image-card${article.lightboxReady === false ? ' no-link' : ''}`}
                role={article.lightboxReady === false ? undefined : 'button'}
                tabIndex={article.lightboxReady === false ? undefined : 0}
                aria-label={article.lightboxReady === false ? undefined : `Open ${storyTitle} details`}
                data-publication-start={article.navPublicationId ?? undefined}
                onClick={article.lightboxReady === false ? undefined : () => setSelectedIndex(index)}
                onKeyDown={article.lightboxReady === false ? undefined : (event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setSelectedIndex(index);
                  }
                }}
              >
                <div className="image-wrapper" key={article.id}>   
                  <img
                    src={`/assets/img/${article.publicationId}/${article.images?.[0]}`}
                    alt={storyTitle}
                  />
                </div>
                <div className="article-label">
                  <p className="article-title">{article.title}</p>
                  <div className="article-meta">
                    <span>{article.publicationName}</span>
                    {/* <span>{article.role}</span> */}
                  </div>
                </div>
              </div>
              
            );
          })}
        </div>
      </div>
      {selectedArticle && (
        <Lightbox
          article={selectedArticle}
          articleIndex={selectedLightboxIndex}
          articles={lightboxArticles}
          onNavigate={(lightboxIndex) => {
            const article = lightboxArticles[lightboxIndex];
            setSelectedIndex(visibleArticles.findIndex((visibleArticle) => (
              visibleArticle.id === article.id
            )));
          }}
          onClose={closeLightbox}
        />
      )}
    </>
  );
}

import { useState } from 'react';
import { Lightbox } from './Lightbox';
import './ImageGridLayout.scss';

export function ImageGridLayout({ articles }) {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const selectedArticle = selectedIndex === null ? null : articles[selectedIndex];

  return (
    <>
      <div className="image-grid-container">
        <div className="image-grid-layout">
          {articles.map((article, index) => {
            const filetype = article.specialType ?? 'webp';
            const storyTitle = article.title || article.specificPub || 'Project';

            return (
              <div
                key={article.id}
                className="image-card"
                role="button"
                tabIndex={0}
                aria-label={`Open ${storyTitle} details`}
                data-publication-start={article.navPublicationId ?? undefined}
                onClick={() => setSelectedIndex(index)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setSelectedIndex(index);
                  }
                }}
              >
                <img
                  src={`/assets/img/${article.publicationId}/${article.image}.${filetype}`}
                  alt={storyTitle}
                />
                <div className="article-label">
                  <p className="article-title">{article.title}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {selectedArticle && (
        <Lightbox
          article={selectedArticle}
          articleIndex={selectedIndex}
          articles={articles}
          onNavigate={setSelectedIndex}
          onClose={() => setSelectedIndex(null)}
        />
      )}
    </>
  );
}

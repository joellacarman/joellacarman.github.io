import { useState, useRef } from 'react';
import { Lightbox } from './Lightbox';

export function ImageGridLayout({ articles, categoryRefs }) {
  const [selectedImage, setSelectedImage] = useState(null);
  
  // Group articles by category while preserving order
  const groupedByCategory = {};
  const categoryOrder = [];
  
  articles.forEach(article => {
    if (!groupedByCategory[article.category]) {
      groupedByCategory[article.category] = [];
      categoryOrder.push(article.category);
    }
    groupedByCategory[article.category].push(article);
  });

  return (
    <>
      <div className="image-grid-container">
        {categoryOrder.map(category => (
          <div 
            key={category}
            ref={el => {
              if (categoryRefs) {
                categoryRefs.current[category] = el;
              }
            }}
            className="category-section"
          >
            <h3 className="category-header">{category}</h3>
            <div className="image-grid-layout">
              {groupedByCategory[category].map(article => {
                const filetype = article.specialType === undefined ? 'webp' : article.specialType
                return (
                  <div 
                    key={article.id}
                    className="image-card"
                    onClick={() => setSelectedImage({
                      image: article.image || '',
                      title: article.title,
                      caption: article.caption,
                      articleUrl: article.articleUrl
                    })}
                  >
                    <img src={`/assets/img/${article.publicationId}/${article.image}.${filetype}`} alt={article.title} />
                    <div className="image-overlay">
                      <p>{article.title}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
      {selectedImage && (
        <Lightbox
          isOpen={!!selectedImage}
          imageSrc={selectedImage.image}
          title={selectedImage.title}
          caption={selectedImage.caption}
          articleUrl={selectedImage.articleUrl}
          onClose={() => setSelectedImage(null)}
        />
      )}
    </>
  );
}

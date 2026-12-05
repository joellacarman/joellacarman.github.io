import { useState } from 'react';
import { Lightbox } from './Lightbox';
import './ImageGridLayout.scss';
export function ImageGridLayout({ articles, publicationRefs, publication }) {
  const [selectedImage, setSelectedImage] = useState(null);
  
  return (
    <>
      <div 
        className="image-grid-container"
        ref={el => {
          if (publicationRefs) {
            publicationRefs.current[publication] = el;
          }
        }}
      >
        <div className="image-grid-layout">
          {articles.map(article => {
            const filetype = article.specialType === undefined ? 'webp' : article.specialType
            return (
              <div 
                key={article.id}
                className={article.articleUrl ? "image-card link" : "image-card no-link"}
              >
                <img src={`/assets/img/${article.publicationId}/${article.image}.${filetype}`} alt={article.title} />
                {/* {article.articleUrl && (
                  <div className="image-overlay">
                    <a href={article.articleUrl} target="_blank">read it</a>
                    { article.content != '' && (
                       <span
                        onClick={() => setSelectedImage({
                          image: article.image || '',
                          title: article.title,
                          caption: article.caption,
                          articleUrl: article.articleUrl,
                          publication: article.publicationId
                        })}
                      >read about it</span>
                    )} 
                  </div>
                )} */}
                
                <div className="article-label">
                  <p className="article-title">{article.title}</p>
                  {/* <p className="article-role">
                    { publication === 'others' ? ( 
                      <span className="pub-title">{article.specificPub}</span> 
                    ) : ( 
                      <span className="pub-title">{publication}</span> 
                    )}
                    <span>{article.role}</span>
                  </p> */}
                </div>
              </div>
            )
          })}
        </div>
      </div>
      {selectedImage && (
        <Lightbox
          isOpen={!!selectedImage}
          imageSrc={selectedImage.image}
          title={selectedImage.title}
          caption={selectedImage.caption}
          articleUrl={selectedImage.articleUrl}
          publication={selectedImage.publication}
          onClose={() => setSelectedImage(null)}
        />
      )}
    </>
  );
}

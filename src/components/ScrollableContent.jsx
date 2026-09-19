import { useRef, useEffect } from 'react';
import { TextGridLayout } from './TextGridLayout';
import { ImageGridLayout } from './ImageGridLayout';
import { SubHeader } from './SubHeader';
import { publications, getAllEntries } from '../data/publications';

export function ScrollableContent({ selectedPublication, selectedCategory }) {
  const scrollContainerRef = useRef(null);
  const categoryRefsRef = useRef({});
  
  const publication = publications.find(p => p.id === selectedPublication);



  useEffect(() => {
    // Scroll to selected category when it changes
    if (selectedCategory && categoryRefsRef.current[selectedCategory]) {
      categoryRefsRef.current[selectedCategory].scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [selectedCategory]);


return (
  <div className="scrollable-content" ref={scrollContainerRef}>
    <SubHeader 
      publication={'tk'}
      category={selectedCategory}
    />
    
    {publications.map((pub) => {
      
      if (pub.layout === 'text-grid') {
        return (
          <div className="content-wrapper" key={pub.id || pub.layout}>
            {pub.articles.map(article => (
              <div key={article.id} id={article.id} className="article-section">
                <div className="single-article-wrapper">
                  <TextGridLayout article={article} />
                </div>
              </div>
            ))}
          </div>
        );
      }
      
      if (pub.layout === 'image-grid') {
        
        
          return (
            <div className="content-wrapper" key={pub.id || pub.layout}>

                <ImageGridLayout 
                  articles={pub.articles}
                  categoryRefs={categoryRefsRef}
                />
              
            </div>
          );
      }

      return null; // Fallback in case of an unknown layout
    })}
  </div>
);

}

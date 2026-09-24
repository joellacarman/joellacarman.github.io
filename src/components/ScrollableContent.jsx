import { useRef, useEffect } from 'react';
import { ImageGridLayout } from './ImageGridLayout';
import { publications } from '../data/publications';
import './ScrollableContent.scss';
export function ScrollableContent({ selectedPublication }) {
  const scrollContainerRef = useRef(null);
  const publicationRefRefs = useRef({});
  
useEffect(() => {
  const targetElement = publicationRefRefs.current[selectedPublication];
  
  if (selectedPublication && targetElement) {
    // Calculate the element's position relative to the viewport + current scroll
    const elementPosition = targetElement.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - 115;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
}, [selectedPublication]);


return (
  <div className="scrollable-content" ref={scrollContainerRef}>
    {publications.map((pub) => {      
      if (pub.layout === 'image-grid') {
        return (
          <div className="content-wrapper" key={pub.id || pub.layout}>
            <ImageGridLayout 
              articles={pub.articles}
              publicationRefs={publicationRefRefs}
              publication={pub.id}
            />
          </div>
        );
      }
      return null; // Fallback in case of an unknown layout
    })}
  </div>
  
);

}

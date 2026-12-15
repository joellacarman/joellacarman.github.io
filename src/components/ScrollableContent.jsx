import { useEffect } from 'react';
import { ImageGridLayout } from './ImageGridLayout';
import { publications } from '../data/publications';
import './ScrollableContent.scss';

const articles = publications.flatMap((publication) => {
  if (publication.layout !== 'image-grid') return [];

  const visibleArticles = publication.articles.filter((article) => !article.hide);
  return visibleArticles.map((article, index) => ({
    ...article,
    publicationName: article.publicationId === 'cnn-others' && article.specificPub
      ? article.specificPub
      : publication.name,
    navPublicationId: index === 0 ? publication.id : null,
  }));
});

console.log(articles)

export function ScrollableContent({ selectedPublication }) {
  useEffect(() => {
    const targetElement = [...document.querySelectorAll('[data-publication-start]')]
      .find((element) => element.dataset.publicationStart === selectedPublication);

    if (selectedPublication && targetElement) {
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - 115;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  }, [selectedPublication]);

  return (
    <div className="scrollable-content">
      <ImageGridLayout
        articles={articles}
      />
    </div>
  );

}

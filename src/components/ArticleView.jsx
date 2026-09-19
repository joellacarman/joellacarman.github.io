import { TextGridLayout } from './TextGridLayout';
import { ImageGridLayout } from './ImageGridLayout';

export function ArticleView({ publications }) {
  return (
    <div className="article-view">
      {publications.map(publication => (
        <section key={publication.id} className="publication-section">
          <h2>{publication.name}</h2>
          {publication.layout === 'text-grid' ? (
            <TextGridLayout articles={publication.articles} />
          ) : (
            <ImageGridLayout articles={publication.articles} />
          )}
        </section>
      ))}
    </div>
  );
}

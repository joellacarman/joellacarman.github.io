import './TextGridLayout.scss';
export function TextGridLayout({ article }) {
  return (
    <div className="text-grid-layout">
      
        <div key={article.id} className="article-row">
          <div className="article-image">
            <img src={`/assets/img/${article.publicationId}/${article.images?.[0]}`} alt={article.title} />
          </div>
          <div className="article-text">
            <h3>{article.title}</h3>
            {article.date && <time>{article.date}</time>}
            <p>{article.content}</p>
          </div>
        </div>
      
    </div>
  );
}

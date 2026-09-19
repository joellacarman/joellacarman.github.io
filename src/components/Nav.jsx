import { getCategoriesForPublication } from '../data/publications';

export function Nav({ publications, selectedPublication, selectedCategory, onPublicationSelect, onCategorySelect }) {
  return (
    <nav className="nav">
      {publications.map(pub => {
        const isSelected = selectedPublication === pub.id;
        const categories = getCategoriesForPublication(pub.id);
        
        return (
          <div key={pub.id} className="publication-section">
            <h2 className="publication-name">{pub.name}</h2>
            <ul className={ pub.id === "natgeo" ? "article-list" : "article-list capped"}>
              {pub.layout === 'text-grid' ? (
                // Show story titles for text-grid
                pub.articles.map(article => (
                  <li 
                    key={article.id}
                    className={isSelected && selectedCategory === article.id ? 'active' : ''}
                    onClick={() => {
                      onPublicationSelect(pub.id);
                      onCategorySelect(article.id);
                    }}
                  >
                    {article.title}
                  </li>
                ))
              ) : (
                // Show categories for image-grid
                categories.map(category => (
                  <li 
                    key={category}
                    className={isSelected && selectedCategory === category ? 'active' : ''}
                    onClick={() => {
                      onPublicationSelect(pub.id);
                      onCategorySelect(category);
                    }}
                  >
                    {category}
                  </li>
                ))
              )}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}

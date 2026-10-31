import './Nav.scss';

export function Nav({ publications, onPublicationSelect }) {
  return (
    <nav className="nav">
      {publications.map(pub => { 
        if (pub.navExclude) return;     
        return (
          <div key={pub.id} className="publication-section">
            <h2 
              className="publication-name" 
              // style={{ cursor: 'pointer'}}
              onClick={() => {
                onPublicationSelect(pub.id);
              }}
            >
              {pub.name}
            </h2>
          </div>
        );
      })}
    </nav>
  );
}

import './Header.scss';
import { Nav } from './Nav';


export function Header({ publications, selectedPublication, onPublicationSelect }) {

  return (
    <header className="header">
      
        {/* <img src="../../public/assets/img/eye.svg" alt="" style={ { opacity: showIcon ? 1 : 0 }}/> */}
        <h1 className="header-name">
          JoElla <span>Carman</span>
        </h1>
        {/* <p className="header-desc">
          TK statement here
        </p> */}
      
      <nav className="header-nav">
            <nav className="nav">
      {publications.map(pub => { 
        if (pub.navExclude) return;     
        return (
          <div key={pub.id} className="publication-section">
            <h2 
              className="publication-name" 
              style={{ cursor: 'pointer'}}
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
        {/* <button onClick={onAboutClick} className="header-link">
          About
        </button> */}
      </nav>
    </header>
  );
}

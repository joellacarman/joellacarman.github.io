import { useLayoutEffect, useRef } from 'react';
import { useHeader } from '../context/HeaderContext';
import './Header.scss';

export function Header({ publications, isFontListLoaded, onPublicationSelect }) {
  const headerRef = useRef(null);
  const { setHeaderHeight } = useHeader();

  console.log(isFontListLoaded);

  useLayoutEffect(() => {
    const updateHeight = () => {
      if (headerRef.current) {
        setHeaderHeight(headerRef.current.getBoundingClientRect().height);
      }
    };
    updateHeight();
    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, [setHeaderHeight]);
  // isFontListLoaded = false

  return (
    <header className="header">
      <div style={{ 
        backgroundColor: '#515d36', 
        height: isFontListLoaded ? '0vh' : '100vh', 
        zIndex: '10', 
        position: 'relative',
        transition: 'height 0.5s ease-in-out'
      }} />
      <div ref={headerRef} >
      <h1 className="header-name">
        JoElla <span>Carman</span>
      </h1>      
      <nav className="nav">
        {publications.map(pub => { 
          if (pub.navExclude) return;     
          return (
            <div 
              key={pub.id} 
              className="publication-section publication-name"
              onClick={() => {
                onPublicationSelect(pub.id);
              }}
              // style={{ opacity: pub.id === selectedPublication ? 1 : 0.8 }}
            >
              {pub.name}
            </div>
          );
        })}
      </nav>
      </div>
      {/* <button onClick={onAboutClick} className="header-link">
        About
      </button> */}
    </header>
  );
}

import { createContext, useCallback, useContext, useRef, useState } from 'react';

const HeaderContext = createContext(null);

export function HeaderProvider({ children }) {
  const [headerHeight, setHeaderHeight] = useState(0);
  const lightboxCloserRef = useRef(null);
  const closeLightbox = useCallback(() => {
    if (!lightboxCloserRef.current) return false;
    lightboxCloserRef.current();
    return true;
  }, []);
  const registerLightboxCloser = useCallback((closer) => {
    lightboxCloserRef.current = closer;
    return () => {
      if (lightboxCloserRef.current === closer) {
        lightboxCloserRef.current = null;
      }
    };
  }, []);

  return (
    <HeaderContext.Provider
      value={{ headerHeight, setHeaderHeight, closeLightbox, registerLightboxCloser }}
    >
      {children}
    </HeaderContext.Provider>
  );
}

// Custom hook for easy consumption
export function useHeader() {
  return useContext(HeaderContext);
}

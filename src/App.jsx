import { useState } from 'react';
import { Header } from './components/Header';
import { HeaderProvider } from './context/HeaderContext';
import { ScrollableContent } from './components/ScrollableContent';
import { Modal } from './components/Modal';
import { publications } from './data/publications';
import useFontFaceObserver from 'use-font-face-observer';
import { useHeader } from './context/HeaderContext';
  
import './App.scss';

function App() {
  
  const [aboutOpen, setAboutOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [selectedPublication, setSelectedPublication] = useState(null);

  const isFontListLoaded = useFontFaceObserver([
    { family: `GregamTightOrigins` },
    { family: `League Spartan` },
    { family: `Conductor` },
    { family: `PT Serif` },
  ]);

  const handlePublicationSelect = (pubId) => {
    setSelectedPublication(pubId);
  };

  return (
    <HeaderProvider>
      <div className="app" 
      >
        <div className={isFontListLoaded ? "main-content": "pre-font main-content"}>
          <Header 
            publications={publications}
            selectedPublication={selectedPublication}
            onPublicationSelect={handlePublicationSelect}
            isFontListLoaded={isFontListLoaded}
          />
          <ScrollableContent 
            selectedPublication={selectedPublication}
          />
        </div>
        {/* <div className="type-credit">Headline set in Gregam by Charlie Le Maignan</div> */}

      </div>
    </HeaderProvider>
  );
}

export default App;

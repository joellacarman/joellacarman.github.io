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
    console.log(selectedPublication)
  };
  // const [showIcon, setShowIcon] = useState(true);
  // const handleMouseOver = () => {
  //   setShowIcon(false)
  // }
  // const handleMouseLeave = () => {
  //   setShowIcon(true)
  // }

  const aboutContent = (
    <div>
      TK
    </div>
  );

  const resumeContent = (
    <div>
      TK
    </div>
  );

  return (
    <HeaderProvider>
      <div className="app" 
      >
        <div className={isFontListLoaded ? "main-content": "pre-font main-content"}>
          <Header 
            // onAboutClick={() => setAboutOpen(true)}
            // onResumeClick={() => setResumeOpen(true)}
            // showIcon={showIcon}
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

        <Modal 
          isOpen={aboutOpen}
          title="About"
          content={aboutContent}
          onClose={() => setAboutOpen(false)}
        />

        <Modal 
          isOpen={resumeOpen}
          title="Resume"
          content={resumeContent}
          onClose={() => setResumeOpen(false)}
        />
      </div>
    </HeaderProvider>
  );
}

export default App;

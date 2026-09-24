import { useState } from 'react';
import { Header } from './components/Header';
import { Nav } from './components/Nav';
import { ScrollableContent } from './components/ScrollableContent';
import { Modal } from './components/Modal';
import { publications } from './data/publications';
import './App.scss';

function App() {
  
  const [aboutOpen, setAboutOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [selectedPublication, setSelectedPublication] = useState(null);
  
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
    <div className="app" 
      // onMouseOver={() => handleMouseOver() } 
      // onMouseLeave={() => handleMouseLeave() }
      // style={{ cursor: "url('/assets/img/eye.svg'), auto" }}
    >

      
      <div className="main-content">
      <Header 
        // onAboutClick={() => setAboutOpen(true)}
        // onResumeClick={() => setResumeOpen(true)}
        // showIcon={showIcon}
        publications={publications}
        selectedPublication={selectedPublication}
        onPublicationSelect={handlePublicationSelect}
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
  );
}

export default App;

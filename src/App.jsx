import { useState } from 'react';
import { Header } from './components/Header';
import { Nav } from './components/Nav';
import { ScrollableContent } from './components/ScrollableContent';
import { Modal } from './components/Modal';
import { publications } from './data/publications';
import { getAllEntries } from './data/publications';
import './App.scss';

function App() {
  const entries = getAllEntries();
  const [selectedEntry, setselectedEntry] = useState(entries[0].id || null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);


  // When publication changes, reset category
  const handlePublicationSelect = (pubId) => {
    setselectedEntry(pubId);
    // Set default category for new publication
    const pub = publications.find(p => p.id === pubId);
    if (pub && pub.layout === 'text-grid') {
      setSelectedCategory(pub.articles[0]?.id || null);
    } else if (pub && pub.layout === 'image-grid') {
      const categories = [...new Set(pub.articles.map(a => a.category))];
      setSelectedCategory(categories[0] || null);
    }
  };

  const aboutContent = (
    <div>
      <p>
        Hi! I'm a designer and developer focused on creating beautiful, functional digital experiences.
      </p>
      <p>
        With expertise in both design and development, I bridge the gap between aesthetic vision and technical implementation.
      </p>
      <p>
        Feel free to reach out if you'd like to collaborate or chat about design, technology, or anything in between.
      </p>
    </div>
  );

  const resumeContent = (
    <div>
      <h3>Experience</h3>
      <p><strong>Design Director</strong> at Creative Studio (2022 - Present)</p>
      <p>Led design initiatives across multiple projects, collaborating with cross-functional teams.</p>
      
      <p><strong>Freelance Designer & Developer</strong> (2018 - 2022)</p>
      <p>Worked with various clients to deliver custom design and development solutions.</p>
      
      <h3>Skills</h3>
      <p>UI/UX Design • Web Development • React • Typography • Illustration • Motion Design</p>
      
      <h3>Education</h3>
      <p><strong>BFA in Graphic Design</strong> - Your University, Graduation 2018</p>
    </div>
  );

  return (
    <div className="app">
      <Header 
        onAboutClick={() => setAboutOpen(true)}
        onResumeClick={() => setResumeOpen(true)}
      />
      
      <div className="main-content">
        <Nav 
          publications={publications}
          selectedEntry={selectedEntry}
          selectedCategory={selectedCategory}
          onPublicationSelect={handlePublicationSelect}
          onCategorySelect={setSelectedCategory}
        />
        
        <ScrollableContent 
          selectedEntry={selectedEntry}
          selectedCategory={selectedCategory}
        />
      </div>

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

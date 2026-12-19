import { Routes, Route } from 'react-router-dom';

import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import Homepage from './pages/homepage';
import About from './pages/about';
import Projects from './pages/projects';
import Articles from './pages/articles';
import Homelabbing from './pages/homelabbing';
import Contact from './pages/contact';
import NotFound from './pages/notfound';
import { ThemeProvider } from './components/common/theme';

function App() {
  return (
    <ThemeProvider>
      <div className="App">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/articles" element={<Articles />} />
          <Route
            path="/articles/getting-started-with-homelabbing"
            element={<Homelabbing />}
          />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Analytics />
        <SpeedInsights />
      </div>
    </ThemeProvider>
  );
}

export default App;

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { PortfolioPage } from './pages/PortfolioPage';
import { PaperPage } from './pages/PaperPage';
import { AsciiPortraitPage } from './pages/AsciiPortraitPage';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PortfolioPage />} />
        <Route path="/about-me" element={<PaperPage />} />
        <Route path="/about-me/*" element={<PaperPage />} />
        <Route path="/ascii-portrait" element={<AsciiPortraitPage />} />
        <Route path="/about" element={<Navigate to="/about-me" replace />} />
        <Route path="/paper" element={<Navigate to="/about-me" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

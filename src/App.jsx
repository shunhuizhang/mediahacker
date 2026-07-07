import { Routes, Route } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { ToolPage } from './pages/ToolPage';
import { RadarPage } from './pages/RadarPage';
import { PricingPage } from './pages/PricingPage';
import { TutorialPage } from './pages/TutorialPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/analyze" element={<ToolPage />} />
      <Route path="/radar" element={<RadarPage />} />
      <Route path="/pricing" element={<PricingPage />} />
      <Route path="/tutorial" element={<TutorialPage />} />
    </Routes>
  );
}

export default App
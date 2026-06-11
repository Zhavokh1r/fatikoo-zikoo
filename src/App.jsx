import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Fatikoo from './pages/Fatikoo';
import Zikoo from './pages/Zikoo';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/fatikoo" element={<Fatikoo />} />
        <Route path="/zikoo" element={<Zikoo />} />
      </Routes>
    </Router>
  );
}

export default App;

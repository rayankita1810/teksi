import { Routes, Route } from 'react-router-dom';
import Home from "../src/components/HomePage/Home"
import About from '../src/components/AboutPage/About.js';

function App() {
  return (
    <div className="App">
       <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
       </Routes>
    </div>
  );
}

export default App;

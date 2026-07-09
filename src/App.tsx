import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import VillaPage from "./pages/VillaPage";
import WaterfrontPage from "./pages/WaterfrontPage";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/villas" element={<VillaPage />} />
      <Route path="/waterfront" element={<WaterfrontPage />} />
    
    </Routes>
  );
}

export default App;
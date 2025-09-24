import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Mainpage from "./Mainpage";
import Loveoats from "./Loveoats";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Mainpage />} />
        <Route path="/loveoats" element={<Loveoats />} />
      </Routes>
    </Router>
  );
}

export default App;

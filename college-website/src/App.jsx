import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";

import Alumni from "../src/pages/alumni";
import Staff from "../src/pages/Staff";
import Student from "../src/pages/student";
import Career from "../src/pages/career";
import Library from "../src/pages/library";

function App() {
  return (
    <Router>
      <Header />
      <main>
        <Routes>
          <Route path="/alumni" element={<Alumni />} />
          <Route path="/staff" element={<Staff />} />
          <Route path="/student" element={<Student />} />
          <Route path="/career" element={<Career />} />
          <Route path="/library" element={<Library />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;

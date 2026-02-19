// // src/App.js
// import React from 'react';
// import LegalAIAssistant from './components/LegalAIAssistant';
// import './index.css';

// function App() {
//   return <LegalAIAssistant />;
// }

// export default App;

// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import LegalAssistantAuth from "./components/LegalAssistantAuth";
// import LegalAIAssistant from "./components/LegalAIAssistant";

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<LegalAssistantAuth />} />
//         <Route path="/dashboard" element={<LegalAIAssistant />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;

// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import LegalAssistantAuth from "./components/LegalAssistantAuth";
// import LegalAIAssistant from "./components/LegalAIAssistant";

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<LegalAssistantAuth />} />
//         <Route path="/dashboard" element={<LegalAIAssistant />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;


// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import LegalAssistantAuth from "./components/LegalAssistantAuth"; 
// import LegalAIAssistant from "./components/LegalAIAssistant";
// import "./index.css"; // Make sure Tailwind styles load

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<LegalAssistantAuth />} />
//         <Route path="/dashboard" element={<LegalAIAssistant />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;
// App.js (example)

// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import LegalAssistantAuth from "./components/LegalAssistantAuth"; 
// import LegalAIAssistant from "./components/LegalAIAssistant";
// import LegalAssistantAddCase from './components/LegalAssistantAddCase';

// import "./index.css"; // Make sure Tailwind styles load

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<LegalAssistantAuth />} />
//         <Route path="/dashboard" element={<LegalAIAssistant />} />
//         <Route path="/cases/new" element={<LegalAssistantAddCase />} />
//       </Routes>
//     </Router>
//   );
// }
// export default App;

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LegalAssistantAuth from "./components/LegalAssistantAuth"; 
import LegalAIAssistant from "./components/LegalAIAssistant";
import LegalAssistantAddCase from './components/LegalAssistantAddCase';
//import Cases from "./components/cases"; // ✅ Import the new Cases page

import "./index.css"; // Ensure Tailwind styles load

function App() {
  return (
    <Router>
      <Routes>
        {/* Login / Auth Page */}
        <Route path="/" element={<LegalAssistantAuth />} />

        {/* Dashboard Page */}
        <Route path="/dashboard" element={<LegalAIAssistant />} />

        {/* Add New Case Page */}
        <Route path="/cases/new" element={<LegalAssistantAddCase />} />

        {/* ✅ View All Cases Page
        <Route path="/cases" element={<Cases />} /> */}
      </Routes>
    </Router>
  );
}

export default App;

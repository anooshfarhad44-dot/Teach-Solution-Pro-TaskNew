// import React from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// import { Toaster } from "react-hot-toast";

// import AboutUs from "./pages/AboutUs/AboutUs";
// import BookingPage from "./pages/Booking/BookingPage";
// import ErrorPage from "./pages/ErrorPage/ErrorPage";

// const App: React.FC = () => {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Navigate to="/about-us" replace />} />
//         <Route path="/about-us" element={<AboutUs />} />
//         <Route path="/booking" element={<BookingPage />} />
//         <Route path="*" element={<ErrorPage />} />
//       </Routes>
//     </Router>
//   );
// };

// export default App;


import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import AboutUs from "./pages/AboutUs/AboutUs";
import BookingPage from "./pages/Booking/BookingPage";
import ErrorPage from "./pages/ErrorPage/ErrorPage";

const App: React.FC = () => {
  return (
    <Router>
      {/* MUST be inside Router & inside JSX */}
      <Toaster position="top-right" reverseOrder={false} />

      <Routes>
        <Route path="/" element={<Navigate to="/about-us" replace />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </Router>
  );
};

export default App;

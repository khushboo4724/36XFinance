import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Services from './components/Services';
import Loans from './components/Loans';
import Deposits from './components/Deposits';
import StockInvestment from './components/StockInvestment';
import Insurance from './components/Insurance';
import Taxation from './components/Taxation';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Services />} />
        <Route path="/loans" element={<Loans />} />
        <Route path="/deposits" element={<Deposits />} />
        <Route path="/stocks" element={<StockInvestment />} />
        <Route path="/insurance" element={<Insurance />} />
        <Route path="/taxation" element={<Taxation />} />
      </Routes>
    </Router>
  );
}

export default App;

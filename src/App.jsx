import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { PaymentProvider } from './context/PaymentContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Discover from './pages/Discover';
import Creator from './pages/Creator';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <AppProvider>
      <PaymentProvider>
        <Router>
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/discover" element={<Discover />} />
              <Route path="/creator/:id" element={<Creator />} />
              <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
          </Layout>
        </Router>
      </PaymentProvider>
    </AppProvider>
  );
}

export default App;
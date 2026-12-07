import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import DemoControlBar from './components/DemoControlBar/DemoControlBar';
import GiveawayPage from './pages/Giveaway/GiveawayPage';
import GiveawayDetailsPage from './pages/GiveawayDetails/GiveawayDetailsPage';
import LoginPlaceholder from './pages/LoginPlaceholder/LoginPlaceholder';

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<GiveawayPage />} />
        <Route path="/giveaway/:slug" element={<GiveawayDetailsPage />} />
        <Route path="/login" element={<LoginPlaceholder />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <DemoControlBar />
    </>
  );
}
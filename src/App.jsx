import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Gallery from "./pages/Gallery";
import Details from "./pages/Details";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/gallery" replace />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/nft/:id" element={<Details />} />
        <Route path="*" element={<h2 style={{ padding: 24 }}>Not Found</h2>} />
      </Routes>
    </Layout>
  );
}

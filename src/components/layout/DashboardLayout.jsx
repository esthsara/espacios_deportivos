
// src/components/layout/DashboardLayout.jsx
import React from 'react';

export default function DashboardLayout({ children }) {
  return (
    <div className="p-4 bg-gray-100 min-h-screen">
      <header className="mb-4">Encabezado del dashboard</header>
      <main>{children}</main>
    </div>
  );
}

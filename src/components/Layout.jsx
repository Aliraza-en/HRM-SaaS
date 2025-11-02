import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

const Layout = ({ children }) => {
  return (
    <div className="hrm-container">
      <Sidebar />
      <div className="hrm-main">
        <Header />
        <main className="hrm-content">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;

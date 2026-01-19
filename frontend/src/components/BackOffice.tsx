import React from "react";
import Navbar from "./layout/Navbar";
import Sidebar from "./layout/Sidebar";
import Footer from "./layout/Footer";

const BackOffice = ({ children }: {children : React.ReactNode}) => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6">
          <div >{children}</div>
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default BackOffice;

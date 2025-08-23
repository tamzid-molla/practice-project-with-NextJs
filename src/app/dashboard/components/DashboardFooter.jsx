import React from "react";

export default function DashboardFooter() {
  return (
    <footer className="w-full py-4 shadow-lg px-6 bg-white text-center text-sm text-gray-500">
      © {new Date().getFullYear()} AmarHaat. All rights reserved.
    </footer>
  );
}

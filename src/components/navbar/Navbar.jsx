import React from "react";
import Logo from "./Logo";
import Name from "./Name";

export default function Navbar() {
  return (
    <header className="bg-white border-b">
      <div className="container mx-auto px-4 py-3 flex items-center">
        <Logo />
        <Name />
      </div>
    </header>
  );
}

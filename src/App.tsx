import React from "react";
import Navbar from "./components/Navbar/Navbar";
import type { PillItem } from "./components/Navbar/Navbar";


const items: PillItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

function App() {
  return (
    <div>
      <Navbar items={items} />
    </div>
  );
}

export default App;

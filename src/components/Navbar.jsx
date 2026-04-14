import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/80 backdrop-blur-md border-b border-gray-800"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <h1
  onClick={() => {
    document.getElementById("home").scrollIntoView({
      behavior: "smooth",
    });
  }}
  className="text-2xl font-bold tracking-widest text-[#C9A96E] cursor-pointer"
>
  AUREON
</h1>

        {/* Menu */}
       <ul className="hidden md:flex gap-8 text-sm font-medium">
  {[
    { name: "Home", id: "home" },
    { name: "Retail", id: "retail" },
    { name: "Luxury", id: "luxury" },
    { name: "Events", id: "events" },
  ].map((item) => (
    <li
      key={item.name}
      className="cursor-pointer hover:text-[#C9A96E] transition duration-300"
      onClick={() => {
        document.getElementById(item.id).scrollIntoView({
          behavior: "smooth",
        });
      }}
    >
      {item.name}
    </li>
  ))}
</ul>
      </div>
    </nav>
  );
}
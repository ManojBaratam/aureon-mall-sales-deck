import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Stats from "./sections/Stats";
import Retail from "./sections/Retail";
import Luxury from "./sections/Luxury";
import Entertainment from "./sections/Entertainment";
import Events from "./sections/Events";
import Booking from "./sections/Booking";

function App() {
  return (
    <div className="bg-black text-white">
      <Navbar />
      <Hero />
      <Stats />
      <Retail />
      <Luxury />
      <Entertainment />
      <Events />
      <Booking />
    </div>
  );
}

export default App;
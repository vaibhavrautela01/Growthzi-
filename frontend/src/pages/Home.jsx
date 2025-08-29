import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "./About";
import Footer from "../components/Footer";
function Home() {
  return (
    <div className="App">
      <Navbar />
      <Hero/>
      <About/>
      <Footer/>
    </div>
  );
}

export default Home;






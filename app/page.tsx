import Footer from "./components/Footer";
import Demo from "./components/Home/Demo";
import Features from "./components/Home/Features";
import Hero from "./components/Home/Hero";
import Nav from "./components/Nav";

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-black text-white overflow-x-hidden">
      <Nav/>
      <Hero/>
      <Demo/>
      <Features/>
      <Footer/>
    </main>
  );
}

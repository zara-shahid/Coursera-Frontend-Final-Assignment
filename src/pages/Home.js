import Hero from "../components/Hero";
import Menu from "../components/Menu";
import About from "../components/About";
import ReservationForm from "../components/ReservationForm";
import OrderOnline from "../components/OrderOnline";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <Menu />
      <About />
      <ReservationForm />
      <OrderOnline />
      <Footer />
    </>
  );
}

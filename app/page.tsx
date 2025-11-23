'use client';

import Header from "./components/Header";
import Hero from "./components/Hero";
import Planing from "./components/Planing";
import TicketForm from "./components/TicketForm";
import Footer from "./components/Footer";

export default function Page() {
  return (
    <>
      <Header />
      <Hero />
      <Planing />
      <TicketForm />
      <Footer />
    </>
  );
}

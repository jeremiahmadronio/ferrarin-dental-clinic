import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ServicesCatalog from "@/components/ServicesCatalog";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Services | Ferraren Dental Clinic",
  description:
    "Explore our dental treatments in Makati and BGC including Braces, Zoom Teeth Whitening, Implants, Veneers, Crowns, and Preventive Care.",
};

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <ServicesCatalog />
      </main>
      <Footer />
    </div>
  );
}

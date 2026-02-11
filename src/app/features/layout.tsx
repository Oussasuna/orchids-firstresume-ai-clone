import Navbar from "@/components/sections/navbar";
import Footer from "@/components/sections/footer";

export default function FeaturesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}

import Navbar from "@/components/sections/navbar";
import Footer from "@/components/sections/footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "For Universities - FirstResume | AI Career Platform for Education",
  description: "AI Career Platform that maximises student employability. Help your students with personalised career planning, global job opportunities, resume writing, job applications and interview preparation.",
};

export default function AcademiaLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}

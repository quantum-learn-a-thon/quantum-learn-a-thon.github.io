import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import RegistrationSection from "@/components/registration/RegistrationSection";

export default function RegistrationPage() {
  return (
    <main className="pt-8">
      <div className="container-x">
        <Link href="/#register" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white">
          <ArrowLeft className="h-4 w-4" /> Back to Quantum-Learn-A-Thon
        </Link>
      </div>
      <RegistrationSection />
    </main>
  );
}

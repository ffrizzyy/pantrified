import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { UiProvider } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Syarat layanan · Pantrified",
  description: "Aturan pemakaian demo Pantrified, batas perkiraan harga dan gizi, serta lisensi.",
};

export default function Page() {
  return (
    <UiProvider>
      <LegalPage kind="terms" />
    </UiProvider>
  );
}

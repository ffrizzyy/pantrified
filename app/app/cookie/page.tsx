import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { UiProvider } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Kebijakan cookie · Pantrified",
  description: "Pantrified tidak memakai cookie. Ini penyimpanan lokal yang dipakai dan cara menghapusnya.",
};

export default function Page() {
  return (
    <UiProvider>
      <LegalPage kind="cookies" />
    </UiProvider>
  );
}

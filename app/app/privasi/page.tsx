import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { UiProvider } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Kebijakan privasi · Pantrified",
  description: "Apa yang Pantrified simpan di perangkatmu, dan apa yang tidak pernah dikirim.",
};

export default function Page() {
  return (
    <UiProvider>
      <LegalPage kind="privacy" />
    </UiProvider>
  );
}

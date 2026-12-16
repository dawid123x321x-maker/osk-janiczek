import type { Metadata } from "next";
import { AuthCard } from "@/components/auth/auth-card";
import { NewPasswordForm } from "@/components/auth/new-password-form";

export const metadata: Metadata = { title: "Ustaw hasło", robots: { index: false } };

export default function NewPasswordPage() {
  return (
    <AuthCard
      title="Ustaw własne hasło"
      lead="Hasło od ośrodka było tymczasowe. Wymyśl własne, którego będziesz używać przy kolejnych logowaniach."
    >
      <NewPasswordForm />
    </AuthCard>
  );
}

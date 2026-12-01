import React, { Suspense } from "react";
import { ResetPasswordForm } from "@/components/app/PasswordForms";

export const metadata = { title: "Reset password — VentureForge AI", robots: { index: false } };

export default function Page() {
  return (
    <Suspense>
      <ResetPasswordForm />
    </Suspense>
  );
}

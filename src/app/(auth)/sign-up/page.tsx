import React, { Suspense } from "react";
import { AuthForm } from "@/components/app/AuthForm";

export const metadata = { title: "Create account — VentureForge AI" };

export default function Page() {
  return (
    <Suspense>
      <AuthForm mode="sign-up" />
    </Suspense>
  );
}

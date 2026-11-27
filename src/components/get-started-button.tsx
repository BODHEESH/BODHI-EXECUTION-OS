"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";

// One click: sign in as the owner (no email/password) and open the dashboard.
export function GetStartedButton() {
  const [loading, setLoading] = useState(false);
  return (
    <Button
      size="lg"
      className="mr-4"
      disabled={loading}
      onClick={async () => {
        setLoading(true);
        await signIn("credentials", { bypass: "1", callbackUrl: "/dashboard" });
      }}
    >
      {loading ? "Opening..." : "Get Started"}
    </Button>
  );
}

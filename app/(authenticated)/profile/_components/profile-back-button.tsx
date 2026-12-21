"use client";

import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ProfileBackButton() {
  const router = useRouter();

  return (
    <Button type="button" variant="secondary" size="lg" onClick={() => router.back()} className={"mb-3"}>
      <ChevronLeft />
      Back
    </Button>
  );
}

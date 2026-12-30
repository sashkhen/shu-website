import type { Metadata } from "next";

import { Background } from "@/components/Background";
import { NotFound } from "@/components/NotFound";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFoundPage() {
  return (
    <>
      <Background />
      <NotFound />
    </>
  );
}

import type { Metadata } from "next";
import { NotFoundContent } from "@/app/components/NotFoundContent";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export default function LocaleNotFound() {
  return <NotFoundContent />;
}

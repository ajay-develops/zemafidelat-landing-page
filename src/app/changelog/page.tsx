import { LegalDocumentPage } from "@/components/legal/legal-document-page";
import { changelog } from "@/lib/changelog";
import { getLegalPageMetadata } from "@/lib/legal/metadata";
import type { Metadata } from "next";

export const metadata: Metadata = getLegalPageMetadata({
  title: "What's New",
  description:
    "Release notes for every version of Zema Fidelat, the app for learning the Tigrinya alphabet.",
  path: "/changelog",
});

export default function ChangelogPage() {
  return <LegalDocumentPage content={changelog} />;
}

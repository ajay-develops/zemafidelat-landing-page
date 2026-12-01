import type { LegalDocument } from "@/lib/legal/types";

/*
 * The public changelog at /changelog, newest version first.
 *
 * Each entry repeats the store release notes in
 * zema-frontend/docs/release-notes/<version>.txt. When a new version ships,
 * add it at the top of `sections` and move `lastUpdated` / `updatedAt`.
 * Section ids (e.g. /changelog#1-3-4) are links people may share, so keep
 * them stable.
 *
 * Rendered with the legal-page layout, so text may contain **bold** markup.
 */
export const changelog = {
  title: "What's new in Zema Fidelat",
  lastUpdated: "1 December 2026",
  updatedAt: "2026-12-01",
  intro: [
    {
      type: "paragraph",
      text:
        "Every update to Zema Fidelat: Learn Tigrinya on Google Play and the App Store, newest first. Updates reach your phone through the store as usual.",
    },
  ],
  sections: [
    {
      id: "1-3-4",
      title: "Version 1.3.4",
      blocks: [
        { type: "paragraph", text: "**December 2026**" },
        {
          type: "bullets",
          items: [
            "A simpler parent question: a quick two-digit addition or subtraction instead of multiplication.",
          ],
        },
      ],
    },
    {
      id: "1-3-3",
      title: "Version 1.3.3",
      blocks: [
        { type: "paragraph", text: "**October 2026**" },
        {
          type: "bullets",
          items: [
            "Four new avatars to choose from: a shark, a lion, an elephant and a tiger. There are now 12 in all, shown four to a row.",
            "A new Rate Us button in About the App takes you straight to the store to leave a review.",
            "Our updated business address in the Privacy Policy and Terms of Use.",
          ],
        },
      ],
    },
    {
      id: "1-3-2",
      title: "Version 1.3.2",
      blocks: [
        { type: "paragraph", text: "**October 2026**" },
        {
          type: "bullets",
          items: [
            "New and improved pictures for many words, with East African skin tones, arrows on the body-part words, and clearer pictures for the days, numbers and Eritrea.",
            "Updated letter pronunciations and a corrected recording for the letter ዒ.",
            "Two words have been set aside for a later update.",
          ],
        },
      ],
    },
    {
      id: "1-3-1",
      title: "Version 1.3.1",
      blocks: [
        { type: "paragraph", text: "**October 2026**" },
        {
          type: "bullets",
          items: [
            "The optional phone number field has been removed from account info. The app no longer asks for or stores a phone number.",
          ],
        },
      ],
    },
    {
      id: "1-3-0",
      title: "Version 1.3.0",
      blocks: [
        { type: "paragraph", text: "**October 2026**" },
        {
          type: "bullets",
          items: [
            "114 new Tigrinya words: most letters now come with several words to learn.",
            "New pictures for the words, clearer and more true to life.",
            "New recordings for many words and for the letters ሀ, ሐ and አ.",
            "Corrected spellings, meanings and pronunciations.",
            "A few words have been retired or saved for a later update.",
          ],
        },
      ],
    },
  ],
} as const satisfies LegalDocument;

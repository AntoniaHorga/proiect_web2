import type { ReactNode } from "react";

// Root layout required by Next.js. No screens and no styles yet (D-016: Tailwind, with the first screen).
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro">
      <body>{children}</body>
    </html>
  );
}

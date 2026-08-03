// Root layout for the whole app. Wraps every page (the deck at "/" and the
// live demo at "/demo") and pulls in the global stylesheet.
import "./globals.css";

export const metadata = {
  title: "Compliance Droid — Factory product proposal",
  description:
    "The governance layer that lets autonomous coding agents ship in regulated industries. A product proposal for Factory by Garrett O'Hanlon.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

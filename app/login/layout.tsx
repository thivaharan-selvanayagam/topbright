import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Student Portal Login",
  description: "Log in to the Top Bright Academy Student Portal.",
  robots: { index: false, follow: false },
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

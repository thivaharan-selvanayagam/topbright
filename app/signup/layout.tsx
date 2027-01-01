import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Student Portal Registration",
  description: "Register your Top Bright Academy Student Portal account.",
  robots: { index: false, follow: false },
};

export default function SignupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

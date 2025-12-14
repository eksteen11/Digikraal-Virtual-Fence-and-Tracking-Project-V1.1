import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us - Get in Touch with Digikraal",
  description: "Contact Digikraal for consultations, demos, or to learn more about our livestock management solutions. We're here to help transform your farm.",
  openGraph: {
    title: "Contact Digikraal - Get in Touch",
    description: "Contact Digikraal for consultations, demos, or to learn more about our livestock management solutions.",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}



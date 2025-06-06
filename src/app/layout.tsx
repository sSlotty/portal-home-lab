import ClientLayout from "@/components/layout/ClientLayout";
import { Poppins } from "next/font/google";

export const metadata = {
  title: "Admin Dashboard",
  description: "Dashboard layout with sidebar and navbar",
};

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-poppins",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} font-sans`}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}

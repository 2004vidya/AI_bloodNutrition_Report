import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "AI Blood Nutrition",
  description: "Get AI-powered meal & supplement suggestions from your blood report",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="p-4">{children}</main>
      </body>
    </html>
  );
}


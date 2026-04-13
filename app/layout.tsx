import type { Metadata } from "next";
import { Header } from "./header";

export const metadata: Metadata = {
  title: "Бриф на розробку IT проєкту",
  description: "Заповніть форму для оцінки вашого проєкту",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uk">
      <body style={{ margin: 0, padding: 0 }}>
        <Header />
        {children}
      </body>
    </html>
  );
}
export const metadata = {
  title: "Mitarsh Energy ? Logo Preview",
  description: "Modern minimalist logo for Mitarsh Energy with download options.",
  icons: {
    icon: "/favicon.svg"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}

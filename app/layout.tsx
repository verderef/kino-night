export const metadata = { title: "Kino Night", description: "Secure Forum" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ backgroundColor: "black", color: "white", fontFamily: "sans-serif" }}>
        {children}
      </body>
    </html>
  );
}

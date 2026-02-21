
export const metadata = {
  title: "Gracia Bakes & Kitchen",
  description: "Premium Catering Services for All Events"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Arial, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}

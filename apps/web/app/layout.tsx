import "./globals.css"

export const metadata = {
  title: "ProfitLens",
  description: "E-commerce profit analytics platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <nav className="bg-gray-800 text-white p-4 shadow-lg">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="text-2xl font-bold">
              <a href="/" className="hover:text-blue-400">ProfitLens</a>
            </div>
            
            <div className="flex gap-6">
              <a href="/" className="hover:text-blue-400">Home</a>
              <a href="/dashboard" className="hover:text-blue-400">Dashboard</a>
              <a href="/dashboard/products" className="hover:text-blue-400">Products</a>
              <a href="/dashboard/analytics" className="hover:text-blue-400">Analytics</a>
              <a href="/pricing" className="hover:text-blue-400">Pricing</a>
              <a href="/login" className="hover:text-blue-400">Login</a>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
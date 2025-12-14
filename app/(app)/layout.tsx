// Protected app layout
// This will include authentication checks and app navigation

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      {/* App navigation will go here */}
      <main>{children}</main>
    </div>
  );
}



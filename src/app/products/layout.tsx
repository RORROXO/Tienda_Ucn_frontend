export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
        hola desde el leyout de products
        {children}
    </div>
  );
}
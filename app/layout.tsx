import './globals.css'

export const metadata = {
  title: 'Restaurant Menu',
  description: 'Modern Restaurant Ordering System',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
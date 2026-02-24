import './globals.css'

export const metadata = {
  title: 'עזרא — מורה AI לבגרות באזרחות',
  description: 'מורה AI שעוזר לתלמידים להתכונן לבגרות באזרחות',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
}

export default function RootLayout({ children }) {
  return (
    <html lang="he" dir="rtl">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Rubik:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-rubik" dir="rtl" style={{ direction: 'rtl' }}>
        {children}
      </body>
    </html>
  )
}

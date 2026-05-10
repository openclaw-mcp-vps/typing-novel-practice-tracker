import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TypeNovel — Track Typing Speed Through Classic Literature',
  description: 'Analytics dashboard tracking WPM improvement, accuracy trends, and reading comprehension across novels and genres. For touch typists, coders, writers, and stenographers.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a939716a-ef81-474b-8596-7eb0afbefb9c"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}

import './globals.css'
import { Toaster } from 'react-hot-toast'
import { Poppins } from 'next/font/google'

const poppins = Poppins({ subsets: ['latin'], weight: ['400','500','600','700','800'] })

export const metadata = { title: 'WellVantage', description: 'Gym Management', icons: { icon: '/logo.jpg' } }

export default function RootLayout({ children }:{ children: React.ReactNode }){
  return (
    <html lang="en">
      <body className={poppins.className}>
        {children}
        <Toaster position="top-center"/>
      </body>
    </html>
  )
}

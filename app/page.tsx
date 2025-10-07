import Link from 'next/link'
import Carousel from '@/components/Carousel'

export default function Home(){
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      <div className="relative min-h-[60vh] lg:min-h-screen">
        <Carousel/>
      </div>
      <div className="flex items-center justify-center p-8 bg-white">
        <div className="max-w-md w-full text-center space-y-8">
          <h1 className="text-3xl font-extrabold text-gray-900">Welcome to</h1>
          <div className="flex items-center justify-center gap-3">
            <img src="/logo.jpg?v=2" alt="logo" className="w-9 h-9 rounded-2xl"/>
            <div className="text-4xl font-extrabold text-green-500">Wellvantage</div>
          </div>
          <Link href="/sign-up" className="inline-block bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-full font-semibold shadow-soft">
            Gym Owner - Sign Up
          </Link>
          <div>
            <Link href="/login" className="text-gray-800 hover:text-green-600 inline-block">Log In</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

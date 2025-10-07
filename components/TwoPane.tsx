import Logo from './Logo'

export default function TwoPane({ children, title }:{ children: React.ReactNode; title?: string }){
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      <div className="hidden lg:block bg-brand relative">
        <div className="absolute inset-0">
          {/* Optional: carousel or solid green */}
        </div>
      </div>
      <div className="bg-white flex items-center justify-center p-6 lg:p-10">
        <div className="w-full max-w-xl">
          <div className="mb-8 flex items-center gap-4">
            <Logo />
          </div>
          {title ? <h1 className="text-3xl font-bold mb-6">{title}</h1> : null}
          {children}
        </div>
      </div>
    </div>
  )
}

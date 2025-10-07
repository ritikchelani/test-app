import Image from 'next/image'
export default function Logo({ size=88 }: { size?: number }) {
  return (
    <div className="flex items-center gap-4">
      <Image src="/logo.jpg?v=2" alt="Wellvantage" width={size} height={size} className="rounded-2xl" />
      <span className="text-3xl font-extrabold tracking-tight">Wellvantage</span>
    </div>
  )
}

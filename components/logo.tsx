import Image from "next/image"
import Link from "next/link"

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3 group cursor-pointer transition-all duration-300 hover:scale-105">
      <div className="relative w-12 h-12 flex items-center justify-center">
        <div className="absolute inset-0 bg-primary/20 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
        <Image
          src="/nr-logo.png"
          alt="Nour Rahmouni - NR Logo"
          width={48}
          height={48}
          priority
          className="object-contain drop-shadow-lg relative z-10"
        />
      </div>
    </Link>
  )
}

import Link from "next/link"
import { Home, FileCode, BarChart3, Send } from "lucide-react"

export default function Sidebar() {
  return (
    <div className="w-16 bg-white border-r flex flex-col items-center py-6 gap-8">
      <div className="font-bold text-lg">
        <Link href="/">
          <div className="flex items-center justify-center">
            <span className="text-black">m</span>
            <span className="text-black">c</span>
            <span className="text-black">s</span>
          </div>
        </Link>
      </div>

      <div className="flex flex-col gap-8">
        <Link href="/explore" className="flex flex-col items-center gap-1">
          <div className="w-8 h-8 rounded-md bg-blue-100 flex items-center justify-center text-blue-500">
            <BarChart3 size={18} />
          </div>
          <span className="text-xs">Explore</span>
        </Link>

        <Link href="/analysis" className="flex flex-col items-center gap-1">
          <div className="w-8 h-8 rounded-md bg-black flex items-center justify-center text-white">
            <FileCode size={18} />
          </div>
          <span className="text-xs">Analysis</span>
        </Link>

        <Link href="/mint" className="flex flex-col items-center gap-1">
          <div className="w-8 h-8 rounded-md bg-blue-100 flex items-center justify-center text-blue-500">
            <Home size={18} />
          </div>
          <span className="text-xs">Mint</span>
        </Link>
      </div>

      <div className="mt-auto">
        <Link href="/analysis" className="flex flex-col items-center gap-1">
          <div className="w-8 h-8 rounded-md bg-gray-100 flex items-center justify-center text-gray-500">
            <Send size={18} />
          </div>
          <span className="text-xs">Agent</span>
        </Link>
      </div>
    </div>
  )
}


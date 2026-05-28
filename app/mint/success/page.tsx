import { Plus } from "lucide-react"

export default function MintSuccessPage() {
  return (
    <div className="max-w-5xl mx-auto pt-8">
      <div className="text-center mb-2 text-gray-500 text-sm">Modular Code Marketplace</div>

      <div className="flex items-center justify-center mb-4">
        <div className="w-8 h-8 rounded-md bg-blue-100 flex items-center justify-center text-blue-500 mr-2">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M12 2L2 7L12 12L22 7L12 2Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M2 17L12 22L22 17"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M2 12L12 17L22 12"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h1 className="text-2xl font-bold">Code NFT Mint</h1>
      </div>

      <div className="text-center mb-8">
        <p>Congratulations! Your NFT Mint is successfully completed!</p>
      </div>

      <div className="flex justify-center">
        <div className="w-72 border border-blue-200 rounded-xl p-4 bg-white shadow-sm">
          <div className="relative">
            <div className="gradient-card p-6 rounded-lg flex flex-col items-center">
              <div className="absolute top-2 right-2">
                <Plus size={16} className="text-white" />
              </div>

              <div className="text-center">
                <h3 className="text-xl font-semibold text-white mb-1">Eliza Plugin</h3>
                <p className="text-xs text-white opacity-80">by "0xdf2Zsdfe4"</p>
                <p className="text-xs text-white opacity-80">Mint #1 / 1000</p>
              </div>

              <div className="mt-4 w-full">
                <div className="bg-green-500 text-white text-xs rounded py-1 px-3 text-center">Date of Release</div>
                <div className="bg-white text-center py-1 rounded mt-1 text-sm">2025-04-12</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


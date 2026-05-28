import { Plus } from "lucide-react"

export default function MintPage() {
  return (
    <div className="max-w-5xl mx-auto pt-8">
      <div className="text-center mb-2 text-gray-500 text-sm">Modular Code Marketplace</div>

      <div className="flex items-center justify-center mb-8">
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

      <div className="text-center mb-6">
        <p>Name your NFT and verify to Mint!</p>
      </div>

      <div className="flex justify-center gap-6">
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

              <button className="mt-4 bg-black text-white text-xs rounded-full py-1 px-4">View on Etherscan</button>
            </div>
          </div>
        </div>

        <div className="w-72">
          <div className="bg-blue-500 text-white p-4 rounded-lg mb-4">
            <h3 className="text-lg font-medium mb-2">Web3 Wallet Address</h3>
            <div className="bg-white text-blue-500 p-2 rounded text-center">"0xdf2Zsdfe4"</div>
            <p className="text-xs mt-2 opacity-80 text-center">Connected wallet address</p>
          </div>

          <div className="bg-gray-200 p-3 rounded-lg mb-4">
            <input
              type="text"
              placeholder="Enter NFT name"
              className="w-full bg-white border border-gray-300 rounded p-2 text-sm"
            />
          </div>

          <div className="flex gap-2">
            <button className="w-full bg-blue-500 text-white py-2 rounded-lg flex items-center justify-center">
              <svg
                className="mr-2"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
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
              Mint
            </button>
            <button className="w-10 h-10 bg-blue-500 text-white rounded-lg flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M5 12H19M19 12L12 5M19 12L12 19"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}


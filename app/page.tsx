import Link from "next/link"

export default function HomePage() {
  return (
    <div className="max-w-5xl mx-auto pt-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 tracking-tight">Modular Code Marketplace</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          AI-powered smart contract analysis + Code NFT minting for Web3 developers
        </p>
        <p className="text-sm text-blue-600 mt-2">Chainless Security • Verifiable Code NFTs</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link href="/analysis">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-md bg-blue-100 flex items-center justify-center text-blue-500 mb-4">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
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
            <h2 className="text-xl font-semibold mb-2">Smart Contract Analysis</h2>
            <p className="text-gray-600">Scan your smart contracts for vulnerabilities and security issues</p>
          </div>
        </Link>

        <Link href="/mint">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-md bg-blue-100 flex items-center justify-center text-blue-500 mb-4">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M19 11H5M5 11L11 5M5 11L11 17"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h2 className="text-xl font-semibold mb-2">Code NFT Mint</h2>
            <p className="text-gray-600">Mint your code as NFTs and share with the community</p>
          </div>
        </Link>

        <Link href="/explore">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-md bg-blue-100 flex items-center justify-center text-blue-500 mb-4">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="M15 12L12 9M12 9L9 12M12 9V15"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h2 className="text-xl font-semibold mb-2">Explore Modules</h2>
            <p className="text-gray-600">Discover modules for AI, DeFi, Wallet, and Privacy applications</p>
          </div>
        </Link>
      </div>
    </div>
  )
}


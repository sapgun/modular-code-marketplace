import AgentChat from "@/components/agent-chat"

export default function AnalysisPage() {
  return (
    <div className="max-w-5xl mx-auto pt-8">
      <div className="flex items-center mb-6">
        <div className="w-8 h-8 rounded-md bg-blue-100 flex items-center justify-center text-blue-500 mr-3">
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
        <h1 className="text-2xl font-bold">Smart Contract Vulnerability Analysis</h1>
      </div>

      <div className="bg-green-100 rounded-md p-4 mb-6 flex items-center">
        <p className="text-sm">Chat with the MCS agent to analyze your smart contract and mint NFTs</p>
      </div>

      <AgentChat />
    </div>
  )
}


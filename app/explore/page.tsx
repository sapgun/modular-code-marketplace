import { Plus } from "lucide-react"

export default function ExplorePage() {
  return (
    <div className="max-w-5xl mx-auto pt-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Wireframe - 11</h1>

        <div className="flex items-center text-sm text-gray-500">
          <span>scroll down</span>
          <svg
            className="ml-2"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1" fill="none" />
            <path
              d="M8 12L12 16L16 12"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <ModuleCard
          title="AI"
          description="AI modules for secure, fast, and trustworthy transactions"
          count="5,386"
          tags={["Smart", "ML", "GPT", "CV", "NLP"]}
        />

        <ModuleCard
          title="Defi"
          description="Defi modules for secure, fast, and trustworthy transactions"
          count="14,002"
          tags={["LP", "Swap", "Lending", "AMM", "DEX"]}
        />

        <ModuleCard
          title="Wallet"
          description="Wallet modules for secure, fast, and trustworthy transactions"
          count="4,985"
          tags={["Storage", "Transfer", "Multi", "Hardware"]}
        />

        <ModuleCard
          title="Privacy"
          description="Privacy modules for secure, fast, and trustworthy transactions"
          count="1,102"
          tags={["ZK", "Mixer", "Encrypt", "VPN", "Onchain"]}
        />
      </div>
    </div>
  )
}

function ModuleCard({
  title,
  description,
  count,
  tags,
}: {
  title: string
  description: string
  count: string
  tags: string[]
}) {
  return (
    <div className="relative">
      <div className="gradient-card p-6">
        <div className="absolute top-2 right-2">
          <Plus size={16} className="text-white" />
        </div>

        <h2 className="text-xl font-semibold text-white mb-2">{title}</h2>
        <p className="text-sm text-white opacity-80 mb-4">{description}</p>

        <div className="mb-4">
          <div className="text-xs text-white opacity-70">Registered module count</div>
          <div className="text-lg font-semibold text-white">{count}</div>
        </div>

        <div className="flex flex-wrap gap-2">
          {tags.map((tag, index) => (
            <span key={index} className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}


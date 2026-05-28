"use client"

import type React from "react"

import { useState } from "react"
import { Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

type Message = {
  sender: "agent" | "user"
  content: string
  isCode?: boolean
  actions?: {
    text: string
    href: string
  }[]
}

export default function AgentChat() {
  const [input, setInput] = useState("")
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "agent",
      content:
        "Hello! I'm your MCS agent. I can help you analyze smart contracts for vulnerabilities and assist with NFT minting. What would you like to do today?",
    },
  ])

  const handleSend = () => {
    if (!input.trim()) return

    // Add user message
    const newMessages = [...messages, { sender: "user", content: input }]
    setMessages(newMessages)
    setInput("")

    // Simulate agent response based on user input
    setTimeout(() => {
      if (input.toLowerCase().includes("analyze") || input.toLowerCase().includes("contract")) {
        setMessages([
          ...newMessages,
          {
            sender: "agent",
            content: "Great! Please paste your smart contract code, and I'll analyze it for you.",
          },
        ])
      } else if (input.toLowerCase().includes("mint") || input.toLowerCase().includes("nft")) {
        setMessages([
          ...newMessages,
          {
            sender: "agent",
            content: "I can help you mint your code as an NFT. Would you like to proceed to the minting page?",
            actions: [{ text: "Go to NFT Minting", href: "/mint" }],
          },
        ])
      } else if (input.includes("{") && input.includes("}")) {
        // Assume it's code
        setMessages([
          ...newMessages,
          {
            sender: "agent",
            content:
              "I've analyzed your contract and found the following issues:\n\n1. Re-Entrancy Vulnerability Detected\n2. Missing Events for State Changes\n3. Package Dependencies OK\n\nWould you like me to help you fix these issues or would you like to mint this contract as an NFT for educational purposes?",
            actions: [{ text: "Proceed to NFT Minting", href: "/mint" }],
          },
        ])
      } else {
        setMessages([
          ...newMessages,
          {
            sender: "agent",
            content:
              "I'm here to help with smart contract analysis and NFT minting. Could you provide more details about what you'd like to do?",
          },
        ])
      }
    }, 1000)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="flex flex-col h-[500px]">
      <div className="flex-1 bg-black rounded-md p-6 mb-4 overflow-y-auto">
        <div className="space-y-4">
          {messages.map((message, index) => (
            <div key={index} className={`flex items-start ${message.sender === "user" ? "justify-end" : ""}`}>
              {message.sender === "agent" && (
                <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white mr-3 flex-shrink-0">
                  MCS
                </div>
              )}

              <div
                className={`rounded-lg p-3 text-white text-sm max-w-[80%] ${
                  message.sender === "user" ? "bg-blue-600" : "bg-gray-800"
                }`}
              >
                {message.isCode ? (
                  <pre className="bg-gray-900 p-2 rounded text-xs overflow-x-auto whitespace-pre-wrap">
                    {message.content}
                  </pre>
                ) : (
                  <p className="whitespace-pre-line">{message.content}</p>
                )}

                {message.actions && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {message.actions.map((action, i) => (
                      <Link key={i} href={action.href} className="bg-blue-500 text-white text-xs px-3 py-1 rounded-md">
                        {action.text}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {message.sender === "user" && (
                <div className="w-8 h-8 rounded-full bg-gray-500 flex items-center justify-center text-white ml-3 flex-shrink-0">
                  You
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="relative">
        <textarea
          className="w-full h-20 bg-black text-white rounded-md p-4 text-sm pr-12"
          placeholder="Type your message to the MCS agent..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        ></textarea>

        <Button
          className="absolute bottom-3 right-3 bg-blue-500 text-white p-2 rounded-full h-8 w-8 flex items-center justify-center"
          onClick={handleSend}
        >
          <Send size={16} />
        </Button>
      </div>
    </div>
  )
}


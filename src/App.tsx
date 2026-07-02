import { useState } from 'react'
import { Sidebar } from './components/Sidebar'
import { ChatArea } from './components/ChatArea'
import { RefillModal } from './components/RefillModal'
import { SpinWheel } from './components/SpinWheel'
import { AppThemeProvider } from './theme'
import { useChat } from './state/useChat'
import type { WheelOutcome } from './lib/wheel'
import './App.css'

function App() {
  const {
    messages,
    tokens,
    coins,
    isThinking,
    thinkingStatus,
    thinkingVideoId,
    spinMeter,
    send,
    newChat,
    refill,
    adjustTokens,
    bankrupt,
    addCoins,
    resetSpinMeter,
  } = useChat()
  const [showRefill, setShowRefill] = useState(false)
  const [showWheel, setShowWheel] = useState(false)
  // Seconds for a wheel-imposed timeout modal (null = none).
  const [timeoutSecs, setTimeoutSecs] = useState<number | null>(null)

  const handleRefillComplete = () => {
    refill()
    setShowRefill(false)
  }

  const handleWheelResult = (outcome: WheelOutcome) => {
    switch (outcome.kind) {
      case 'tokens':
        adjustTokens(outcome.delta)
        break
      case 'coins':
        addCoins(outcome.amount)
        break
      case 'bankrupt':
        bankrupt()
        break
      case 'timeout':
        setTimeoutSecs(outcome.seconds)
        break
    }
    resetSpinMeter()
    setShowWheel(false)
  }

  return (
    <AppThemeProvider>
      <div className="app">
        <Sidebar
          tokens={tokens}
          coins={coins}
          spinMeter={spinMeter}
          onNewChat={newChat}
          onRefill={() => setShowRefill(true)}
          onSpin={() => setShowWheel(true)}
        />
        <ChatArea
          messages={messages}
          isThinking={isThinking}
          thinkingStatus={thinkingStatus}
          thinkingVideoId={thinkingVideoId}
          onSend={send}
        />
        {showRefill && <RefillModal onComplete={handleRefillComplete} />}
        {showWheel && <SpinWheel onResult={handleWheelResult} />}
        {timeoutSecs !== null && (
          <RefillModal
            seconds={timeoutSecs}
            title="⏳ Wheel timeout!"
            body="The wheel says you wait. Sit tight while your dopamine cools down — or mash the spacebar to speed it up."
            onComplete={() => setTimeoutSecs(null)}
          />
        )}
      </div>
    </AppThemeProvider>
  )
}

export default App

"use client"

import * as React from "react"
import { LogoLoader } from "@/components/logo-loader"

export default function LoaderPage() {
  const [key, setKey] = React.useState(0)
  const [show, setShow] = React.useState(true)

  const replay = () => {
    setShow(false)
    setTimeout(() => {
      setKey((k) => k + 1)
      setShow(true)
    }, 550)
  }

  return (
    <>
      <LogoLoader key={key} show={show} minDuration={999_999} />
      <button
        onClick={replay}
        className="fixed bottom-8 left-1/2 z-[101] -translate-x-1/2 rounded-full border border-white/20 bg-white/10 px-6 py-2.5 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white/20"
      >
        Replay
      </button>
    </>
  )
}

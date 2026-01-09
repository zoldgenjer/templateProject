"use client"

import { Button } from "@/components/ui/button"

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <h1 className="text-lg font-bold">
          Keripik Tempe Boga Rasa
        </h1>

        <Button size="sm">Pesan Sekarang</Button>
      </div>
    </header>
  )
}


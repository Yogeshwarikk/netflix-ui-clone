"use client"

import { useEffect, useCallback } from "react"
import { X } from "lucide-react"

interface TrailerModalProps {
  videoKey: string
  onClose: () => void
}

export default function TrailerModal({ videoKey, onClose }: TrailerModalProps) {
  const handleEscape = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    },
    [onClose]
  )

  useEffect(() => {
    document.addEventListener("keydown", handleEscape)
    // Prevent body scroll while modal is open
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", handleEscape)
      document.body.style.overflow = ""
    }
  }, [handleEscape])

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-netflix-black/90 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Movie trailer"
    >
      <div
        className="relative w-full max-w-4xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 flex h-8 w-8 items-center justify-center rounded-full bg-netflix-gray text-foreground transition-colors hover:bg-netflix-red"
          aria-label="Close trailer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* YouTube iframe */}
        <div className="relative w-full overflow-hidden rounded-md" style={{ paddingBottom: "56.25%" }}>
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube.com/embed/${videoKey}?autoplay=1&mute=0&controls=1&rel=0`}
            title="Movie Trailer"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  )
}

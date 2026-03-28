"use client"

import { useLayoutEffect, useRef } from "react"
import type React from "react"
import { useInView } from "motion/react"
import { annotate } from "rough-notation"
import { type RoughAnnotation } from "rough-notation/lib/model"

type AnnotationAction =
  | "highlight"
  | "underline"
  | "box"
  | "circle"
  | "strike-through"
  | "crossed-off"
  | "bracket"

interface HighlighterProps {
  children: React.ReactNode
  action?: AnnotationAction
  color?: string
  strokeWidth?: number
  animationDuration?: number
  iterations?: number
  padding?: number
  multiline?: boolean
  isView?: boolean
}

export function Highlighter({
  children,
  action = "highlight",
  color = "#ffd1dc",
  strokeWidth = 1.5,
  animationDuration = 600,
  iterations = 2,
  padding = 2,
  multiline = true,
  isView = false,
}: HighlighterProps) {
  const elementRef = useRef<HTMLSpanElement>(null)

  const isInView = useInView(elementRef, {
    once: true,
    margin: "-10%",
  })

  // If isView is false, always show. If isView is true, wait for inView
  const shouldShow = !isView || isInView

  useLayoutEffect(() => {
    const element = elementRef.current
    let annotation: RoughAnnotation | null = null
    let resizeObserver: ResizeObserver | null = null
    let timeoutId: NodeJS.Timeout | null = null

    if (shouldShow && element) {
      // Large delay to ensure Framer Motion entrance animations are 100% complete
      // before calculating coordinates.
      timeoutId = setTimeout(() => {
        const annotationConfig = {
          type: action,
          color,
          strokeWidth,
          animationDuration,
          iterations,
          padding,
          multiline,
        }

        const currentAnnotation = annotate(element, annotationConfig)
        annotation = currentAnnotation
        currentAnnotation.show()

        const handleUpdate = () => {
          currentAnnotation.hide()
          currentAnnotation.show()
        }

        resizeObserver = new ResizeObserver(handleUpdate)
        resizeObserver.observe(element)
        resizeObserver.observe(document.body)
        window.addEventListener("resize", handleUpdate)
        window.addEventListener("scroll", handleUpdate)
      }, 1500)
    }

    return () => {
      if (timeoutId) clearTimeout(timeoutId)
      annotation?.remove()
      if (resizeObserver) resizeObserver.disconnect()
      window.removeEventListener("resize", () => {}) // This is a bit loose but cleaner than nothing
      window.removeEventListener("scroll", () => {})
    }
  }, [
    shouldShow,
    action,
    color,
    strokeWidth,
    animationDuration,
    iterations,
    padding,
    multiline,
  ])

  return (
    <span ref={elementRef} className="relative inline bg-transparent">
      {children}
    </span>
  )
}

'use client'
import { useRef } from 'react'
import { useInView } from 'framer-motion'

export function useAnimateOnScroll(once = true, margin = '-15% 0px') {
  const ref = useRef(null)
  const isInView = useInView(ref, { once, margin: margin as `${number}px ${number}px` })
  return { ref, isInView }
}

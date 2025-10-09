"use client"

import { useState, useEffect, useCallback, useRef } from "react"

export function useSpeechSynthesis() {
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [isSupported, setIsSupported] = useState(false)
  const currentUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null)
  const isDestroyedRef = useRef(false)

  useEffect(() => {
    setIsSupported('speechSynthesis' in window)
    return () => {
      isDestroyedRef.current = true
      if (currentUtteranceRef.current) {
        speechSynthesis.cancel()
        currentUtteranceRef.current = null
      }
    }
  }, [])

  const speak = useCallback(
    (text: string, options?: {
      rate?: number
      pitch?: number
      volume?: number
    }) => {
      if (!isSupported || !text || text.trim().length === 0 || isDestroyedRef.current) {
        return Promise.resolve()
      }

      return new Promise<void>((resolve) => {
        try {
          // Stop any current speech
          speechSynthesis.cancel()
          currentUtteranceRef.current = null

          const utterance = new SpeechSynthesisUtterance(text.trim())
          currentUtteranceRef.current = utterance

          // Set speech parameters with safe defaults
          utterance.rate = options?.rate || 0.95
          utterance.pitch = options?.pitch || 1.0
          utterance.volume = options?.volume || 0.85
          utterance.lang = 'en-US'

          // Event handlers
          utterance.onstart = () => {
            if (!isDestroyedRef.current) {
              setIsSpeaking(true)
            }
          }

          utterance.onend = () => {
            if (!isDestroyedRef.current) {
              setIsSpeaking(false)
              currentUtteranceRef.current = null
            }
            resolve()
          }

          utterance.onerror = (event) => {
            console.warn('Speech synthesis error:', event.error)
            if (!isDestroyedRef.current) {
              setIsSpeaking(false)
              currentUtteranceRef.current = null
            }
            resolve()
          }

          // Speak the text
          speechSynthesis.speak(utterance)
        } catch (error) {
          console.warn('Error in speech synthesis:', error)
          if (!isDestroyedRef.current) {
            setIsSpeaking(false)
          }
          resolve()
        }
      })
    },
    [isSupported]
  )

  const speakSequence = useCallback(
    async (texts: string[], options?: {
      rate?: number
      pitch?: number
      volume?: number
      delay?: number
    }) => {
      if (!isSupported || !texts || texts.length === 0) {
        return
      }

      // Filter out empty texts
      const validTexts = texts.filter(text => text && text.trim().length > 0)
      if (validTexts.length === 0) {
        return
      }

      const delay = options?.delay || 500

      for (let i = 0; i < validTexts.length; i++) {
        if (isDestroyedRef.current) break
        
        await speak(validTexts[i], {
          rate: options?.rate || 0.95,
          pitch: options?.pitch || 1.0,
          volume: options?.volume || 0.85
        })

        // Add delay between texts (except for the last one)
        if (i < validTexts.length - 1 && !isDestroyedRef.current) {
          await new Promise(resolve => setTimeout(resolve, delay))
        }
      }
    },
    [speak, isSupported]
  )

  const stop = useCallback(() => {
    if (isSupported) {
      speechSynthesis.cancel()
      currentUtteranceRef.current = null
      setIsSpeaking(false)
    }
  }, [isSupported])

  const pause = useCallback(() => {
    if (isSupported) {
      speechSynthesis.pause()
    }
  }, [isSupported])

  const resume = useCallback(() => {
    if (isSupported) {
      speechSynthesis.resume()
    }
  }, [isSupported])

  return {
    speak,
    speakSequence,
    stop,
    pause,
    resume,
    isSpeaking,
    isSupported
  }
}

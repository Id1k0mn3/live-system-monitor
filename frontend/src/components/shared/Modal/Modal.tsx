import { ReactNode, useRef, useState, useEffect } from 'react'
import { createPortal } from 'react-dom'

type ModalProps = {
  isOpen: boolean
  onClose: () => void
  children: ReactNode
}

type lockPositionReturnedDataType = {
  originalPaddingRight: string
  originalOverflow: string
}

const focusableElementsQuery =
  'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'

export const Modal = ({ isOpen, onClose, children }: ModalProps) => {
  const overlayRef = useRef<HTMLDivElement | null>(null)
  const contentRef = useRef<HTMLDivElement | null>(null)
  const lastActiveRef = useRef<HTMLDivElement | null>(null)
  const [isMounted, setIsMounted] = useState(false)

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') onClose()
    if (e.key === 'Tab' && contentRef.current) {
      const focusables = Array.from(
        contentRef.current.querySelectorAll<HTMLElement>(focusableElementsQuery)
      ).filter(
        (el) => !el.hasAttribute('disabled') && !el.getAttribute('aria-hidden')
      )

      if (focusables.length === 0) {
        e.preventDefault()
        contentRef.current.focus()
        return
      }

      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const active = document.activeElement as HTMLElement

      if (!e.shiftKey && active === last) {
        e.preventDefault()
        first.focus()
      } else if (e.shiftKey && active === first) {
        e.preventDefault()
        last.focus()
      }
    }
  }

  const lockPosition = (): lockPositionReturnedDataType => {
    const { documentElement } = document
    const { style } = documentElement

    const originalOverflow = style.overflow
    const originalPaddingRight = style.paddingRight
    const scrollbarCompensation =
      window.innerWidth - documentElement.clientWidth

    style.overflow = 'hidden'
    if (scrollbarCompensation > 0) {
      style.paddingRight = `${scrollbarCompensation}px`
    }

    return { originalPaddingRight, originalOverflow }
  }

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (!isOpen) {
      return
    }

    lastActiveRef.current = (document.activeElement as HTMLDivElement) ?? null

    lockPosition()

    const focusable = contentRef.current?.querySelector<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )
    ;(focusable ?? contentRef.current)?.focus()

    document.addEventListener('keydown', onKeyDown)
  }, [])

  if (!isMounted || !isOpen) return null

  const overlay = (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/50 backdrop-blur-[1px] transition-opacity"
      onMouseDown={(e) => {
        if (e.target === overlayRef.current) onClose()
      }}
      aria-hidden={false}
    >
      <div
        ref={contentRef}
        role="dialog"
        aria-modal="true"
        tabIndex={-1}
        className="relative w-[min(92vw,640px)] max-h-[85vh] overflow-auto rounded-2xl bg-white p-6 shadow-2xl outline-none
                   animate-in fade-in zoom-in duration-150"
        onMouseDown={(e) => {
          e.stopPropagation()
        }}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 rounded-xl p-2 hover:bg-black/5 focus:outline-none focus:ring-2 focus:ring-black/20"
        >
          ✕
        </button>
        {children}
      </div>
    </div>
  )

  return createPortal(overlay, document.body)
}

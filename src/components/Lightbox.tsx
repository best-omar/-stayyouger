import { useEffect } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

interface Props {
  images: string[]
  index: number
  onClose: () => void
  onNavigate: (index: number) => void
}

export default function Lightbox({ images, index, onClose, onNavigate }: Props) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNavigate((index + 1) % images.length)
      if (e.key === 'ArrowLeft') onNavigate((index - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [index, images.length, onClose, onNavigate])

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-void/90 backdrop-blur-md p-6"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-6 rtl:left-6 ltr:right-6 flex h-11 w-11 items-center justify-center rounded-full text-pearl/80 hover:text-gold-400 transition-colors"
        >
          <X className="h-6 w-6" />
        </button>

        {images.length > 1 && (
          <>
            <button
              onClick={(e) => {
                e.stopPropagation()
                onNavigate((index - 1 + images.length) % images.length)
              }}
              aria-label="Previous"
              className="absolute rtl:right-4 ltr:left-4 flex h-12 w-12 items-center justify-center rounded-full text-pearl/80 hover:text-gold-400 transition-colors"
            >
              <ChevronLeft className="h-7 w-7" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                onNavigate((index + 1) % images.length)
              }}
              aria-label="Next"
              className="absolute rtl:left-4 ltr:right-4 flex h-12 w-12 items-center justify-center rounded-full text-pearl/80 hover:text-gold-400 transition-colors"
            >
              <ChevronRight className="h-7 w-7" />
            </button>
          </>
        )}

        <motion.img
          key={index}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25 }}
          src={images[index]}
          alt=""
          onClick={(e) => e.stopPropagation()}
          className="max-h-[80vh] max-w-[90vw] rounded-2xl object-contain shadow-glass"
        />
      </motion.div>
    </AnimatePresence>
  )
}

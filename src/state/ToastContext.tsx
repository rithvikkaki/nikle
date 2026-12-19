import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

interface Toast {
  id: number
  message: string
  action?: { label: string; run: () => void }
}

type ShowToast = (message: string, action?: Toast['action']) => void

const ToastContext = createContext<ShowToast>(() => {})

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<Toast | null>(null)

  useEffect(() => {
    if (!toast) return
    // A toast with a button stays longer, so there is time to reach it.
    const timer = setTimeout(() => setToast(null), toast.action ? 7000 : 3500)
    return () => clearTimeout(timer)
  }, [toast])

  const show: ShowToast = (message, action) => setToast({ id: Date.now(), message, action })

  return (
    <ToastContext value={show}>
      {children}
      {/* Always in the page, so screen readers announce what appears inside it. */}
      <div className="toast-area" role="status">
        {toast && (
          <div className="toast" key={toast.id}>
            <span>{toast.message}</span>
            {toast.action && (
              <button
                type="button"
                onClick={() => {
                  toast.action?.run()
                  setToast(null)
                }}
              >
                {toast.action.label}
              </button>
            )}
          </div>
        )}
      </div>
    </ToastContext>
  )
}

export const useToast = () => useContext(ToastContext)

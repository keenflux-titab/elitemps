import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { CheckCircle2, Info, AlertTriangle, X } from "lucide-react";

type ToastType = "success" | "info" | "error";
interface Toast {
  id: number;
  title: string;
  message?: string;
  type: ToastType;
}

interface ToastCtx {
  toast: (title: string, message?: string, type?: ToastType) => void;
  copy: (text: string, label?: string) => void;
}

const Ctx = createContext<ToastCtx | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const dismiss = (id: number) => setToasts((t) => t.filter((x) => x.id !== id));

  const toast = useCallback((title: string, message?: string, type: ToastType = "success") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t.slice(-3), { id, title, message, type }]);
    setTimeout(() => dismiss(id), 3800);
  }, []);

  const copy = useCallback(
    async (text: string, label = "Copied") => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
        } else {
          const ta = document.createElement("textarea");
          ta.value = text;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          ta.remove();
        }
        toast(label, text, "success");
      } catch {
        toast("Couldn't copy", "Please copy it manually: " + text, "error");
      }
    },
    [toast]
  );

  const icons = {
    success: <CheckCircle2 className="h-5 w-5 text-accent" />,
    info: <Info className="h-5 w-5 text-sky-400" />,
    error: <AlertTriangle className="h-5 w-5 text-rose-400" />,
  };

  return (
    <Ctx.Provider value={{ toast, copy }}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed left-3 right-3 top-[calc(4.75rem+env(safe-area-inset-top))] z-[100] flex flex-col items-center gap-2 sm:left-auto sm:items-end lg:bottom-[5.75rem] lg:right-4 lg:top-auto"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            className="glass-strong animate-toast pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl p-4 shadow-2xl shadow-black/30"
          >
            <div className="mt-0.5">{icons[t.type]}</div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold">{t.title}</p>
              {t.message && <p className="mt-0.5 truncate text-xs text-muted">{t.message}</p>}
            </div>
            <button onClick={() => dismiss(t.id)} className="text-muted hover:text-fg" aria-label="Dismiss">
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}

export function useToast() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useToast must be used within ToastProvider");
  return c;
}

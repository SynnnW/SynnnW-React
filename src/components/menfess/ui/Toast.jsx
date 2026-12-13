import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EASE_OUT, DUR, SPRING_EDITORIAL } from '@/lib/motion';

const Ctx = createContext(null);
export function useMfToast() { return useContext(Ctx) || { show: () => {} }; }

export function ToastProvider({ children }) {
  const [items, setItems] = useState([]);
  const timers = useRef(new Map());
  const idRef = useRef(0);

  const dismiss = useCallback((id) => {
    clearTimeout(timers.current.get(id)); timers.current.delete(id);
    setItems(p => p.filter(t => t.id !== id));
  }, []);

  const show = useCallback((msg, kind = 'info', ms = 3500) => {
    const id = ++idRef.current;
    setItems(p => [...p.slice(-2), { id, msg, kind }]);
    timers.current.set(id, setTimeout(() => dismiss(id), ms));
    return id;
  }, [dismiss]);

  useEffect(() => () => { timers.current.forEach(clearTimeout); timers.current.clear(); }, []);

  return (
    <Ctx.Provider value={{ show, dismiss }}>
      {children}
      <div className="mf-toasts" aria-live="polite" role="status">
        <AnimatePresence mode="popLayout">
          {items.map(t => (
            <motion.div
              key={t.id}
              layout="position"
              className={`mf-toast ${t.kind}`}
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{
                layout: SPRING_EDITORIAL,
                duration: DUR.fast,
                ease: EASE_OUT,
              }}
            >
              {t.msg}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </Ctx.Provider>
  );
}

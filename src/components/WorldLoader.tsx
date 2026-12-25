import { AnimatePresence, motion } from 'framer-motion';

interface WorldLoaderProps {
  visible: boolean;
  name: string;
}

export function WorldLoader({ visible, name }: WorldLoaderProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.65, ease: 'easeInOut' } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#070510] px-6 text-center"
          role="status"
          aria-live="polite"
          aria-label="Loading 3D portfolio environment"
        >
          <div className="relative mb-7 flex h-24 w-24 items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border border-violet-400/35 border-t-violet-400"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-3 rounded-full border border-sky-400/30 border-b-sky-400"
            />
            <div className="h-4 w-4 rounded-full bg-gradient-to-tr from-violet-400 to-sky-300 shadow-[0_0_24px_rgba(139,92,246,0.9)]" />
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.3em] text-violet-300/80">
            Initializing 3D World
          </p>
          <h2 className="mt-2 font-display text-xl font-semibold tracking-tight text-slate-100">
            {name}
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Preparing WebGL terrain, lighting, and atmosphere...
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

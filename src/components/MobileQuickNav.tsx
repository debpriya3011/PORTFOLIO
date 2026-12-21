import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Workflow, FileText, X } from 'lucide-react';

export default function MobileQuickNav() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(() => {
    return sessionStorage.getItem('mobile_quick_nav_dismissed') === 'true';
  });

  useEffect(() => {
    if (dismissed) return;

    const handleScroll = () => {
      setVisible(window.scrollY > 320);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [dismissed]);

  const handleDismiss = () => {
    setDismissed(true);
    sessionStorage.setItem('mobile_quick_nav_dismissed', 'true');
  };

  return (
    <AnimatePresence>
      {visible && !dismissed && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="fixed bottom-5 left-4 z-40 md:hidden flex items-center gap-1 p-1.5 rounded-full bg-card/90 backdrop-blur-md border border-border/80 shadow-lg"
        >
          <Link
            to="/guides"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-sky-500/10 text-sky-600 dark:text-sky-400 hover:bg-sky-500/20 transition-colors"
          >
            <Workflow className="w-3.5 h-3.5" />
            <span>Blueprints</span>
          </Link>
          <Link
            to="/posts"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-foreground/80 hover:bg-accent transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-muted-foreground" />
            <span>Posts</span>
          </Link>
          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Dismiss quick navigation"
            className="p-1.5 rounded-full text-muted-foreground hover:text-foreground hover:bg-accent/60 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

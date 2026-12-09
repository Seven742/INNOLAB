'use client';

import { useState, useEffect, useRef } from 'react';
import { RefreshCw, ArrowDown } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

const DEADZONE = 18;
const THRESHOLD = 76; // Damped px (~175px long finger pull)
const MAX_PULL = 115;

function hasScrolledAncestor(el) {
  let node = el;
  while (node && node !== document.body && node !== document.documentElement) {
    if (node.scrollTop > 0) {
      const style = window.getComputedStyle(node);
      if (style.overflowY === 'auto' || style.overflowY === 'scroll') {
        return true;
      }
    }
    node = node.parentElement;
  }
  return false;
}

export default function PullToRefresh() {
  const { lang } = useLanguage();
  const [pullY, setPullY] = useState(0);
  const [refreshing, setRefreshing] = useState(false);

  const stateRef = useRef({
    tracking: false,
    active: false,
    startX: 0,
    startY: 0,
    currentPull: 0,
    hapticFired: false,
    refreshing: false,
  });

  useEffect(() => {
    const onTouchStart = (e) => {
      if (stateRef.current.refreshing) return;
      if (e.touches.length !== 1) return;
      if (window.scrollY > 2) return;
      if (document.body.style.overflow === 'hidden') return;
      if (hasScrolledAncestor(e.target)) return;

      const touch = e.touches[0];
      stateRef.current.tracking = true;
      stateRef.current.active = false;
      stateRef.current.startX = touch.clientX;
      stateRef.current.startY = touch.clientY;
      stateRef.current.currentPull = 0;
      stateRef.current.hapticFired = false;
    };

    const onTouchMove = (e) => {
      const st = stateRef.current;
      if (!st.tracking || st.refreshing) return;

      if (window.scrollY > 2 || document.body.style.overflow === 'hidden') {
        st.tracking = false;
        st.active = false;
        st.currentPull = 0;
        setPullY(0);
        return;
      }

      const touch = e.touches[0];
      const deltaY = touch.clientY - st.startY;
      const deltaX = Math.abs(touch.clientX - st.startX);

      // Cancel if swiping horizontally or scrolling upward
      if (deltaY <= 0 || (!st.active && deltaX > deltaY)) {
        if (st.active) {
          st.active = false;
          st.currentPull = 0;
          setPullY(0);
        }
        if (deltaY < -5 || deltaX > 25) {
          st.tracking = false;
        }
        return;
      }

      if (deltaY <= DEADZONE) return;

      st.active = true;
      if (e.cancelable) {
        e.preventDefault();
      }

      const damped = Math.min(MAX_PULL, (deltaY - DEADZONE) * 0.45);
      st.currentPull = damped;
      setPullY(damped);

      if (damped >= THRESHOLD && !st.hapticFired) {
        st.hapticFired = true;
        if (typeof navigator !== 'undefined' && navigator.vibrate) {
          try {
            navigator.vibrate(12);
          } catch {
            // Ignore vibration errors
          }
        }
      } else if (damped < THRESHOLD && st.hapticFired) {
        st.hapticFired = false;
      }
    };

    const onTouchEnd = () => {
      const st = stateRef.current;
      if (!st.tracking) return;
      st.tracking = false;

      if (st.active && st.currentPull >= THRESHOLD && !st.refreshing) {
        st.refreshing = true;
        st.active = false;
        setRefreshing(true);
        setPullY(64);
        setTimeout(() => {
          window.location.reload();
        }, 220);
      } else {
        st.active = false;
        st.currentPull = 0;
        setPullY(0);
      }
    };

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
    };
  }, []);

  if (pullY <= 0 && !refreshing) return null;

  const ready = pullY >= THRESHOLD || refreshing;
  const progress = Math.min(1, pullY / THRESHOLD);

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[9999] flex justify-center pointer-events-none"
      style={{
        transform: `translate3d(0, ${Math.round(pullY * 0.78)}px, 0)`,
        opacity: refreshing ? 1 : Math.min(1, progress * 1.25),
        transition: refreshing || pullY === 0 ? 'transform 0.22s ease, opacity 0.2s ease' : 'none',
      }}
      aria-live="polite"
    >
      <div className="mt-2 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-bg-surface/95 border border-border shadow-lg backdrop-blur-md text-xs font-semibold text-text-main">
        {refreshing ? (
          <>
            <RefreshCw className="h-3.5 w-3.5 text-primary animate-spin" />
            <span>{lang === 'kh' ? 'កំពុងផ្ទុកឡើងវិញ...' : 'Reloading...'}</span>
          </>
        ) : (
          <>
            <ArrowDown
              className={`h-3.5 w-3.5 transition-transform duration-150 ${
                ready ? 'rotate-180 text-primary' : 'text-text-muted'
              }`}
            />
            <span className={ready ? 'text-primary' : 'text-text-secondary'}>
              {ready
                ? (lang === 'kh' ? 'លែងដៃដើម្បីផ្ទុកឡើងវិញ' : 'Release to reload')
                : (lang === 'kh' ? 'ទាញចុះក្រោមដើម្បីផ្ទុកឡើងវិញ' : 'Pull down to reload')}
            </span>
          </>
        )}
      </div>
    </div>
  );
}

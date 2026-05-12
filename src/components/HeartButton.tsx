'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';

interface HeartButtonProps {
  targetType: 'business' | 'series' | 'episode' | 'post';
  targetId: string;
  initialCount: number;
  className?: string;
  showCount?: boolean;
}

export default function HeartButton({ targetType, targetId, initialCount, className = '', showCount = true }: HeartButtonProps) {
  const { data: session } = useSession();
  const storageKey = `hisparnesu:liked:${targetType}:${targetId}`;
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(initialCount);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored === 'true') setLiked(true);
    } catch {}
  }, [storageKey]);

  const toggle = async () => {
    if (loading) return;
    const next = !liked;
    setLiked(next);
    setCount(c => next ? c + 1 : c - 1);

    try {
      localStorage.setItem(storageKey, next ? 'true' : 'false');
    } catch {}

    if (session?.user) {
      setLoading(true);
      try {
        if (targetType === 'business') {
          await fetch(`/api/businesses/${targetId}/like`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ liked: next }),
          });
        }
      } catch {}
      setLoading(false);
    }
  };

  return (
    <button
      className={`heart-btn ${liked ? 'is-liked' : ''} ${className}`}
      onClick={toggle}
      disabled={loading}
      aria-label={liked ? 'הסר אהבה' : 'סמן כאהוב'}
    >
      <svg viewBox="0 0 24 24" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" style={{ height: '20px', width: '20px' }}>
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
      {showCount && count}
    </button>
  );
}

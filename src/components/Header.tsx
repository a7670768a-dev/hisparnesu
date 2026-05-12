'use client';

import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { useState } from 'react';

export default function Header() {
  const { data: session } = useSession();
  const pathname = usePathname();
  const [profileOpen, setProfileOpen] = useState(false);
  const role = (session?.user as any)?.role;

  const items = [
    { href: '/', label: 'דף הבית' },
    { href: '/community', label: 'קהילת העסקים' },
    { href: '/content', label: 'תוכן עסקי' },
    { href: '/podcasts', label: 'פודקאסטים' },
    { href: '/contact', label: 'יצירת קשר' },
  ];

  if (role === 'admin' || role === 'editor') {
    items.push({ href: '/admin', label: 'ניהול' });
  }

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  const initials = session?.user?.name
    ? session.user.name.split(' ').slice(0, 2).map((w: string) => w[0]).join('')
    : '';

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Link href="/" className="brand">
          <div className="brand-mark">
            <Image src="/assets/logo.png" alt="התפרנסו" width={40} height={40} />
          </div>
          <div className="brand-text">
            <strong>התפרנסו</strong>
            <small>איגוד העסקים החסידי</small>
          </div>
        </Link>

        <nav className="nav">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={isActive(item.href) ? 'active' : ''}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="top-actions">
          <Link href="/contact" className="btn btn-warm btn-sm">הצטרפות חינם</Link>
          {session?.user ? (
            <button className="user-chip" onClick={() => setProfileOpen(!profileOpen)}>
              <div className="avatar">{initials}</div>
              <span>{session.user.name?.split(' ')[0]}</span>
            </button>
          ) : (
            <Link href="/" className="btn btn-ghost btn-sm">כניסה</Link>
          )}
        </div>
      </div>
    </header>
  );
}

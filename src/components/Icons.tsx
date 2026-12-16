import type { SVGProps } from 'react';

type P = SVGProps<SVGSVGElement> & { size?: number };

const S = ({ size, children, ...rest }: P & { children: React.ReactNode }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.7}
    strokeLinecap="round"
    strokeLinejoin="round"
    width={size}
    height={size}
    {...rest}
  >
    {children}
  </svg>
);

export const IcSearch = (p: P) => (
  <S {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.2-3.2" />
  </S>
);

export const IcCart = (p: P) => (
  <S {...p}>
    <path d="M4 5h2l2.2 10.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L21 8H7" />
    <circle cx="10" cy="20" r="1.4" />
    <circle cx="18" cy="20" r="1.4" />
  </S>
);

export const IcHeart = (p: P) => (
  <S {...p}>
    <path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.6-7 9-7 9Z" />
  </S>
);

export const IcHome = (p: P) => (
  <S {...p}>
    <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" />
  </S>
);

export const IcGrid = (p: P) => (
  <S {...p}>
    <rect x="3.5" y="3.5" width="7" height="7" rx="2" />
    <rect x="13.5" y="3.5" width="7" height="7" rx="2" />
    <rect x="3.5" y="13.5" width="7" height="7" rx="2" />
    <rect x="13.5" y="13.5" width="7" height="7" rx="2" />
  </S>
);

export const IcUser = (p: P) => (
  <S {...p}>
    <circle cx="12" cy="8.5" r="3.6" />
    <path d="M5 20c.6-3.4 3.4-5.2 7-5.2s6.4 1.8 7 5.2" />
  </S>
);

export const IcStar = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={p.size} height={p.size} {...p}>
    <path d="m12 3.6 2.6 5.4 5.9.8-4.3 4.1 1.1 5.9-5.3-2.9-5.3 2.9 1.1-5.9L3.5 9.8l5.9-.8z" />
  </svg>
);

export const IcChev = (p: P) => (
  <S {...p} strokeWidth={2}>
    <path d="m14 6-6 6 6 6" />
  </S>
);

export const IcFilter = (p: P) => (
  <S {...p}>
    <path d="M4 7h16M7 12h10M10 17h4" />
  </S>
);

export const IcPlus = (p: P) => (
  <S {...p} strokeWidth={2}>
    <path d="M12 5v14M5 12h14" />
  </S>
);

export const IcMinus = (p: P) => (
  <S {...p} strokeWidth={2}>
    <path d="M5 12h14" />
  </S>
);

export const IcTruck = (p: P) => (
  <S {...p}>
    <path d="M3 16V6h11v10" />
    <path d="M14 10h4l3 3v3h-7" />
    <circle cx="7" cy="18" r="1.6" />
    <circle cx="17.5" cy="18" r="1.6" />
  </S>
);

export const IcTools = (p: P) => (
  <S {...p}>
    <path d="M14.5 6.5a3.5 3.5 0 0 0 4.6 4.6L21 13l-8 8-2-2 8-8" />
    <path d="M3 6l4-3 3 3-4 3z" />
  </S>
);

export const IcShield = (p: P) => (
  <S {...p}>
    <path d="M12 3.5 19 6v6c0 4-3 6.6-7 8.5-4-1.9-7-4.5-7-8.5V6z" />
    <path d="m9 12 2 2 4-4" />
  </S>
);

export const IcClock = (p: P) => (
  <S {...p}>
    <circle cx="12" cy="12" r="8" />
    <path d="M12 8v4.5l3 1.8" />
  </S>
);

export const IcArrowL = (p: P) => (
  <S {...p} strokeWidth={2}>
    <path d="M15 6l-6 6 6 6" />
  </S>
);

export const IcArrowR = (p: P) => (
  <S {...p} strokeWidth={2}>
    <path d="m9 6 6 6-6 6" />
  </S>
);

export const IcCheck = (p: P) => (
  <S {...p} strokeWidth={2}>
    <path d="m5 12.5 4.5 4.5L19 7" />
  </S>
);

export const IcX = (p: P) => (
  <S {...p} strokeWidth={2}>
    <path d="M6 6l12 12M18 6 6 18" />
  </S>
);

export const IcSpark = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={p.size} height={p.size} {...p}>
    <path d="M12 2.5l1.9 5.6 5.6 1.9-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.9z" />
    <path d="M18.5 15.5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9z" />
  </svg>
);

export const IcCash = (p: P) => (
  <S {...p}>
    <rect x="2.5" y="6" width="19" height="12" rx="2.5" />
    <circle cx="12" cy="12" r="2.6" />
    <path d="M6 12h.01M18 12h.01" />
  </S>
);

export const IcPhone = (p: P) => (
  <S {...p}>
    <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
    <path d="M10.5 18.5h3" />
  </S>
);

export const IcBank = (p: P) => (
  <S {...p}>
    <path d="M3.5 10 12 4.5 20.5 10" />
    <path d="M5 10v8M10 10v8M14 10v8M19 10v8M3 20.5h18" />
  </S>
);

export const IcBag = (p: P) => (
  <S {...p}>
    <path d="M6 8h12l-1 12H7L6 8Z" />
    <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
  </S>
);

export const IcPin = (p: P) => (
  <S {...p}>
    <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z" />
    <circle cx="12" cy="11" r="2.3" />
  </S>
);

export const IcTag = (p: P) => (
  <S {...p}>
    <path d="M12.4 3.5H20.5v8.1l-9 9a1.7 1.7 0 0 1-2.4 0l-6.2-6.2a1.7 1.7 0 0 1 0-2.4l9.5-8.5Z" />
    <circle cx="16.6" cy="7.4" r="1.5" />
  </S>
);

export const IcWhatsApp = (p: P) => (
  <svg viewBox="0 0 32 32" fill="currentColor" width={p.size} height={p.size} {...p}>
    <path d="M16.04 3C9.4 3 4 8.4 4 15.04c0 2.36.68 4.55 1.86 6.4L4 29l7.74-1.82a12 12 0 0 0 4.3.8C22.68 27.98 28 22.6 28 15.96 28 9.32 22.68 3 16.04 3zm0 21.9c-1.4 0-2.74-.28-3.96-.8l-.6-.26-4.6 1.08 1.1-4.44-.3-.62a9.86 9.86 0 0 1-1.5-5.22c0-5.5 4.46-9.94 9.96-9.94 5.5 0 9.9 4.44 9.9 9.94 0 5.5-4.4 9.9-9.9 9.9z" />
    <path d="M22.1 18.2c-.3-.16-1.9-.94-2.2-1.04-.3-.12-.52-.16-.74.16-.22.32-.86 1.04-1.06 1.26-.2.22-.4.24-.7.08-.3-.16-1.3-.48-2.48-1.54-.92-.82-1.54-1.84-1.72-2.14-.18-.32-.02-.5.14-.66.14-.14.3-.36.46-.54.14-.18.2-.3.3-.5.1-.2.04-.38-.02-.54-.06-.16-.74-1.78-1.02-2.42-.26-.62-.54-.54-.74-.54h-.62c-.22 0-.58.08-.88.4-.3.32-1.14 1.1-1.14 2.68 0 1.58 1.16 3.1 1.32 3.32.16.22 2.26 3.46 5.48 4.72 3.22 1.26 3.22.84 3.8.78.58-.06 1.9-.76 2.16-1.5.26-.74.26-1.38.18-1.5-.08-.14-.28-.22-.58-.38z" />
  </svg>
);

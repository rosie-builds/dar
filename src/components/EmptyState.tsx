import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { IcArrowL } from './Icons';

export const EmptyState = ({
  icon,
  title,
  text,
  cta,
  to = '/',
}: {
  icon: ReactNode;
  title: string;
  text: string;
  cta: string;
  to?: string;
}) => (
  <div className="d-empty">
    <div className="d-empty-ic">{icon}</div>
    <h3>{title}</h3>
    <p>{text}</p>
    <Link to={to} className="d-empty-cta">
      {cta}
      <IcArrowL />
    </Link>
  </div>
);

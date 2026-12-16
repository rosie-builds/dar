import { num } from '../lib/format';

export const Price = ({ value, className = '' }: { value: number; className?: string }) => (
  <span className={`d-price ${className}`}>
    <span className="d-num">{num(value)}</span>
    <span className="d-cur">ج.م</span>
  </span>
);

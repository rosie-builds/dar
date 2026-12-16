import { useEffect, useRef } from 'react';

/**
 * شاشات لوحة التحكم اتزرعت زي ما هي من التصميم الأصلي (HTML + CSS).
 * بنعرضها جوه Shadow DOM عشان تفضل بنفس الشكل بالحرف من غير أي تعارض
 * مع تنسيقات المتجر (والعكس).
 */
export const ShadowPage = ({
  html,
  css,
  fontFaces,
  onNav,
}: {
  html: string;
  css: string;
  fontFaces: string;
  onNav?: (index: number) => void;
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    const root = host.shadowRoot ?? host.attachShadow({ mode: 'open' });
    const scoped = css.replace(/(^|[\s,}])body\s*\{/g, '$1:host{');
    root.innerHTML = `<style>${fontFaces}\n${scoped}</style>${html}`;
    const navs = Array.from(root.querySelectorAll<HTMLElement>('.side .nav'));
    const handlers: (() => void)[] = [];
    navs.forEach((el, i) => {
      const h = () => onNav?.(i);
      el.addEventListener('click', h);
      el.style.cursor = 'pointer';
      handlers.push(h);
    });
    return () => {
      navs.forEach((el, i) => el.removeEventListener('click', handlers[i]));
    };
  }, [html, css, fontFaces, onNav]);

  return <div ref={ref} style={{ display: 'block', minHeight: '100vh' }} />;
};

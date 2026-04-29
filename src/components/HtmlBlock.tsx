'use client';
import { useEffect, useRef } from 'react';

interface HtmlBlockProps {
  html: string;
}

export default function HtmlBlock({ html }: HtmlBlockProps) {
  const ref = useRef<HTMLDivElement>(null);
  const executed = useRef(false);

  useEffect(() => {
    if (!ref.current || executed.current) return;
    executed.current = true;

    ref.current.querySelectorAll<HTMLScriptElement>('script').forEach((oldScript) => {
      // Only run scripts that haven't been executed by SSR
      if (typeof window !== 'undefined' && !oldScript.dataset.executed) {
        oldScript.dataset.executed = 'true';
        const newScript = document.createElement('script');
        Array.from(oldScript.attributes).forEach((a) =>
          newScript.setAttribute(a.name, a.value)
        );
        // Wrap in try/catch to avoid re-declaration errors
        newScript.textContent = `
          try {
            ${oldScript.textContent}
          } catch(e) {
            if (!e.message?.includes('already been declared')) {
              console.error(e);
            }
          }
        `;
        oldScript.replaceWith(newScript);
      }
    });
  }, []);

  return (
    <div
      ref={ref}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
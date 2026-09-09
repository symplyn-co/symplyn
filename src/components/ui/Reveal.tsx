import type { ReactNode, ElementType, ComponentPropsWithoutRef } from 'react';

interface RevealOwnProps {
  as?: ElementType;
  from?: 'left' | 'right' | null;
  delay?: number;
  className?: string;
  children: ReactNode;
}

type RevealProps = RevealOwnProps & Omit<ComponentPropsWithoutRef<'div'>, keyof RevealOwnProps>;

export default function Reveal({ as: Tag = 'div', from = null, delay, className = '', children, ...rest }: RevealProps) {
  const fromClass = from ? `from-${from}` : '';
  return (
    <Tag
      className={`reveal ${fromClass} ${className}`.trim()}
      data-delay={delay}
      style={delay ? { transitionDelay: `${delay * 90}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}

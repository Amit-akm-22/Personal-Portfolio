import type { ReactNode, CSSProperties } from 'react';

type SupportedTag = 'div' | 'section' | 'article' | 'header' | 'footer' | 'span' | 'p';

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  as?: SupportedTag;
  className?: string;
  style?: CSSProperties;
  immediate?: boolean;
}

const FadeIn = ({
  children,
  as = 'div',
  className,
  style,
}: FadeInProps) => {
  const Tag = as;

  return (
    <Tag className={className} style={style}>
      {children}
    </Tag>
  );
};

export default FadeIn;

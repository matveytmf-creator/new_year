import { useEffect, useRef } from 'react';
import { drawFace, type Expr } from './art';

export function Face({ expr, size }: { expr: Expr; size: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!.getContext('2d')!;
    c.clearRect(0, 0, 240, 240);
    drawFace(c, expr, 120, 122, 220);
  }, [expr]);
  return <canvas ref={ref} width={240} height={240} style={{ width: size, height: size }} />;
}

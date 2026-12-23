/** Slightly irregular edge, like ink on paper. Goes inside an SVG's <defs>. */
export function InkFilter({ id }: { id: string }) {
  return (
    <filter id={id} x="-2%" y="-5%" width="104%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency=".09 .06" numOctaves="3" seed="4" />
      <feDisplacementMap in="SourceGraphic" scale="7" />
    </filter>
  );
}

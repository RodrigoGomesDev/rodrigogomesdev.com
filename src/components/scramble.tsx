/** Marks text that the language switch scrambles into `to` before navigating. */
export function Scramble({ to, children }: { to: string; children: string }) {
  return <span data-scramble-to={to}>{children}</span>;
}

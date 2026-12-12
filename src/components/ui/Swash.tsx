/**
 * The marigold stroke drawn under an emphasised phrase. Sits inside a `relative inline-block` span. Styles and the
 * draw-once animation live in src/index.css (.swash, .swash-auto). `auto` draws it on page load instead of when
 * an ancestor is revealed: use it for headings that are not inside a [data-reveal] element.
 */
export default function Swash({ tone = 'light', auto = false }: { tone?: 'light' | 'dark'; auto?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 8"
      preserveAspectRatio="none"
      className={`swash ${auto ? 'swash-auto' : ''} pointer-events-none absolute -bottom-1.5 left-0 h-2 w-full ${
        tone === 'dark' ? 'text-marigold-400' : 'text-marigold-500'
      }`}
    >
      <path
        d="M1 6 C 30 1.5, 70 1.5, 99 5"
        pathLength={1}
        stroke="currentColor"
        strokeWidth={3}
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

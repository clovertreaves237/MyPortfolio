/**
 * Joins class names, skipping anything falsy.
 *
 * Lets long Tailwind class lists be written one group per line:
 *
 *   cn(
 *     'inline-flex items-center gap-2',   // layout
 *     'rounded-full px-6 py-3',           // box
 *     isActive && 'text-fg',              // state
 *   )
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

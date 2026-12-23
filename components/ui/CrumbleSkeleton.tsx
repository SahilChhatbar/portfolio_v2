import { CrumpledPaperDefs } from '@/components/ui/PaperCrumbles'

function CrumbleBlock({ className = '' }: { className?: string }) {
  return (
    <div
      className={`border-ink-rule/20 bg-paper-card relative overflow-hidden border ${className}`}
      aria-hidden="true"
    >
      <svg className="paper-crumble-sheet absolute -inset-[18%] h-[136%] w-[136%] opacity-60">
        <rect
          width="100%"
          height="100%"
          fill="url(#skeleton-crumpled-paper-tile)"
        />
      </svg>
    </div>
  )
}

/**
 * Broadsheet loading skeleton rendered with the stepped crumpled-paper texture.
 * Delayed via CSS so instant route transitions do not flash.
 */
export default function CrumbleSkeleton() {
  return (
    <div
      className="skeleton-delayed bg-paper-white border-ink-rule relative w-full border p-3 shadow-xs sm:p-6 lg:p-8"
      role="status"
      aria-label="Loading page content"
    >
      {/* Shared SVG pattern definitions for skeleton blocks (zero-size, not display:none) */}
      <svg
        className="pointer-events-none absolute h-0 w-0 overflow-hidden"
        aria-hidden="true"
      >
        <CrumpledPaperDefs idPrefix="skeleton" />
      </svg>

      {/* Top Main Broadsheet Section */}
      <div className="flex flex-col gap-6 pb-6 md:flex-row">
        {/* Left Column (65%) */}
        <div className="flex w-full flex-col justify-between space-y-5 md:w-[65%]">
          <div className="space-y-3">
            <CrumbleBlock className="h-4 w-36" />
            <CrumbleBlock className="h-9 w-full sm:h-11" />
            <CrumbleBlock className="h-9 w-4/5 sm:h-11" />
            <CrumbleBlock className="h-5 w-3/4" />

            <div className="space-y-2.5 pt-3">
              <CrumbleBlock className="h-4 w-full" />
              <CrumbleBlock className="h-4 w-11/12" />
              <CrumbleBlock className="h-4 w-full" />
              <CrumbleBlock className="h-4 w-5/6" />
              <CrumbleBlock className="h-4 w-4/5" />
            </div>
          </div>

          <div className="border-ink-rule/30 flex flex-wrap gap-2 border-t-2 pt-3">
            <CrumbleBlock className="h-8 w-28" />
            <CrumbleBlock className="h-8 w-32" />
            <CrumbleBlock className="h-8 w-24" />
          </div>
        </div>

        {/* Right Column (35%) */}
        <div className="flex w-full shrink-0 flex-col items-center space-y-3 md:w-[35%]">
          <CrumbleBlock className="aspect-4/5 w-full sm:max-w-60 md:max-w-55 lg:max-w-68.5" />
          <CrumbleBlock className="h-36 w-full" />
        </div>
      </div>

      {/* Double Divider */}
      <div className="border-ink-rule/30 my-2 h-1.5 border-t-2 border-b" />

      {/* Secondary 3-Column Grid */}
      <div className="grid grid-cols-1 gap-6 pt-3 md:grid-cols-3">
        <CrumbleBlock className="h-36 w-full" />
        <CrumbleBlock className="h-36 w-full" />
        <CrumbleBlock className="h-36 w-full" />
      </div>
    </div>
  )
}

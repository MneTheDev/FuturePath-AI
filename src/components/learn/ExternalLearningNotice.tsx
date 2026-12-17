import { ExternalLink, Info } from 'lucide-react'

export function ExternalLearningNotice() {
  return (
    <aside
      aria-label="External learning notice"
      className="bg-[--surf-low] border border-[--outline-v] rounded-2xl p-3.5 mb-5 flex items-start gap-2.5"
    >
      <Info size={16} className="text-[--primary] flex-shrink-0 mt-0.5" aria-hidden="true" />
      <div className="text-xs text-[--on-surf-v] leading-relaxed">
        <span className="font-bold text-[--primary]">External Learning Gateway: </span>
        FuturePath AI helps you discover learning opportunities across independent global and regional
        institutions. Clicking a provider opens their official website in a new tab{' '}
        <ExternalLink size={11} className="inline -mt-0.5" aria-hidden="true" /> — courses, certificates,
        and enrolments are managed directly by each provider.
      </div>
    </aside>
  )
}

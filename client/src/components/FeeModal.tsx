import { Fragment } from 'react'
import type { CourseFee } from '../types/university'
import { formatCurrency } from '../utils/format'

interface FeeModalProps {
  isOpen: boolean
  onClose: () => void
  universityName: string
  fees: CourseFee[] | null
  loading: boolean
  error: string | null
}

export const FeeModal = ({
  isOpen,
  onClose,
  universityName,
  fees,
  loading,
  error,
}: FeeModalProps) => {
  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 px-4 py-10"
      role="dialog"
      aria-modal="true"
      aria-labelledby="fees-title"
    >
      <div className="relative w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl md:p-8">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200 hover:text-slate-700"
          aria-label="Close fees modal"
        >
          ✕
        </button>

        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Fee Structure
          </p>
          <h3 id="fees-title" className="mt-2 font-display text-2xl font-semibold text-slate-900">
            Course-wise fees for {universityName}
          </h3>
          <p className="mt-2 text-sm text-slate-600">
            Fees include tuition, academic services, lab access, and mentorship. Hostel and transport
            charges are additional. Flexible EMI plans available with leading NBFC partners.
          </p>
        </div>

        {loading && (
          <div className="flex flex-col items-center gap-3 py-10 text-sm text-slate-500">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-slate-900" />
            Fetching the latest fee structure…
          </div>
        )}

        {!loading && error && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {error}
          </div>
        )}

        {!loading && !error && fees && (
          <div className="space-y-4">
            {fees.map((course) => (
              <Fragment key={course.name}>
                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5 transition hover:border-slate-200">
                  <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <div>
                      <h4 className="font-display text-lg font-semibold text-slate-900">
                        {course.name}
                      </h4>
                      {course.duration && (
                        <p className="text-xs uppercase tracking-wide text-slate-400">
                          Duration: {course.duration}
                        </p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
                        Annual Fee Range
                      </p>
                      <p className="mt-1 font-display text-xl font-semibold text-slate-900">
                        {formatCurrency(course.fees.min)} – {formatCurrency(course.fees.max)}
                      </p>
                      <p className="text-xs text-slate-500">
                        Scholarships up to 40% for merit &amp; need-based applicants
                      </p>
                    </div>
                  </div>
                </div>
              </Fragment>
            ))}
          </div>
        )}

        <div className="mt-6 rounded-2xl bg-slate-900/5 p-4 text-xs text-slate-500">
          <p>
            *The above fees are indicative and may vary based on chosen specialisation, hostel
            category, and semester-wise credit selection. For official fee confirmation, please speak
            with our admissions counsellor.
          </p>
        </div>
      </div>
    </div>
  )
}


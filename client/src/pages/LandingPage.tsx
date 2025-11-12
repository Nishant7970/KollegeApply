import { useEffect, useMemo, useState } from 'react'
import { API_BASE_URL } from '../config/env'
import type { CourseFee, UniversityContent } from '../types/university'
import { LeadForm } from '../components/LeadForm'
import { FeeModal } from '../components/FeeModal'

interface LandingPageProps {
  content: UniversityContent
}

const MetaManager = ({ title, description }: { title: string; description: string }) => {
  useEffect(() => {
    document.title = title

    const existingMeta = document.querySelector('meta[name="description"]')
    if (existingMeta) {
      existingMeta.setAttribute('content', description)
    } else {
      const meta = document.createElement('meta')
      meta.name = 'description'
      meta.content = description
      document.head.appendChild(meta)
    }
  }, [title, description])

  return null
}

const INFO_BADGES = [
  { label: 'NAAC & UGC Approved', icon: '🎓' },
  { label: 'Scholarships up to 40%', icon: '🎖️' },
  { label: '100% Placement Assistance', icon: '💼' },
]

const SectionHeading = ({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description: string
}) => (
  <header className="mx-auto max-w-3xl text-center">
    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">{eyebrow}</p>
    <h2 className="mt-4 font-display text-3xl font-semibold text-slate-900 md:text-4xl">{title}</h2>
    <p className="mt-3 text-sm text-slate-600 md:text-base">{description}</p>
  </header>
)

export const LandingPage = ({ content }: LandingPageProps) => {
  const [isFeeModalOpen, setIsFeeModalOpen] = useState(false)
  const [fees, setFees] = useState<CourseFee[] | null>(null)
  const [loadingFees, setLoadingFees] = useState(false)
  const [feesError, setFeesError] = useState<string | null>(null)

  const heroOverlayGradient = useMemo(
    () => `bg-gradient-to-br ${content.hero.gradient}`,
    [content.hero.gradient],
  )

  useEffect(() => {
    if (!isFeeModalOpen || fees || loadingFees) {
      return
    }

    let isMounted = true
    const fetchFees = async () => {
      try {
        setLoadingFees(true)
        setFeesError(null)
        const response = await fetch(`${API_BASE_URL}/api/fees/${content.id}`)

        if (!response.ok) {
          throw new Error('Unable to fetch fee details. Please try again in a moment.')
        }

        const data = await response.json()
        if (isMounted) {
          setFees(data.courses ?? data)
        }
      } catch (error) {
        if (isMounted) {
          setFeesError(
            error instanceof Error
              ? error.message
              : 'Something went wrong while fetching fees.',
          )
        }
      } finally {
        if (isMounted) {
          setLoadingFees(false)
        }
      }
    }

    fetchFees()

    return () => {
      isMounted = false
    }
  }, [API_BASE_URL, content.id, fees, isFeeModalOpen, loadingFees])

  return (
    <main className="bg-slate-50">
      <MetaManager title={content.meta.title} description={content.meta.description} />

      <section
        className={`relative overflow-hidden text-white ${heroOverlayGradient}`}
        aria-labelledby="hero-heading"
      >
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute -left-16 top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl md:h-96 md:w-96" />
        <div className="absolute -right-16 bottom-12 h-64 w-64 rounded-full bg-white/10 blur-3xl md:h-80 md:w-80" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-20 md:grid-cols-[1.1fr_0.9fr] md:px-6 md:py-28">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em]">
              {content.hero.badge}
            </span>
            <h1 id="hero-heading" className="font-display text-4xl font-semibold md:text-5xl">
              {content.hero.headline}
            </h1>
            <p className="text-sm text-white/80 md:text-base">{content.hero.subheadline}</p>

            <ul className="grid gap-3 text-sm text-white/80 md:grid-cols-2">
              {content.hero.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 backdrop-blur-sm"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-slate-900">
                    ✓
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setIsFeeModalOpen(true)}
                className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-black/20 transition hover:-translate-y-[2px] hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Check Course-wise Fees
              </button>
              <a
                href={content.resources.brochureUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/60 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                Download Brochure
              </a>
              <a
                href="#lead-form"
                className="rounded-full border border-white/60 px-6 py-3 text-sm font-semibold text-white/90 transition hover:bg-white/15"
              >
                Apply Now
              </a>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {content.hero.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-3xl bg-white/10 px-5 py-4 text-sm backdrop-blur-sm"
                >
                  <p className="font-display text-2xl font-semibold text-white">{stat.value}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.3em] text-white/70">
                    {stat.label}
                  </p>
                  {stat.sublabel && (
                    <p className="mt-1 text-xs text-white/60">{stat.sublabel}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 rounded-3xl bg-white/20 blur-3xl" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-white/10 shadow-2xl backdrop-blur-sm">
              <img
                src={content.hero.imageUrl}
                alt={content.hero.imageAlt}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="-mt-16 bg-transparent pb-16 md:-mt-24 md:pb-24">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <div className="grid gap-8 rounded-3xl border border-slate-100 bg-white p-8 shadow-card md:grid-cols-[1fr_0.8fr] md:p-12">
            <div className="space-y-6">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Why choose</p>
              <h2 className="font-display text-3xl font-semibold text-slate-900 md:text-4xl">
                {content.name}
              </h2>
              <p className="text-sm text-slate-600 md:text-base">{content.overview.summary}</p>
              <div className="grid gap-4 md:grid-cols-2">
                {content.overview.points.map((point) => (
                  <div key={point.title} className="rounded-2xl bg-slate-900/5 p-4">
                    <p className="text-sm font-semibold text-slate-900">{point.title}</p>
                    <p className="mt-2 text-xs text-slate-600">{point.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 rounded-3xl bg-slate-900 text-white p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
                Accreditations & Facts
              </p>
              <div className="flex flex-wrap gap-2">
                {content.overview.approvals.map((approval) => (
                  <span
                    key={approval}
                    className="rounded-full border border-white/30 px-3 py-1 text-xs font-medium text-white/80"
                  >
                    {approval}
                  </span>
                ))}
              </div>
              <div className="grid gap-3 text-sm text-white/80">
                <p>
                  <strong>Location:</strong> {content.overview.location}
                </p>
                <p>
                  <strong>Established:</strong> {content.overview.established}
                </p>
                <p>
                  <strong>Helpline:</strong> {content.resources.contactNumber}
                </p>
                {content.resources.email && (
                  <p>
                    <strong>Email:</strong> {content.resources.email}
                  </p>
                )}
                {content.resources.virtualTourUrl && (
                  <a
                    href={content.resources.virtualTourUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-xs font-semibold text-white hover:text-white/80"
                  >
                    📽️ Take a virtual campus tour
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="mx-auto max-w-6xl space-y-12 px-4 md:px-6">
          <SectionHeading
            eyebrow="Courses"
            title="Popular programmes with industry-aligned curriculum"
            description="Choose from flagship programmes designed with leading industry partners, giving you future-ready skills, global exposure, and guaranteed career support."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {content.courses.map((course) => (
              <article
                key={course.name}
                className="group flex h-full flex-col justify-between rounded-3xl border border-slate-100 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-2xl"
              >
                <div className="space-y-4">
                  <h3 className="font-display text-xl font-semibold text-slate-900">
                    {course.name}
                  </h3>
                  <div className="flex flex-wrap gap-2 text-xs text-slate-500">
                    <span className="rounded-full bg-slate-900/5 px-3 py-1 font-semibold uppercase tracking-wide">
                      {course.duration}
                    </span>
                    <span className="rounded-full bg-slate-900/5 px-3 py-1 font-semibold uppercase tracking-wide">
                      Eligibility: {course.eligibility}
                    </span>
                    {course.format && (
                      <span className="rounded-full bg-slate-900/5 px-3 py-1 font-semibold uppercase tracking-wide">
                        {course.format}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-600">{course.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsFeeModalOpen(true)}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-900 transition hover:gap-3"
                >
                  View detailed fees
                  <span aria-hidden="true">→</span>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="mx-auto max-w-6xl space-y-12 px-4 md:px-6">
          <SectionHeading
            eyebrow="Placements"
            title="Placements & corporate partnerships"
            description={content.placements.headline}
          />

          <div className="grid gap-6 md:grid-cols-[0.8fr_1.2fr]">
            <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-card">
              <div className="grid gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Average Package</p>
                  <p className="mt-2 font-display text-3xl font-semibold text-slate-900">
                    {content.placements.averagePackage}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                    Highest Package
                  </p>
                  <p className="mt-2 font-display text-3xl font-semibold text-slate-900">
                    {content.placements.highestPackage}
                  </p>
                </div>
              </div>
              <p className="mt-6 text-sm text-slate-600">
                {content.placements.highlights[0]}
              </p>
              <div className="mt-6 space-y-3 text-xs text-slate-500">
                {content.placements.highlights.slice(1).map((highlight) => (
                  <div key={highlight} className="flex items-start gap-2">
                    <span className="mt-1 h-2 w-2 rounded-full bg-slate-400" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-card">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                Top Recruiters
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                {content.placements.topRecruiters.map((company) => (
                  <span
                    key={company}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-600"
                  >
                    ⭐ {company}
                  </span>
                ))}
              </div>
              <div className="mt-8 rounded-2xl bg-slate-900/5 p-4 text-sm text-slate-600">
                <p className="font-semibold text-slate-900">
                  Tuition assistance & scholarships
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  Merit, sports, defence, and means scholarships available. Students can also avail
                  0% EMI and education loans from HDFC Credila, Axis Bank, and IDFC First Bank.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="mx-auto max-w-6xl space-y-12 px-4 md:px-6">
          <SectionHeading
            eyebrow="Campus Life"
            title="Campus facilities that enable holistic growth"
            description="Experience a vibrant campus with smart classrooms, innovation labs, dedicated career cells, and lifestyle amenities designed for all-round development."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {content.facilities.map((facility) => (
              <div
                key={facility.title}
                className="flex gap-4 rounded-3xl border border-slate-100 bg-white p-6 shadow-card"
              >
                <div className="text-3xl">{facility.icon}</div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-slate-900">
                    {facility.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">{facility.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {INFO_BADGES.map((badge) => (
              <div
                key={badge.label}
                className="rounded-3xl border border-slate-100 bg-white p-6 text-center text-sm text-slate-600 shadow-card"
              >
                <div className="text-2xl">{badge.icon}</div>
                <p className="mt-3 font-semibold text-slate-900">{badge.label}</p>
                <p className="mt-2 text-xs text-slate-500">
                  Dedicated counsellors will help you unlock the best scholarship and aid options.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <LeadForm
            universityName={content.name}
            universityId={content.id}
            courseOptions={content.form.courseOptions}
            intakeYears={content.form.intakeYears}
          />
        </div>
      </section>

      <FeeModal
        isOpen={isFeeModalOpen}
        onClose={() => setIsFeeModalOpen(false)}
        universityName={content.name}
        fees={fees}
        loading={loadingFees}
        error={feesError}
      />
    </main>
  )
}

export default LandingPage


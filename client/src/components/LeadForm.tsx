import type { FormEvent } from 'react'
import { useState } from 'react'
import { INDIAN_STATES } from '../data/states'
import { API_BASE_URL, PIPEDREAM_URL } from '../config/env'
import type { UniversitySlug } from '../types/university'

interface LeadFormProps {
  universityName: string
  universityId: UniversitySlug
  courseOptions: string[]
  intakeYears: string[]
}

type FormState = {
  fullName: string
  email: string
  phone: string
  state: string
  course: string
  intakeYear: string
  consent: boolean
}

type SubmitStatus = 'idle' | 'success' | 'error'

const PHONE_PATTERN = /^[0-9]{10}$/

const getInitialFormState = (courseOptions: string[], intakeYears: string[]): FormState => ({
  fullName: '',
  email: '',
  phone: '',
  state: '',
  course: courseOptions[0] ?? '',
  intakeYear: intakeYears[0] ?? '',
  consent: false,
})

export const LeadForm = ({
  universityName,
  universityId,
  courseOptions,
  intakeYears,
}: LeadFormProps) => {
  const [formData, setFormData] = useState<FormState>(() =>
    getInitialFormState(courseOptions, intakeYears),
  )
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [message, setMessage] = useState<string>('')

  const isPipeConfigured = Boolean(PIPEDREAM_URL)

  const handleChange =
    <K extends keyof FormState>(field: K) =>
    (value: FormState[K]) => {
      setFormData((prev) => ({
        ...prev,
        [field]: field === 'phone' && typeof value === 'string' ? value.replace(/\D/g, '') : value,
      }))
    }

  const resetForm = () => {
    setFormData(getInitialFormState(courseOptions, intakeYears))
    setStatus('idle')
    setMessage('')
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus('idle')
    setMessage('')

    if (!formData.consent) {
      setStatus('error')
      setMessage('Please provide consent to be contacted by the admissions team.')
      return
    }

    if (!PHONE_PATTERN.test(formData.phone)) {
      setStatus('error')
      setMessage('Please enter a valid 10-digit mobile number.')
      return
    }

    if (!isPipeConfigured) {
      setStatus('error')
      setMessage(
        'Admissions team: Please configure the Pipedream endpoint in the environment variable VITE_PIPE_URL.',
      )
      return
    }

    const payload = {
      ...formData,
      universityName,
      universityId,
      submittedAt: new Date().toISOString(),
      source: 'KollegeApply Landing Page',
    }

    try {
      setIsSubmitting(true)
      const pipedreamResponse = await fetch(PIPEDREAM_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (!pipedreamResponse.ok) {
        throw new Error(`Failed to submit lead: ${pipedreamResponse.statusText}`)
      }

      if (API_BASE_URL) {
        fetch(`${API_BASE_URL}/api/lead`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        }).catch((error) => {
          console.warn('Failed to notify backend about lead submission', error)
        })
      }

      setStatus('success')
      setMessage('✅ Form submitted successfully! Our admissions team will contact you shortly.')
      resetForm()
    } catch (error) {
      console.error('Lead submission failed', error)
      setStatus('error')
      setMessage(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please retry in a moment or call our helpline.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      id="lead-form"
      className="rounded-3xl bg-white shadow-card ring-1 ring-slate-100 transition hover:shadow-2xl"
    >
      <div className="grid gap-10 p-8 md:grid-cols-[1.1fr_0.9fr] md:p-10">
        <div>
          <p className="inline-flex items-center rounded-full bg-slate-900/5 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-slate-600">
            Admissions Enquiry
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold text-slate-900 md:text-4xl">
            Get personalised counselling for {universityName}
          </h2>
          <p className="mt-3 text-sm text-slate-600 md:text-base">
            Share your details to receive a call-back within 24 hours. Our counsellors will walk you
            through eligibility, scholarships, hostel availability, and placement assistance.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-slate-600">
            <li className="flex items-start gap-3">
              <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-900/5 font-semibold text-slate-700">
                1
              </span>
              <span>
                <strong>Expert Guidance:</strong> Understand programme fit, specialisations, and
                credit transfer options.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-900/5 font-semibold text-slate-700">
                2
              </span>
              <span>
                <strong>Scholarship Check:</strong> Explore merit-based, defence, sports, and alumni
                scholarships tailored to your profile.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-900/5 font-semibold text-slate-700">
                3
              </span>
              <span>
                <strong>Application Support:</strong> Fast-track your application with document
                checklist and interview preparation tips.
              </span>
            </li>
          </ul>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-sm font-medium text-slate-700" htmlFor="fullName">
                Full Name*
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                value={formData.fullName}
                onChange={(event) => handleChange('fullName')(event.target.value)}
                placeholder="e.g. Aarav Sharma"
                className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700" htmlFor="email">
                Email*
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={(event) => handleChange('email')(event.target.value)}
                placeholder="name@example.com"
                className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700" htmlFor="phone">
                Mobile Number*
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                inputMode="tel"
                required
                pattern="[0-9]{10}"
                maxLength={10}
                value={formData.phone}
                onChange={(event) => handleChange('phone')(event.target.value)}
                placeholder="10-digit mobile number"
                className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700" htmlFor="state">
                State*
              </label>
              <select
                id="state"
                name="state"
                required
                value={formData.state}
                onChange={(event) => handleChange('state')(event.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
              >
                <option value="" disabled>
                  Select your state
                </option>
                {INDIAN_STATES.map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700" htmlFor="course">
                Course Interested In*
              </label>
              <select
                id="course"
                name="course"
                required
                value={formData.course}
                onChange={(event) => handleChange('course')(event.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
              >
                {courseOptions.map((course) => (
                  <option key={course} value={course}>
                    {course}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700" htmlFor="intakeYear">
                Preferred Intake Year*
              </label>
              <select
                id="intakeYear"
                name="intakeYear"
                required
                value={formData.intakeYear}
                onChange={(event) => handleChange('intakeYear')(event.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
              >
                {intakeYears.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-2xl bg-slate-900/5 p-4">
            <input
              id="consent"
              name="consent"
              type="checkbox"
              checked={formData.consent}
              onChange={(event) => handleChange('consent')(event.target.checked)}
              className="mt-1 h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900"
              required
            />
            <label htmlFor="consent" className="text-xs text-slate-600 md:text-sm">
              I authorise {universityName} and its counselling partners to contact me via phone,
              email, or WhatsApp with programme updates, offers, and reminders. This consent overrides
              any DND registration.
            </label>
          </div>

  <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-2xl bg-slate-900 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? 'Submitting your enquiry…' : 'Submit & Get Counselling'}
          </button>

          {status !== 'idle' && (
            <div
              className={`rounded-xl border px-4 py-3 text-sm ${
                status === 'success'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                  : 'border-rose-200 bg-rose-50 text-rose-700'
              }`}
            >
              {message}
            </div>
          )}

          <p className="text-xs text-slate-400">
            By submitting this form, you agree to our privacy policy and consent to receive important
            updates regarding admissions, scholarships, and campus events.
          </p>
        </form>
      </div>
    </section>
  )
}


export const SiteFooter = () => (
  <footer className="border-t border-slate-200 bg-white/90">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 text-center text-xs text-slate-500 md:flex-row md:px-6 md:text-sm">
      <p>&copy; {new Date().getFullYear()} KollegeApply. All rights reserved.</p>
      <p className="max-w-xl">
        The information presented is sourced from official university communications. Please verify
        final fees and programme availability with the admissions team.
      </p>
    </div>
  </footer>
)


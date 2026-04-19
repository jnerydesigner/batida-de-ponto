export function AppFooter() {
  return (
    <footer className="mt-12 pb-10 pt-6">
      <div className="page-shell min-h-0">
        <div className="flex flex-col gap-2 rounded-3xl bg-surface-container-low px-6 py-5 text-sm text-on-surface-variant md:flex-row md:items-center md:justify-between">
          <span className="font-headline font-bold text-on-surface">BatidaDePonto</span>
          <span>v0.1.0 SeLigaDev MVP</span>
          <span>{new Date().getFullYear()} • Ambiente local</span>
        </div>
      </div>
    </footer>
  )
}

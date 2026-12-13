export default function StudentsLoading() {
  return (
    <section role="status" aria-live="polite" className="space-y-4">
      <div className="bg-surface border border-line rounded-xl p-4 flex items-center gap-3 text-sm font-medium text-ink-secondary">
        <span
          aria-hidden="true"
          className="w-4 h-4 rounded-full border-2 border-primary border-t-transparent animate-spin"
        />
        <span>Carregando estudantes...</span>
      </div>

      <div
        aria-hidden="true"
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
      >
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div
            key={item}
            className="bg-surface border border-line rounded-xl p-4 animate-pulse space-y-2"
          >
            <div className="h-4 bg-muted rounded w-2/3" />
            <div className="h-3 bg-subtle rounded w-1/3" />
          </div>
        ))}
      </div>
    </section>
  );
}

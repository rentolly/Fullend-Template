import { HealthCheck } from './_components/health-check';

const stackItems = [
  { label: 'Frontend', value: 'Next.js 16 / React 19 / Tailwind CSS' },
  { label: 'Backend', value: 'Django 6 / Python 3.12 / uv' },
  { label: 'Database', value: 'PostgreSQL 16 via Docker Compose' },
];

export default function HomePage() {
  return (
    <main className="min-h-svh bg-background">
      <section className="mx-auto flex min-h-svh w-full max-w-5xl flex-col px-6 py-8">
        <header className="flex flex-col gap-4 border-b pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">
              Full-stack starter
            </p>
            <h1 className="text-3xl font-semibold tracking-normal">
              Project Template
            </h1>
          </div>
          <HealthCheck />
        </header>

        <div className="grid flex-1 content-center gap-4 py-10 sm:grid-cols-3">
          {stackItems.map((item) => (
            <div
              key={item.label}
              className="rounded-lg border bg-card p-4 text-card-foreground"
            >
              <h2 className="text-sm font-medium">{item.label}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

import { trustFeatures } from "@/lib/data/homepage";

export function FeaturesSection() {
  return (
    <section className="rounded-2xl bg-[color:var(--brand-sand)] px-4 py-10 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-8 text-center text-2xl font-bold text-slate-900 sm:text-3xl">
          Why Book With TravioAfrica?
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trustFeatures.map((feature, index) => (
            <div
              key={feature.title}
              className="flex items-start gap-4 rounded-xl bg-white p-4 shadow-sm transition hover:shadow-md"
            >
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-lg font-bold"
                style={{
                  backgroundColor:
                    index % 4 === 0
                      ? "color-mix(in srgb, var(--brand-sand) 72%, #fecaca 28%)"
                      : index % 4 === 1
                      ? "color-mix(in srgb, #ffffff 78%, var(--brand-green-3) 22%)"
                      : index % 4 === 2
                      ? "color-mix(in srgb, var(--brand-sand) 70%, #fde047 30%)"
                      : "color-mix(in srgb, #ffffff 82%, var(--brand-green-2) 18%)",
                }}
              >
                {index + 1}
              </div>
              <div>
                <h3 className="font-bold text-slate-900">{feature.title}</h3>
                <p className="mt-1 text-sm text-slate-600">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { catalog } from "@/lib/catalog";

export const metadata = { title: "Regulatory Documents — Herbal Power Wholesale" };

export default async function DocumentsPage() {
  const docs = await catalog.getDocuments();
  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-3xl font-extrabold text-primary-dark">Regulatory Documents</h1>
      <p className="mt-3 text-muted">
        Our DRAP and quality documents are available for practitioners and partners to view and download before ordering.
      </p>
      <ul className="mt-6 space-y-3">
        {docs.map((d) => (
          <li
            key={d.slug}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface p-4"
          >
            <div>
              <p className="font-bold text-primary-dark">{d.title}</p>
              <p className="text-sm text-muted">{d.issuingBody}</p>
            </div>
            {d.pdf ? (
              <span className="flex gap-2">
                <a
                  href={d.pdf}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-surface"
                >
                  View PDF
                </a>
                <a
                  href={d.pdf}
                  download
                  className="rounded-full border border-primary px-4 py-2 text-sm font-semibold text-primary"
                >
                  Download
                </a>
              </span>
            ) : (
              <span className="text-sm text-muted">Available on request</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

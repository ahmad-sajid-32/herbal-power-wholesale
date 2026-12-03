import { catalog } from "@/lib/catalog";
import Reveal from "@/components/Reveal";

export const metadata = { title: "Regulatory Documents — Herbal Power Wholesale" };

export default async function DocumentsPage() {
  const docs = await catalog.getDocuments();
  return (
    <div className="w-full px-4 py-8 sm:px-6 lg:px-10 2xl:px-16">
      <Reveal>
        <h1 className="text-3xl font-extrabold text-primary-dark">Regulatory Documents</h1>
        <div aria-hidden="true" className="mt-3 h-1 w-14 rounded-full bg-accent" />
        <p className="mt-3 max-w-3xl text-muted">
          Our DRAP and quality documents are available for practitioners and partners to view and download before ordering.
        </p>
      </Reveal>
      <ul className="mt-6 space-y-3">
        {docs.map((d) => (
          <li
            key={d.slug}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface p-4 transition duration-300 hover:border-primary hover:shadow-md"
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
                  className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-surface transition duration-300 hover:bg-primary-light hover:shadow-md"
                >
                  View PDF
                </a>
                <a
                  href={d.pdf}
                  download
                  className="rounded-full border border-primary px-4 py-2 text-sm font-semibold text-primary transition duration-300 hover:bg-primary-soft"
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

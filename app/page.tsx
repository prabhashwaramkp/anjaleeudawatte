import Link from "next/link";
import { areas } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section className="wrap grid items-end gap-10 py-16 md:grid-cols-[3fr_2fr] md:py-24">
        <div>
          <h1 className="font-display text-5xl leading-tight md:text-7xl">Thoughtful Legal Counsel. Clear Direction.</h1>
          <p className="mt-6 max-w-xl text-lg">Dedicated legal services grounded in professional integrity, careful consideration and a commitment to providing clear and practical legal guidance.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/practice-areas" className="btn btn-solid">Explore Practice Areas</Link>
            <Link href="/contact" className="btn">Get in Touch</Link>
          </div>
        </div>
        <div className="flex aspect-[4/5] items-end bg-sand p-6 text-sm">[Approved portrait of Anjalee]</div>
      </section>
      <section className="wrap grid gap-6 border-t border-sand py-16 md:grid-cols-[2fr_3fr]">
        <h2 className="font-display text-3xl">Approach</h2>
        <p>[Anjalee’s approved description of her approach to legal work, communication and client service]</p>
      </section>
      <section className="bg-white py-16">
        <div className="wrap grid gap-8 md:grid-cols-[2fr_3fr]">
          <h2 className="font-display text-3xl">Practice areas</h2>
          <ul className="divide-y divide-sand">
            {areas.map((a) => (
              <li key={a.slug}><Link href={`/practice-areas/${a.slug}`} className="block py-6 hover:text-olive-ink">
                <h3 className="text-xl font-medium">{a.name}</h3><p>{a.summary}</p>
              </Link></li>
            ))}
          </ul>
        </div>
      </section>
      <section className="wrap py-16">
        <h2 className="font-display text-3xl">Latest insights</h2>
        <p className="my-4">No articles have been published yet.</p>
        <Link href="/insights" className="underline">Explore all insights</Link>
      </section>
      <section className="wrap grid gap-6 border-t border-sand py-16 md:grid-cols-[2fr_3fr]">
        <h2 className="font-display text-3xl">Profile</h2>
        <div><p>[Verified designation, qualifications and short biography]</p><Link href="/about" className="underline">About Anjalee</Link></div>
      </section>
      <section className="wrap py-16">
        <h2 className="font-display text-3xl">Have a legal matter to discuss?</h2>
        <p className="my-4 max-w-xl">Send a brief enquiry. Please don’t include confidential details or documents. An enquiry does not create an attorney-client relationship.</p>
        <Link href="/contact" className="btn btn-solid">Get in Touch</Link>
      </section>
    </>
  );
}

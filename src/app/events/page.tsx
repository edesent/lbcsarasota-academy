import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SubpageHero from "@/components/SubpageHero";
import { schoolEvents } from "@/lib/school-calendar";

export const metadata: Metadata = {
  title: "School Calendar | Liberty Baptist Academy",
  description: "Important dates for the 2026–2027 school year at Liberty Baptist Academy in Sarasota, Florida.",
};


export default function EventsPage() {
  return (
    <>
      <Navbar />
      <main>
        <SubpageHero
          eyebrow="2026–2027"
          title="School Calendar"
          subtitle="Important dates for Liberty Baptist Academy families"
          bgImage="/img-1357.jpeg"
        />
        <section className="bg-warm-white py-16 md:py-24">
          <div className="mx-auto max-w-5xl px-6">
            <div className="mb-10 max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">Plan Ahead</p>
              <h2 className="mt-3 font-serif text-3xl font-bold text-text-dark md:text-4xl">2026–2027 Important Dates</h2>
              <p className="mt-4 leading-relaxed text-text-body">Please note that dates marked TBD will be updated as details are finalized.</p>
            </div>
            <section id="add-school-calendar" aria-labelledby="add-school-calendar-title" className="mb-8 scroll-mt-24 rounded-2xl border border-cream-dark bg-cream p-5 sm:p-6">
              <h2 id="add-school-calendar-title" className="mb-2 font-serif text-xl font-bold text-text-dark">Add to your calendar</h2>
              <p className="mb-4 text-sm text-text-body">Subscribe for updates, or download a one-time copy. Dates without a listed time appear as all-day. Events marked TBD will be included once they have a date.</p>
              <div className="flex flex-wrap gap-3">
                <a href="webcal://www.lbasarasota.com/events/school-calendar.ics" className="rounded-full bg-brown-light px-4 py-2 text-sm font-semibold text-white">Subscribe on iPhone or Mac</a>
                <a href="/events/school-calendar.ics" download="Liberty-Baptist-Academy-Calendar.ics" className="rounded-full border border-brown-light px-4 py-2 text-sm font-semibold text-brown-light">Download calendar (.ics)</a>
              </div>
              <details className="mt-4 text-sm text-text-body">
                <summary className="cursor-pointer font-semibold text-brown-light">Add to Google Calendar</summary>
                <p className="mt-2">On a computer, open <a href="https://calendar.google.com/" className="underline underline-offset-2">Google Calendar</a>. Beside <strong>Other calendars</strong>, choose <strong>+</strong> → <strong>From URL</strong>. Paste the link below, then select <strong>Add calendar</strong>.</p>
                <input aria-label="School calendar subscription URL" readOnly value="https://www.lbasarasota.com/events/school-calendar.ics" className="mt-2 w-full max-w-lg select-all rounded-lg border border-cream-dark bg-white px-3 py-2 text-text-dark" />
                <p className="mt-2">You can also paste this link into <strong>Add Subscription Calendar</strong> in Apple Calendar.</p>
              </details>
            </section>
            <div className="overflow-hidden rounded-2xl border border-cream-dark bg-white shadow-sm">
              {schoolEvents.map(({ date, title, note }, index) => (
                <article key={`${date}-${title}`} className={`grid gap-2 px-6 py-5 md:grid-cols-[17rem_1fr] md:gap-8 md:px-8 ${index !== schoolEvents.length - 1 ? "border-b border-cream-dark" : ""}`}>
                  <p className="font-bold text-gold-dark">{date}</p>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-text-dark">{title}</h3>
                    {note && <p className="mt-1 text-sm font-semibold text-text-body">{note}</p>}
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-14 max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">School Updates</p>
              <h2 className="mt-3 font-serif text-3xl font-bold text-text-dark md:text-4xl">News &amp; Reminders</h2>
            </div>
            <div className="mt-7 grid gap-5 md:grid-cols-2">
              <article className="rounded-2xl border border-cream-dark bg-white p-6 shadow-sm">
                <h3 className="font-serif text-xl font-bold text-text-dark">Second Quarter Progress Reports</h3>
                <p className="mt-3 leading-relaxed text-text-body">Six-week progress reports will go home the week of December 2. Please ask your student for their report and make sure they are on track in their PACEs. The second quarter ends January 6.</p>
              </article>
              <article className="rounded-2xl border border-cream-dark bg-white p-6 shadow-sm">
                <h3 className="font-serif text-xl font-bold text-text-dark">Junior &amp; Senior Fundraiser</h3>
                <p className="mt-3 leading-relaxed text-text-body">Juniors and Seniors will be going on a spring trip as well. Donations are still needed and welcome. Thank you to all who have supported and given!</p>
              </article>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

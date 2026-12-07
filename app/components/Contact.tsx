import { QRCodeSVG } from "qrcode.react";
import { ContactActions } from "~/components/ContactActions";
import { business, fullAddress } from "~/data/business";
import { absoluteUrl } from "~/utils/seo";

export function Contact() {
  const contactUrl = absoluteUrl("/download-contact.vcf");

  return (
    <section id="contact" className="bg-[#f7f3ea] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-red-800">Contact</p>
            <h2 className="mt-3 text-3xl font-extrabold text-zinc-950 sm:text-4xl">
              Save Holton Automotive to your phone
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-700">
              Call, save Holton Automotive to your phone, or get directions. Can't wait to see you!
            </p>
            <div className="mt-6 space-y-2 text-base font-semibold text-zinc-900">
              <p>{business.phoneDisplay}</p>
              <p>
                <a
                  className="underline decoration-red-800/35 underline-offset-4 hover:text-red-800"
                  href={business.websiteUrl}
                >
                  {business.websiteDisplay}
                </a>
              </p>
              <p>{fullAddress}</p>
              <p>{business.hoursNote}</p>
            </div>
            <ContactActions className="mt-8 hidden md:flex" />
          </div>
          <aside
            className="hidden rounded-lg border border-zinc-300 bg-white p-6 shadow-sm md:block"
            aria-label="Save contact QR code"
          >
            <div className="mx-auto flex w-full max-w-xs justify-center rounded-lg border border-zinc-200 bg-stone-50 p-5">
              <QRCodeSVG value={contactUrl} size={220} level="M" includeMargin />
            </div>
            <p className="mt-5 text-center text-sm font-semibold text-zinc-700">
              Scan this QR code to save Holton Automotive to your phone.
            </p>
          </aside>
        </div>
        <div className="mt-10 border-t border-zinc-300 pt-8">
          <h3 className="mb-4 text-2xl font-extrabold text-zinc-950 sm:text-3xl">
            Had a Great Experience?
          </h3>
          <a
            className="inline-flex w-full items-center justify-center gap-3 rounded-md bg-red-800 px-5 py-3 text-center text-sm font-extrabold text-white transition hover:bg-red-900 focus:outline-none focus:ring-2 focus:ring-red-700 focus:ring-offset-2 focus:ring-offset-[#f7f3ea] sm:w-auto"
            href={business.reviewUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white" aria-hidden="true">
              <img
                src="/images/google-g-logo.png"
                alt=""
                width="24"
                height="24"
                loading="lazy"
                decoding="async"
              />
            </span>
            <span>Leave Us a Five Star Review</span>
          </a>
        </div>
      </div>
    </section>
  );
}

import ContactForm from "./ContactForm";
import CopyButton from "./CopyButton";
import ThemeArt from "./ThemeArt";
import contactDark from "@/images/contact-dark.webp";
import contactLight from "@/images/contact-light.webp";
import { profile } from "@/lib/profile";
import { whatsappHref } from "./WhatsApp";
import type { Ui } from "@/lib/ui";

export default function Contact({ t }: { t: Ui }) {
  return (
    <section id="contact" className="defer-page bg-stage">
      <div className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-[5fr_6fr] lg:gap-20">
        <div className="flex flex-col">
          <h2 className="heading">{t.contactTitle}</h2>
          <p className="mt-5 max-w-[46ch] text-xl text-soft">{t.contactIntro}</p>
          <ul className="mt-8 grid gap-4 text-lg font-semibold sm:text-xl">
            <li className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <a className="link" href={`mailto:${profile.email}`}>{profile.email}</a>
              <CopyButton value={profile.email} t={t.copyEmail} />
            </li>
            <li className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <a className="link" href={profile.phoneHref}><bdi dir="ltr">{profile.phone}</bdi></a>
              <a className="chip inline-flex items-center text-base" href={whatsappHref(t.whatsapp.text)} target="_blank" rel="noopener">WhatsApp</a>
            </li>
            <li><a className="link" href={profile.linkedin} target="_blank" rel="me noopener">LinkedIn</a></li>
          </ul>
          <ThemeArt light={contactLight} dark={contactDark} sizes="26rem" className="mt-10 w-full max-w-72 max-lg:hidden lg:mt-auto lg:max-w-[26rem] lg:pt-10" />
        </div>
        <ContactForm t={t.form} />
      </div>
    </section>
  );
}

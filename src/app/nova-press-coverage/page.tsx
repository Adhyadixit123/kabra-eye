import type { Metadata } from "next";
import Link from "next/link";
import { AppointmentForm } from "@/components/appointment-form";
import { SiteShell } from "@/components/site-shell";
import { PublisherDirectory } from "./publisher-directory";
import styles from "./coverage.module.css";

const title = "SmartSight NOVA press coverage | Kabra Eye Hospital Jaipur";
const description =
  "Find the press release featuring Dr. Vighnesh Kabra on SmartSight NOVA, laser alignment and questions to ask before vision correction.";
const path = "/nova-press-coverage/";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "website" },
  twitter: { title, description },
};

export default function Page() {
  return (
    <SiteShell>
      <div className={styles.coverage}>
        <header>
          <time className="eyebrow" dateTime="2026-12-23">Press release · 23 December 2026</time>
          <h1>SmartSight NOVA in the press</h1>
          <p>
            What should you ask before deciding on laser vision correction? In this release,
            Dr. Vighnesh Kabra discusses how NOVA uses CenTrax for alignment and why patients
            should discuss suitability, risks and recovery with their surgeon.
          </p>
          <nav aria-label="Patient guides">
            <Link href="/schwind-atos-smartsight-jaipur/">SmartSight at Kabra Eye Hospital</Link>
            <Link href="/blog/smartsight-nova-centrax-schwind-atos-advantages/">How NOVA and CenTrax work</Link>
          </nav>
        </header>
        <h2>Read the release by publisher</h2>
        <p>These articles are syndicated versions of the same release. Choose a publisher to read it on their website.</p>
        <PublisherDirectory />
      </div>
      <AppointmentForm />
    </SiteShell>
  );
}

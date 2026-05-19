"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Contact() {
  return (
    <section id="contact" className="relative border-t border-white/[0.06] py-28 sm:py-36">
      <Container>
        <SectionHeader
          label="Contact"
          title="Open a channel"
          description="For partnerships, support, or laboratory inquiries."
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="border border-white/[0.08] bg-white/[0.02] p-8 sm:p-12"
        >
          <p className="section-label mb-4">Email</p>
          <a
            href="mailto:wpgglabs@gmail.com"
            className="group inline-flex flex-col gap-2"
          >
            <span className="text-2xl font-medium tracking-tight text-white transition-colors group-hover:text-zinc-300 sm:text-3xl">
              wpgglabs@gmail.com
            </span>
            <span className="text-sm text-zinc-600 transition-colors group-hover:text-zinc-500">
              Typically responds within 48 hours
            </span>
          </a>

          <hr className="my-10 border-white/[0.06]" />

          <p className="max-w-lg text-sm leading-relaxed text-zinc-500">
            wpggLabs builds independent software — no agencies, no templates.
            Reach out if you care about privacy-first tools and thoughtful craft.
          </p>
        </motion.div>
      </Container>
    </section>
  );
}

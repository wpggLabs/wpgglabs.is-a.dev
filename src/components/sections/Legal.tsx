import Link from "next/link";
import { legalLinks } from "@/data/navigation";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Legal() {
  return (
    <section id="legal" className="relative border-t border-white/[0.06] py-28 sm:py-36">
      <Container>
        <SectionHeader
          label="Legal"
          title="Privacy & terms"
          description="Per-app policies for products distributed through app stores."
        />

        <ul className="divide-y divide-white/[0.06] list-none">
          {legalLinks.map((item) => (
            <li
              key={item.app}
              className="flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between"
            >
              <span className="text-lg font-medium tracking-tight text-white">
                {item.app}
              </span>
              <span className="flex gap-6 text-sm">
                <Link
                  href={item.privacy}
                  className="text-zinc-500 transition-colors duration-300 hover:text-white"
                >
                  Privacy Policy →
                </Link>
                <Link
                  href={item.terms}
                  className="text-zinc-500 transition-colors duration-300 hover:text-white"
                >
                  Terms of Service →
                </Link>
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

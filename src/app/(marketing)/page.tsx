import Link from "next/link";

import { EventSection } from "@/components/common/event-section";
import FooterCTA from "@/components/common/footer-cta";
import HeroSection from "@/components/common/hero-section";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <>
      <HeroSection />
      <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <EventSection />
        <Button variant={"link"}>
          <Link
            href={"/admin/event-moderations"}
            className="text-xl text-brand-800"
          >
            Event Moderations
          </Link>
        </Button>
        <Button variant={"link"}>
          <Link href={"/events/create"} className="text-xl text-brand-800">
            Create Event
          </Link>
        </Button>
      </div>

      <FooterCTA />
    </>
  );
}

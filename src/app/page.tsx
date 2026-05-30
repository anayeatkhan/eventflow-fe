import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h2 className="text-2xl">EventFlow Application</h2>
      <Button variant={"link"}>
        <Link href={"/sign-in"} className="text-xl text-brand-800">
          Sign in
        </Link>
      </Button>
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
      {/* <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <ScheduleBuilder />
        <SpeakersPanel />
      </div>
      <PassesPanel /> */}

      {/* <FormProvider {...method}>
        <CampaignHighlightsField />
        <LeadCaptureFieldsField />
      </FormProvider> */}
    </div>
  );
}

"use server";

import { revalidatePath } from "next/cache";

import { Event } from "../types";

export type UpdateEventInput = Pick<
  Event,
  "name" | "date" | "time" | "venue" | "capacity"
>;

export async function updateEvent(
  id: string,
  input: UpdateEventInput,
): Promise<{ success: boolean; error?: string }> {
  // await db.events.update({ where: { id }, data: input });
  if (!id) {
    return { success: false, error: "Invalid ID" };
  }
  await new Promise((res) => setTimeout(res, 800));

  revalidatePath("/admin/event-moderations");
  return { success: true };
}

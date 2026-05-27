"use server";

import { revalidatePath } from "next/cache";

export async function deleteEvent(
  id: string,
): Promise<{ success: boolean; error?: string }> {
  // Simulate async DB delete
  // await db.events.delete({ where: { id } });
  await new Promise((res) => setTimeout(res, 800));

  revalidatePath("/admin/event-moderations");

  return { success: true };
}

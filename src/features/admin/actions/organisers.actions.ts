"use server";

import type { Organiser } from "../types";

export async function approveOrganiser(
  organiserId: Organiser["id"],
): Promise<void> {
  // TODO: Implement approval logic when backend is ready
  await Promise.resolve();
  console.log(`Approve organiser: ${organiserId}`);
}

export async function rejectOrganiser(
  organiserId: Organiser["id"],
): Promise<void> {
  // TODO: Implement rejection logic when backend is ready
  await Promise.resolve();
  console.log(`Reject organiser: ${organiserId}`);
}

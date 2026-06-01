"use server";

export async function rejectRequest(id: string, reason: string) {
  // await db.eventRequests.update({ where: { id }, data: { status: "rejected", rejectReason: reason } });
  await new Promise((res) => {
    setTimeout(() => {
      res(1);
    }, 2000);
  });

  //   revalidatePath("/admin/review");
}

"use server";

export async function approveRequest(id: string) {
  // await db.eventRequests.update({ where: { id }, data: { status: "approved" } });
  await new Promise((res) => {
    setTimeout(() => {
      res(1);
    }, 2000);
  });

  //   revalidatePath("/admin/review");
}

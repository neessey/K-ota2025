import { prisma } from "@/lib/prisma";

export async function GET(req) {
  const token = req.headers.get("x-admin-token");

  if (token !== process.env.ADMIN_TOKEN)
    return new Response("Unauthorized", { status: 401 });

  const tickets = await prisma.ticket.findMany({
    orderBy: { createdAt: "desc" },
  });

  return Response.json({ tickets });
}

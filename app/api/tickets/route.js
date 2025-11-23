import { prisma } from "@/lib/prisma";
import { createTicketPdf } from "@/lib/generatePdf";
import { sendTicketEmail } from "@/lib/mailer";

export async function POST(req) {
  try {
    const data = await req.json();
    const { name, email, type, amount } = data;

    const ticketId = "KOTA-" + Date.now();

    const ticket = await prisma.ticket.create({
      data: { name, email, type, amount, ticketId, paid: true },
    });

    const pdf = await createTicketPdf(ticket);

    await sendTicketEmail({
      to: email,
      subject: "Ton ticket K-OTA",
      text: "Merci pour ton achat",
      attachments: [
        { filename: `${ticket.ticketId}.pdf`, content: pdf },
      ],
    });

    return Response.json({ ok: true, ticket });
  } catch (err) {
    console.error(err);
    return new Response("Server error", { status: 500 });
  }
}

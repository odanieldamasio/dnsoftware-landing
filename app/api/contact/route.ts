import nodemailer from "nodemailer"
import { NextRequest, NextResponse } from "next/server"

const GMAIL_USER = process.env.GMAIL_USER
const GMAIL_PASS = process.env.GMAIL_APP_PASSWORD
const CONTACT_RECEIVER_EMAIL = process.env.CONTACT_TO_EMAIL || GMAIL_USER

if (!GMAIL_USER || !GMAIL_PASS) {
  console.warn("[contact API] GMAIL_USER or GMAIL_PASS não definido. Verifique .env.local")
}

export async function POST(req: NextRequest) {
  try {
    if (!GMAIL_USER || !GMAIL_PASS || !CONTACT_RECEIVER_EMAIL) {
      return NextResponse.json(
        { error: "Configuração de e-mail inválida. Confira variáveis de ambiente." },
        { status: 500 },
      )
    }

    const data = await req.json()
    const { name, email, company, message } = data

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Campos obrigatórios faltando: name, email, message" },
        { status: 400 },
      )
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: GMAIL_USER,
        pass: GMAIL_PASS,
      },
    })

    const mailOptions = {
      from: `${name} <${email}>`,
      to: CONTACT_RECEIVER_EMAIL,
      subject: `Novo contato via site: ${name}`,
      text: `Nome: ${name}\nEmail: ${email}\nEmpresa: ${company || "-"}\n\nMensagem:\n${message}`,
      html: `<p><strong>Nome:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Empresa:</strong> ${company || "-"}</p><p><strong>Mensagem:</strong><br>${message.replace(/\n/g, "<br>")}</p>`,
    }

    await transporter.sendMail(mailOptions)

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error("[contact API] error", error)
    return NextResponse.json({ error: "Não foi possível enviar a mensagem." }, { status: 500 })
  }
}

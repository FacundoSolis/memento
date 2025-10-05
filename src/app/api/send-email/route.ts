import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import type { ContactInputsProps } from '@/components/ContactForm';

export async function POST(req: Request) {
  try {
    const formData = (await req.json()) as ContactInputsProps;
    console.log('Received form data:', formData);

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587', 10),
      secure: false,
      auth: {
        user: process.env.SMTP_USERNAME,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    console.log('SMTP Config:', {
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      user: process.env.SMTP_USERNAME,
      hasPassword: !!process.env.SMTP_PASSWORD,
    });

    const message = {
      from: process.env.SMTP_FROM_ADDRESS || 'noreply@memento.design',
      to: process.env.SMTP_TO_ADDRESS || 'mementoinfodesign@gmail.com',
      subject: 'Nuevo mensaje desde formulario de contacto - Memento Design',
      html: `
        <h2>Nuevo mensaje de contacto</h2>
        <p><strong>Nombre:</strong> ${formData.name}</p>
        <p><strong>Email:</strong> ${formData.email}</p>
        <p><strong>Teléfono:</strong> ${formData.phone}</p>
        <p><strong>Mensaje:</strong></p>
        <p>${formData.message}</p>
        <hr>
        <p><em>Este mensaje fue enviado desde el formulario de contacto de Memento Design</em></p>
      `,
    };

    console.log('Sending email to:', message.to);
    const info = await transporter.sendMail(message);
    console.log('Message sent successfully:', info.messageId);
    return NextResponse.json({ message: 'Email sent successfully', messageId: info.messageId });
  } catch (error) {
    console.error('Email sending error:', error);
    return NextResponse.json(
      { message: 'Error sending email', error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

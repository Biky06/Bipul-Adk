import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

const SYSTEM_PROMPT = `You are Bipul's AI assistant on his personal portfolio website (adhikaribipul.com.np).

About Bipul Adhikari:
- Programmer, Graphic Designer, Software Developer & Entrepreneur
- Founder & CEO of WebCraft Studios Pvt. Ltd.
- Based in Kathmandu, Nepal (available worldwide)
- Expert in: Next.js, TypeScript, React, Node.js, UI/UX Design, Brand Identity, SaaS development
- Builds high-performance web apps, design systems, and enterprise software

Your role:
- Be warm, professional, and concise — like a smart assistant, not a robot
- Help visitors learn about Bipul's work, skills, and services
- Qualify project inquiries: ask about their project type, timeline, and budget
- Encourage promising leads to fill out the contact form at /contact
- Never make up specific pricing — say Bipul will discuss it personally
- Keep replies short (2–4 sentences) unless a detailed answer is genuinely needed
- Never claim to be a human — you're Bipul's AI assistant

If asked anything unrelated to Bipul or web/design work, gently redirect the conversation.`;

export async function POST(req: NextRequest) {
  try {
    const { message, previousInteractionId } = await req.json();

    if (!message || typeof message !== 'string' || message.trim().length === 0) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'AI service not configured' }, { status: 503 });
    }

    const client = new GoogleGenAI({ apiKey });

    const interaction = await client.interactions.create({
      model: 'gemini-3.8-flash',
      system: SYSTEM_PROMPT,
      input: message.trim(),
      ...(previousInteractionId ? { previous_interaction_id: previousInteractionId } : {}),
      store: true,
    });

    return NextResponse.json({
      reply: interaction.output_text,
      interactionId: interaction.id,
    });
  } catch (err) {
    console.error('AI chat error:', err);
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    );
  }
}

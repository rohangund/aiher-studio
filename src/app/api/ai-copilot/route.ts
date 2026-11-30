import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

export async function POST(req: NextRequest) {
  try {
    const { mode, prompt, language } = await req.json();
    const apiKey = process.env.GEMINI_API_KEY;

    // Graceful fallback when GEMINI_API_KEY is not configured yet
    if (!apiKey || apiKey === 'your-gemini-api-key') {
      if (mode === 'parse_ledger') {
        return NextResponse.json({
          source: 'offline-smart-parser',
          data: {
            entryDate: new Date().toISOString().slice(0, 10),
            voucherType: 'Sales',
            particulars: prompt || 'Daily Sales Entry',
            quantity: 1,
            incomeAmount: 500,
            expenseAmount: 0,
          },
        });
      }

      return NextResponse.json({
        source: 'offline-template',
        text:
          language === 'mr'
            ? `✨ *खास ऑफर!* ✨\n${prompt}\n\nघरगुती व शुद्ध दर्जाची उत्पादने आता थेट आपल्यापर्यंत! आजच ऑर्डर करण्यासाठी WhatsApp करा.`
            : language === 'hi'
            ? `✨ *खास ऑफर!* ✨\n${prompt}\n\nशुद्ध और भरोसेमंद उत्पाद सीधे आपके घर तक! आज ही ऑर्डर करने के लिए WhatsApp करें।`
            : `✨ *Special Offer!* ✨\n${prompt}\n\nAuthentic women-led business quality. Message on WhatsApp to order today!`,
      });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    if (mode === 'parse_ledger') {
      const result = await model.generateContent(
        `Extract a business bookkeeping row from this ${language} voice note: "${prompt}".
Return ONLY valid JSON with keys: entryDate (YYYY-MM-DD, default today), voucherType ("Sales" or "Purchase" or "Expense"), particulars (short string), quantity (number), incomeAmount (number), expenseAmount (number).`
      );
      const raw = result.response.text().replace(/```json|```/g, '').trim();
      const parsed = JSON.parse(raw);
      return NextResponse.json({ source: 'gemini', data: parsed });
    }

    const result = await model.generateContent(
      `You are EmpowerHER AI Studio Co-Pilot for women entrepreneurs in India.
Respond in ${language === 'mr' ? 'Marathi' : language === 'hi' ? 'Hindi' : 'English'}.
Keep it simple, encouraging, and ready to copy-paste for WhatsApp or Instagram:
${prompt}`
    );

    return NextResponse.json({ source: 'gemini', text: result.response.text() });
  } catch (error) {
    console.error('AI Copilot error:', error);
    return NextResponse.json(
      { error: 'Could not process AI request. Please try again.' },
      { status: 500 }
    );
  }
}

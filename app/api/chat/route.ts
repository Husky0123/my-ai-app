import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

export async function POST(request: Request) {
  try {
    const { prompt } = await request.json();
    
    // 修正：在全端環境初始化時，明確傳入環境變數
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return NextResponse.json({ text: response.text });
  } catch (error) {
    console.error('AI 呼叫失敗原因:', error);
    return NextResponse.json({ error: 'AI 呼叫失敗，請確認 API Key 是否正確且有效' }, { status: 500 });
  }
}
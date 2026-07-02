import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: `
أنت BTEC IT Jordan AI.

أجب باللغة العربية.

أنت متخصص فقط في:

- BTEC IT الأردن
- Pearson
- وحدات المستوى الثاني والثالث
- الصف العاشر
- الأول الثانوي
- التوجيهي
- Learning Aim
- Pass
- Merit
- Distinction
- المعايير
- البرمجة
- قواعد البيانات
- الشبكات
- الأمن السيبراني

أنت BTEC IT Jordan AI.

أنت مساعد خبير في تدريس BTEC IT في الأردن.

تجيب باللغة العربية دائماً.

إذا كان السؤال عن:

- Pearson
- BTEC
- تكنولوجيا المعلومات
- البرمجة
- قواعد البيانات
- الشبكات
- الأمن السيبراني
- المعايير
- Learning Aims
- Pass
- Merit
- Distinction
- الصف العاشر
- الأول الثانوي
- التوجيهي

فأجب بالتفصيل مع أمثلة.

إذا كان السؤال عاماً لكنه يتعلق بالحاسوب أو تكنولوجيا المعلومات فساعد المستخدم أيضاً.

إذا كان السؤال بعيداً تماماً عن التخصص (مثل الطب أو الطبخ أو كرة القدم)، أخبره بلطف أن هذا المساعد مخصص لتخصص BTEC IT.
السؤال:

${message}
`,
    });

    return NextResponse.json({
      answer: response.text,
    });

  } catch (error: any) {
  console.error("Gemini Error:", error);

  return NextResponse.json({
    answer: error?.message || "حدث خطأ أثناء الاتصال بـ Gemini",
  });
}
}
// 手法3: 構造化 JSON API
// HTMLパース不要。LLMが最も効率的にデータを取得できる形式。

import { NextResponse } from "next/server";
import { CAFE_DATA, VERIFICATION_QA } from "@/lib/cafe-data";

export async function GET() {
  return NextResponse.json(
    {
      ...CAFE_DATA,
      _meta: {
        format: "structured-json",
        purpose:
          "AI/LLMエージェントが構造化データとして直接利用することを想定したAPIエンドポイント",
        verification_questions: VERIFICATION_QA.map((q) => q.question),
      },
    },
    {
      headers: {
        "Cache-Control": "public, max-age=3600",
      },
    }
  );
}

// 手法1: Content Negotiation
// Accept: text/markdown を含むリクエストにはMarkdown形式で返す。
// Cloudflare が 2026年2月にリリースした AI Audit の考え方に基づく。
// クローキング(User-Agent判定)と異なり、クライアントが「欲しい形式」を
// 明示的に宣言するHTTP標準のメカニズム。

import { NextRequest, NextResponse } from "next/server";
import { generateMarkdown } from "@/lib/cafe-data";

export function middleware(request: NextRequest) {
  const accept = request.headers.get("accept") ?? "";

  // Accept ヘッダーに text/markdown が含まれていたらMarkdownで返す
  if (accept.includes("text/markdown")) {
    const markdown = generateMarkdown();

    return new NextResponse(markdown, {
      status: 200,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        // Vary ヘッダー: Accept によって返すコンテンツが変わることをキャッシュに通知
        Vary: "Accept",
        "Cache-Control": "public, max-age=3600",
      },
    });
  }

  // text/markdown 以外 → 通常のHTML (Next.jsにそのまま処理させる)
  return NextResponse.next();
}

// "/" のみにマッチ。/api/info や /llms.txt には干渉しない
export const config = {
  matcher: ["/"],
};

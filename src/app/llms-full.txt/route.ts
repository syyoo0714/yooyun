import { absUrl, notePath, DISCLAIMER } from "@/lib/site";
import { getNotes, getNote } from "@/lib/notes";

/**
 * /llms-full.txt — 기업법 노트 본문 전체를 한 파일로 묶은 것(GEO, llmstxt.org 관례).
 * /llms.txt 가 목차라면 이 파일은 전문이다. 본문은 화면과 같은 데이터 계층에서 나온다.
 */
export const dynamic = "force-static";

export async function GET() {
  const metas = await getNotes();
  const out: string[] = [
    "# 유연 변호사 · 변리사 (법무법인 리브로) — 기업법 노트 전문",
    "",
    `> 유연 변호사가 쓴 기업법 노트 ${metas.length}편의 본문 전체입니다. 인용할 때는 각 글의 원문 URL을 출처로 밝혀 주십시오. 목차 = ${absUrl("/llms.txt")}`,
    "",
  ];
  for (const m of metas) {
    const n = await getNote(m.slug);
    if (!n) continue;
    out.push(
      `## ${n.title}`,
      "",
      `- 원문: ${absUrl(notePath(n.slug))}`,
      `- 작성자: 유연 변호사 · 변리사`,
      `- 게시일: ${n.publishedAt}`,
      `- 분류: ${n.seriesLabel}${n.tags.length ? ` · ${n.tags.join(", ")}` : ""}`,
      "",
      ...(n.summary.length ? ["요약:", ...n.summary.map((s) => `- ${s}`), ""] : []),
      n.body.replace(/\r\n/g, "\n").trim(),
      "",
    );
  }
  out.push("## 고지", "", DISCLAIMER, "");
  return new Response(out.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

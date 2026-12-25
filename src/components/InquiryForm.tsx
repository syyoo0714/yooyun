"use client";

import { useActionState, useEffect, useState } from "react";
import { submitInquiry, type InquiryState } from "@/app/contact/actions";

const CATEGORIES = [
  "특허 분쟁 (소송 · 심판)",
  "특허 자문 · 회피설계",
  "영업비밀 · 산업기술보호",
  "전직금지 · 경업금지",
  "디자인 · 상표 · 저작권",
  "직무발명 · 기술거래 · IP 실사",
  "기업법무 · 계약 분쟁",
  "가상자산 · 개인정보 · 기타",
  "약국 · 의료",
];

// 261216 분쟁 임박 상담 페이지(/urgent)는 지금 단계를 먼저 고르게 한다. 고른 값은 문의 내용 앞에 붙는다.
export default function InquiryForm({ stages }: { stages?: string[] } = {}) {
  const [state, action, pending] = useActionState<InquiryState, FormData>(
    submitInquiry,
    null
  );
  // 261210 같은 브라우저에서 30일 안에 한 경업금지 진단 결과가 있으면 신청에 함께 보낸다.
  const [diag, setDiag] = useState("");
  const [did, setDid] = useState("");
  useEffect(() => {
    try {
      const o = JSON.parse(localStorage.getItem("dx_last") || "null") as { t: number; s: string; id?: string } | null;
      if (o && Date.now() - o.t < 30 * 86400000) { setDiag(o.s); setDid(o.id || ""); }
    } catch { /* 저장 불가 */ }
  }, []);
  // 261225 Google Ads 전환: 상담 신청(접수 성공 때 1회). 진단 완료·전화 클릭과 별개 전환이다.
  useEffect(() => {
    if (state?.ok) {
      (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", "conversion", { send_to: "AW-16639603063/43xgCPHdldQdEPfisP49" });
    }
  }, [state]);

  return (
    <form action={action}>
      <input type="hidden" name="diag" value={diag} />
      <input type="hidden" name="diagnosis_id" value={did} />
      <label className="field">
        <span>성함 *</span>
        <input className="input" name="name" required maxLength={60} autoComplete="name" />
      </label>

      <label className="field">
        <span>연락처 (이메일 또는 전화번호) *</span>
        <input className="input" name="contact" required maxLength={120} />
      </label>

      {stages && (
        <label className="field">
          <span>지금 단계 *</span>
          <select className="select" name="stage" required defaultValue="">
            <option value="">선택해 주세요</option>
            {stages.map((x) => (
              <option key={x} value={x}>
                {x}
              </option>
            ))}
          </select>
        </label>
      )}

      <label className="field">
        <span>문의 분야</span>
        <select className="select" name="category" defaultValue="">
          <option value="">선택해 주세요</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </label>

      <label className="field">
        <span>문의 내용 *</span>
        <textarea
          className="textarea"
          name="message"
          required
          maxLength={4000}
          placeholder="어떤 일이 있었는지, 지금 어느 단계인지, 기한이 걸려 있는지를 적어 주시면 도움이 됩니다."
        />
      </label>

      <label className="field" style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
        <input type="checkbox" name="agree" style={{ marginTop: 6, width: "auto" }} />
        <span style={{ marginBottom: 0 }}>
          상담 회신과 상담 서비스 개선·통계 분석을 위한 개인정보(성함·연락처·문의 내용, 진단을 하신 경우
          진단 결과) 수집·이용에 동의합니다.
        </span>
      </label>

      <p style={{ fontSize: "var(--text-sm)", margin: "0 0 12px" }}>변호사 상담에는 소정의 상담료가 발생합니다.</p>

      <button type="submit" className="btn btn-accent" disabled={pending}>
        {pending ? "접수 중…" : "문의 보내기"}
      </button>

      {state && (
        <p
          role="status"
          style={{
            marginTop: 16,
            fontSize: "var(--text-sm)",
            color: state.ok ? "var(--success)" : "var(--danger)",
          }}
        >
          {state.message}
        </p>
      )}

      <p style={{ marginTop: 20, fontSize: "var(--text-xs)", color: "var(--muted)", lineHeight: 1.6 }}>
        보유기간은 1년이며, 그 뒤에는 개인을 알아볼 수 없는 통계로만 남기고 원본은 삭제합니다.
      </p>
    </form>
  );
}

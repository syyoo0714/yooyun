import { profile } from "@/data/profile";

/** 휴대전화 화면 하단 고정 상담 바(860px 이하에서만 보임). 전화 클릭은 ClickTracker 가 전환으로 잡는다. */
export default function MobileCta() {
  const c = profile.contact;
  return (
    <div className="mobile-cta no-print" role="region" aria-label="상담 바로가기">
      <a href={`tel:${c.tel}`} className="mobile-cta-tel">전화 {c.tel}</a>
      <a href={c.lawtalk} target="_blank" rel="noopener" className="mobile-cta-main">로톡 상담 예약</a>
    </div>
  );
}

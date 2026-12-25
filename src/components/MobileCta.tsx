import { profile } from "@/data/profile";

/** 휴대전화 화면 하단 고정 상담 바(860px 이하에서만 보임). 전화 클릭은 ClickTracker 가 전환으로 잡는다. */
export default function MobileCta({ urgent = false }: { urgent?: boolean }) {
  const c = profile.contact;
  // 261225 분쟁 임박 상담 화면(/urgent)에서는 로톡 예약 대신 카카오톡 상담으로 바로 잇는다.
  if (urgent)
    return (
      <div className="mobile-cta no-print" role="region" aria-label="상담 바로가기">
        <a href={`tel:${c.tel}`} className="mobile-cta-main">전화 {c.tel}</a>
        <a href="https://pf.kakao.com/_Vkdvn/chat" target="_blank" rel="noopener" className="mobile-cta-tel">카카오톡 상담</a>
      </div>
    );
  return (
    <div className="mobile-cta no-print" role="region" aria-label="상담 바로가기">
      <a href={`tel:${c.tel}`} className="mobile-cta-tel">전화 {c.tel}</a>
      <a href={c.lawtalk} target="_blank" rel="noopener" className="mobile-cta-main">로톡 상담 예약</a>
    </div>
  );
}

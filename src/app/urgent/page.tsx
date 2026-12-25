import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
import InquiryForm from "@/components/InquiryForm";
import Disclaimer from "@/components/Disclaimer";
import JsonLd from "@/components/JsonLd";
import { pageMeta, graph, webPageLd, breadcrumbLd } from "@/lib/seo";
import s from "./urgent.module.css";

// 261216 분쟁 임박 고객용 바로 상담 페이지 — 네이버·구글 분쟁 단계 키워드(가처분 답변서·내용증명·경고장)의 도착 페이지.
const DESC =
  "전직금지가처분 신청서·심문기일 통지서, 경업금지 위반 내용증명, 특허 침해 경고장을 받으셨다면 문서에 적힌 날짜부터 확인하시고 바로 상담을 신청해 주세요. 법무법인 리브로 유연 변호사 · 02-532-9824";

export const metadata: Metadata = {
  ...pageMeta({
    title: "전직금지가처분 신청서·경업금지 내용증명·특허 경고장을 받으셨다면",
    description: DESC,
    path: "/urgent",
  }),
  keywords: [
    "전직금지가처분 답변서", "전직금지가처분 심문", "전직금지가처분 이의", "경업금지 가처분", "경업금지 내용증명",
    "경업금지 소송", "경업금지 위약금", "특허 경고장", "특허 침해 경고장", "특허 침해 소송",
  ],
  robots: { index: true, follow: true },
};

const STAGES = [
  "전직금지·경업금지 가처분 신청서나 심문기일 통지서를 받음",
  "경업금지 위반 내용증명이나 위약금 청구를 받음",
  "특허 침해 경고장을 받음",
  "소장을 받음",
  "그 밖의 단계",
];

const CASES: { h: string; p: string; todo: string[] }[] = [
  {
    h: "전직금지·경업금지 가처분 신청서나 심문기일 통지서를 받으셨다면",
    p: "회사가 전직금지가처분을 신청하면 보통 몇 주 안에 심문 기일이 열리고, 그 자리에서 약정의 효력과 이직처에서 맡을 업무를 다투게 됩니다. 심문 전에 답변서와 자료를 내야 하므로 남은 날짜가 많지 않습니다.",
    todo: [
      "통지서에 적힌 심문 기일과 답변서 제출 기한을 확인해 두세요.",
      "서명한 약정서·서약서·근로계약서 사본을 모아 두세요.",
      "이직처와 맡을 업무가 무엇인지 적어 두세요.",
      "회사 자료를 개인 메일·저장매체에 옮긴 것이 있는지 정리해 두세요.",
    ],
  },
  {
    h: "경업금지 위반 내용증명이나 위약금 청구를 받으셨다면",
    p: "회사가 가처분이나 소송을 내기 전에 내용증명을 먼저 보내기도 합니다. 회신에 적은 내용은 이후 절차에서 그대로 증거로 제출될 수 있으므로, 회신을 보내기 전에 상담을 받아 보세요.",
    todo: [
      "내용증명에 적힌 요구 사항과 회신 기한을 확인해 두세요.",
      "약정서 사본과 퇴사 경위를 정리해 두세요.",
      "회신 문안은 보내기 전에 변호사와 함께 검토하세요.",
    ],
  },
  {
    h: "특허 침해 경고장을 받으셨다면",
    p: "경고장에 적힌 특허번호와 청구항을 제품과 하나씩 대조하는 것이 출발점입니다. 침해에 해당하지 않는다고 보면 소극적 권리범위확인심판이나 특허 무효심판으로 먼저 다툴 수 있습니다.",
    todo: [
      "경고장과 거기 적힌 특허번호를 보관해 두세요.",
      "제품의 구조·사양 자료와 출시일을 정리해 두세요.",
      "판매 중단이나 회신 여부는 상담 뒤에 정하세요.",
    ],
  },
];

export default function UrgentPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageLd({ type: "WebPage", name: "가처분·내용증명·경고장을 받으신 분 상담", path: "/urgent", description: DESC }),
          breadcrumbLd([{ name: "가처분·내용증명·경고장 상담", path: "/urgent" }])
        )}
      />
      <PageHero
        eyebrow="Urgent"
        title="가처분 신청서·내용증명·경고장을 받으셨나요"
        desc="기일과 기한이 적힌 문서를 받으셨다면 날짜부터 확인하시고 바로 상담을 신청해 주세요. 받으신 문서와 지금 단계를 적어 주시면 유연 변호사가 직접 보고 연락드립니다."
      />

      <section className="section">
        <div className="container">
          <div className={s.ctaTop}>
            <a className="btn btn-accent" href="tel:025329824">전화 상담 02-532-9824</a>
            <a className="btn btn-ghost" href="https://pf.kakao.com/_Vkdvn/chat" target="_blank" rel="noopener">카카오톡 상담</a>
            <a className="btn btn-ghost" href="#form">온라인 상담 신청</a>
          </div>

          {CASES.map((c) => (
            <div key={c.h} className={s.case}>
              <h2>{c.h}</h2>
              <p>{c.p}</p>
              <h3>지금 해 두실 일</h3>
              <ol>
                {c.todo.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ol>
            </div>
          ))}

          <p className={s.sub}>
            아직 문서를 받지 않으셨고 약정의 효력부터 알고 싶으시다면 <Link href="/diagnosis" className="more">전직금지·경업금지 자가진단 →</Link>
          </p>

          <div id="form" className={s.form}>
            <SectionHead title="상담 신청" />
            <InquiryForm stages={STAGES} />
          </div>

          <div style={{ marginTop: 32 }}>
            <Disclaimer />
          </div>
        </div>
      </section>
    </>
  );
}

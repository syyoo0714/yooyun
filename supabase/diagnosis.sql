-- ============================================================
-- 진단 결과(diagnosis_results) — 261210 대표변호사님 지시
-- 진단 1회 = 1행. 진단 기준 개선·통계 분석용으로 누적한다.
-- 보유기간 1년: 1년이 지난 행은 익명 통계로만 남기고 원본은 삭제한다(개인정보처리방침과 같은 문언).
-- Supabase SQL 편집기에서 한 번 실행한다(다시 실행해도 된다).
-- ============================================================

create table if not exists public.diagnosis_results (
  id uuid primary key,                                   -- 브라우저가 만든 진단 번호(상담 신청과 잇는 열쇠)
  created_at timestamptz not null default now(),
  visitor text check (char_length(visitor) <= 32),       -- Diagnosis.tsx vid()
  mode text check (mode in ('기본','정밀')),
  ix int,                                                -- 약정 효력 지수
  band text check (char_length(band) <= 40),
  answers jsonb not null,                                -- 문항 키 → 고른 값
  labels jsonb,                                          -- 문항 키 → 보기 문구
  clause text check (char_length(clause) <= 3000),       -- 직접 적은 약정 조항
  dest text check (char_length(dest) <= 1000),           -- 직접 적은 이직처·업무
  ref_host text check (char_length(ref_host) <= 120),
  utm_source text check (char_length(utm_source) <= 60),
  utm_medium text check (char_length(utm_medium) <= 60),
  utm_campaign text check (char_length(utm_campaign) <= 100),
  gclid boolean default false,                           -- 구글 광고 클릭으로 들어왔는지
  device text check (char_length(device) <= 10)
);
create index if not exists diagnosis_results_time_idx on public.diagnosis_results (created_at);

alter table public.diagnosis_results enable row level security;
drop policy if exists diagnosis_results_anon_insert on public.diagnosis_results;
create policy diagnosis_results_anon_insert on public.diagnosis_results
  for insert to anon, authenticated with check (true);
revoke select, update, delete on public.diagnosis_results from anon, authenticated;

-- 상담 신청과 진단을 잇는다.
alter table public.inquiries add column if not exists diagnosis_id uuid;

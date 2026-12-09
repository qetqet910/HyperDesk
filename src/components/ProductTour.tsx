import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { useT, type Key } from "@/lib/i18n";

/** localStorage 표시 — 없으면 첫 실행(첫 멀티뷰 방문)으로 보고 투어를 한 번 돌린다. */
export const TOURED_KEY = "hd_onboarded";
export const TOURED_MV_KEY = "hd_onboarded_mv";

type Placement = "right" | "left" | "bottom" | "top" | "center";
export interface Step { target?: string; placement: Placement; title: Key; body: Key; extra?: boolean }

// target = 실제 화면 요소의 data-tour 값. 못 찾으면 가운데에 띄운다.
export const APP_STEPS: Step[] = [
  { placement: "center", title: "tour.1.title", body: "tour.1.body" },
  { target: "nav-multiview", placement: "right", title: "tour.2.title", body: "tour.2.body" },
  { target: "nav-vms", placement: "right", title: "tour.3.title", body: "tour.3.body" },
  { target: "nav-remote", placement: "right", title: "tour.4.title", body: "tour.4.body" },
  { target: "vm-cluster", placement: "top", title: "tour.5.title", body: "tour.5.body" },
  { target: "search", placement: "bottom", title: "tour.6.title", body: "tour.6.body" },
  { placement: "center", title: "tour.7.title", body: "tour.7.body", extra: true },
];

// 멀티뷰 첫 방문: 보이는 슬롯의 헤더바(SwallowSlot)와 오른쪽 세션 목록(MultiView).
export const MULTIVIEW_STEPS: Step[] = [
  { target: "slot-pill", placement: "bottom", title: "tour.mv.1.title", body: "tour.mv.1.body" },
  { target: "slot-name", placement: "bottom", title: "tour.mv.2.title", body: "tour.mv.2.body" },
  { target: "slot-immersive", placement: "bottom", title: "tour.mv.3.title", body: "tour.mv.3.body" },
  { target: "slot-fullscreen", placement: "bottom", title: "tour.mv.4.title", body: "tour.mv.4.body" },
  { target: "slot-close", placement: "bottom", title: "tour.mv.5.title", body: "tour.mv.5.body" },
  { target: "rail", placement: "left", title: "tour.mv.6.title", body: "tour.mv.6.body" },
  { target: "slot-empty", placement: "center", title: "tour.mv.7.title", body: "tour.mv.7.body" },
];

const KEYS: [string, Key][] = [
  ["Alt + 1 ~ 4", "tour.key.switch"],
  ["F11", "tour.key.full"],
  ["Esc", "tour.key.esc"],
  ["✕", "tour.key.close"],
  ["Ctrl + K", "tour.key.search"],
];

const GAP = 14;   // 대상과 말풍선 사이
const PAD = 6;    // 스포트라이트 여백
const EDGE = 12;  // 화면 가장자리 여백

type Box = { top: number; left: number; width: number; height: number };

/** 말풍선 위치 — 지정한 쪽에 자리가 없으면 반대쪽, 그래도 없으면 가운데. 화면 밖으로 안 나가게 맞춘다. */
export function placeCard(target: Box | null, placement: Placement, card: { w: number; h: number }, vw: number, vh: number) {
  const center = { top: (vh - card.h) / 2, left: (vw - card.w) / 2 };
  if (!target || placement === "center") return center;
  const clampX = (x: number) => Math.min(Math.max(x, EDGE), vw - card.w - EDGE);
  const clampY = (y: number) => Math.min(Math.max(y, EDGE), vh - card.h - EDGE);
  const right = target.left + target.width + GAP;
  const below = target.top + target.height + GAP;
  const above = target.top - GAP - card.h;
  if (placement === "right" && right + card.w <= vw - EDGE) return { top: clampY(target.top), left: right };
  const left = target.left - GAP - card.w;
  if (placement === "left" && left >= EDGE) return { top: clampY(target.top), left };
  if (placement === "top" && above >= EDGE) return { top: above, left: clampX(target.left) };
  if (below + card.h <= vh - EDGE) return { top: below, left: clampX(target.left + target.width - card.w) };
  if (above >= EDGE) return { top: above, left: clampX(target.left) };
  return center;
}

/** Notia의 DashboardTour와 같은 흐름: 실제 화면 요소를 차례로 비추고 말풍선으로 설명한다. */
export function ProductTour({ steps, onClose, onFinish, finishLabel = "tour.done" }: {
  steps: Step[]; onClose: () => void; onFinish?: () => void; finishLabel?: Key;
}) {
  const t = useT();
  const [index, setIndex] = useState(0);
  const [hole, setHole] = useState<Box | null>(null);
  const [pos, setPos] = useState({ top: -9999, left: -9999 });
  const cardRef = useRef<HTMLDivElement>(null);
  const step = steps[index];
  const last = index === steps.length - 1;

  const measure = useCallback(() => {
    // 슬롯 4개가 다 마운트돼 있다 — 숨은 슬롯(display:none)은 크기가 0이라 건너뛰고 보이는 것을 쓴다.
    const r = step.target
      ? [...document.querySelectorAll<HTMLElement>(`[data-tour="${step.target}"]`)].map(e => e.getBoundingClientRect()).find(b => b.width > 0)
      : undefined;
    const box = r && r.width > 0 ? { top: r.top - PAD, left: r.left - PAD, width: r.width + PAD * 2, height: r.height + PAD * 2 } : null;
    setHole(box);
    const c = cardRef.current;
    if (c) setPos(placeCard(box, box ? step.placement : "center", { w: c.offsetWidth, h: c.offsetHeight }, window.innerWidth, window.innerHeight));
  }, [step]);

  useLayoutEffect(() => {
    document.querySelector(`[data-tour="${step.target}"]`)?.scrollIntoView({ block: "nearest" });
    measure();
    // 페이지를 막 바꾼 직후엔(멀티뷰는 지연 로드) 대상이 아직 없을 수 있다 — 잠깐 다시 잰다.
    const ids = [150, 400, 900].map(ms => setTimeout(measure, ms));
    return () => ids.forEach(clearTimeout);
  }, [measure, step.target]);

  useEffect(() => {
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const next = useCallback(() => {
    if (last) { onFinish?.(); onClose(); } else setIndex(i => i + 1);
  }, [last, onFinish, onClose]);
  const back = useCallback(() => setIndex(i => Math.max(0, i - 1)), []);

  // capture + 전파 차단: App 전역 Esc·멀티뷰 Esc(전체화면 해제)가 같이 돌지 않게(ConfirmModal과 같은 방식).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const map: Record<string, () => void> = { Escape: onClose, ArrowRight: next, Enter: next, ArrowLeft: back };
      const fn = map[e.key];
      if (!fn) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      fn();
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [onClose, next, back]);

  let extra: ReactNode = null;
  if (step.extra) {
    extra = (
      <dl className="tour-keys">
        {KEYS.map(([k, d]) => (
          <div key={k}><dt><kbd className="settings-kbd">{k}</kbd></dt><dd>{t(d)}</dd></div>
        ))}
      </dl>
    );
  }

  return createPortal(
    <div className="tour-layer">
      {/* 클릭 차단 + 어둡게. 대상이 있으면 구멍의 그림자가 어둡게 칠한다. */}
      <div className={`tour-dim ${hole ? "" : "tour-dim--full"}`} />
      {hole && <div className="tour-hole" style={hole} />}
      <motion.div
        key={index}
        ref={cardRef}
        className="tour-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tour-title"
        style={pos}
        initial={{ opacity: 0, y: 8, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      >
        <div className="tour-card__progress">{t("tour.progress", { n: index + 1, total: steps.length })}</div>
        <h4 id="tour-title" className="tour-card__title">{t(step.title)}</h4>
        <p className="tour-card__body">{t(step.body)}</p>
        {extra}
        <div className="tour-card__actions">
          {!last ? <button className="hd-btn hd-btn--small tour-card__skip" onClick={onClose}>{t("tour.skip")}</button> : <span />}
          <div style={{ display: "flex", gap: "8px" }}>
            {index > 0 && <button className="hd-btn hd-btn--small" onClick={back}>{t("tour.back")}</button>}
            <button className="hd-btn hd-btn--small hd-btn--primary" autoFocus onClick={next}>
              {last ? t(finishLabel) : t("tour.next")}
            </button>
          </div>
        </div>
      </motion.div>
    </div>,
    document.body,
  );
}

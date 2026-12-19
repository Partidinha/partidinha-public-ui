"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  CheckCheck,
  Clapperboard,
  Film,
  Lock,
  MessageCircle,
  Play,
  RefreshCw,
  Trophy,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { getDictionary } from "@/lib/i18n";

type FeaturesCopy = ReturnType<typeof getDictionary>["features"];

const CLIP_IMAGES = [
  "/images/features/clip-1.webp",
  "/images/features/clip-2.webp",
  "/images/features/clip-3.webp",
] as const;

/**
 * Shared art-directed stage surface framing each pillar's product composition.
 */
function StageSurface({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative rounded-[28px] sm:rounded-[32px] p-4 sm:p-6 lg:p-7 border border-sky-200/75 bg-gradient-to-br from-[#F2F8FF] via-white to-[#E2F2FE]/70 shadow-[0_24px_60px_-20px_rgba(11,25,38,0.10),0_1px_0_0_rgba(255,255,255,0.95)_inset] overflow-hidden",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern-light [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_85%)] opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-sky-400/15 blur-3xl"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/**
 * Pillar 01 — WhatsApp group list + live admin check-in sync.
 */
export const WhatsAppListStage: React.FC<{
  copy: FeaturesCopy["mockups"]["whatsapp"];
}> = ({ copy }) => {
  return (
    <StageSurface>
      <div className="space-y-3.5">
        {/* WhatsApp group conversation window */}
        <div className="rounded-2xl overflow-hidden border border-slate-200/90 shadow-[0_18px_40px_-15px_rgba(15,23,42,0.16)] bg-[#EFEAE2]">
          {/* Header */}
          <div className="bg-[#075E54] px-4 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                aria-hidden="true"
                className="w-9 h-9 rounded-full bg-emerald-400/20 border border-white/20 flex items-center justify-center text-base shrink-0"
              >
                ⚽
              </div>
              <div className="min-w-0 leading-tight">
                <div className="text-white text-sm font-bold truncate">
                  {copy.groupName}
                </div>
                <div className="text-emerald-100/85 text-[11px] flex items-center gap-1.5 truncate mt-0.5">
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse shrink-0"
                  />
                  <span className="truncate">{copy.statusOnline}</span>
                </div>
              </div>
            </div>
            <span className="bg-white/15 text-emerald-50 text-[10px] font-bold px-2.5 py-1 rounded-full border border-white/15 shrink-0">
              WhatsApp
            </span>
          </div>

          {/* Chat body */}
          <div className="p-3.5 sm:p-4 space-y-2.5">
            {/* Bot announcement + live list */}
            <div className="max-w-[92%] bg-white rounded-2xl rounded-tl-sm p-3.5 shadow-xs border border-black/5">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
                <span className="text-[11px] font-extrabold text-sky-600">
                  {copy.botReplyName}
                </span>
                <span className="bg-amber-500/15 text-amber-700 border border-amber-500/25 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {copy.slotsBadge}
                </span>
              </div>
              <p className="text-xs sm:text-[13px] font-bold text-slate-900 mt-2">
                {copy.announcementTitle}
              </p>
              <p className="text-[11px] font-semibold text-slate-500 mt-1.5">
                {copy.listHeader}
              </p>
              <ul className="mt-1.5 grid grid-cols-1 sm:grid-cols-3 gap-1.5 text-xs text-slate-800 font-medium">
                {copy.players.map((p, idx) => (
                  <li
                    key={idx}
                    className="bg-slate-50 border border-slate-200/70 rounded-lg px-2 py-1 truncate"
                  >
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                <span className="italic">{copy.moreCount}</span>
                <span>19:42</span>
              </div>
            </div>

            {/* Player command */}
            <div className="flex justify-end">
              <div className="bg-[#D9FDD3] rounded-2xl rounded-tr-sm px-3.5 py-2 shadow-xs border border-emerald-300/40 max-w-[82%]">
                <div className="text-[10px] font-bold text-emerald-800">
                  {copy.userAuthor}
                </div>
                <div className="flex items-end gap-2">
                  <code className="text-xs sm:text-[13px] font-mono font-bold text-slate-900">
                    {copy.userCmd}
                  </code>
                  <span className="text-[10px] text-slate-500 inline-flex items-center gap-0.5 shrink-0">
                    19:43
                    <CheckCheck
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-sky-500"
                    />
                  </span>
                </div>
              </div>
            </div>

            {/* Instant bot confirmation */}
            <div className="max-w-[92%] bg-white rounded-2xl rounded-tl-sm p-3 shadow-xs border border-black/5 border-l-[3px] border-l-emerald-500">
              <div className="text-[11px] font-extrabold text-sky-600">
                {copy.botReplyName}
              </div>
              <p className="text-xs sm:text-[13px] font-bold text-slate-900 mt-0.5">
                {copy.botConfirmed}
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                {copy.botWaitlistNote}
              </p>
            </div>
          </div>
        </div>

        {/* Synced dark app check-in companion bar */}
        <div className="rounded-2xl bg-[#0F141C] text-white px-4 py-3.5 border border-sky-400/30 shadow-[0_18px_38px_-12px_rgba(11,25,38,0.45)] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#0DA6F2]/15 border border-[#0DA6F2]/35 flex items-center justify-center text-[#38BDF8] shrink-0">
              <RefreshCw aria-hidden="true" className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-sky-300 uppercase tracking-wider truncate">
                {copy.syncChipLabel}
              </div>
              <div className="text-xs sm:text-sm font-bold text-white truncate">
                {copy.syncChipValue}
              </div>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="hidden sm:flex items-center -space-x-2 shrink-0"
          >
            {["G", "T", "R", "M"].map((letter, idx) => (
              <span
                key={idx}
                className="w-7 h-7 rounded-full bg-slate-800 border-2 border-[#0F141C] flex items-center justify-center text-[10px] font-bold text-sky-200"
              >
                {letter}
              </span>
            ))}
            <span className="w-7 h-7 rounded-full bg-[#0DA6F2] border-2 border-[#0F141C] flex items-center justify-center text-[10px] font-extrabold text-white">
              +16
            </span>
          </div>
        </div>
      </div>
    </StageSurface>
  );
};

/**
 * Pillar 02 — Group Payments ledger + interactive group/DM reminder channel + auto-block proof.
 */
export const PaymentsControlStage: React.FC<{
  copy: FeaturesCopy["mockups"]["payments"];
}> = ({ copy }) => {
  const [channel, setChannel] = useState<"private" | "group">("private");

  return (
    <StageSurface>
      <div className="space-y-3.5">
        {/* Main dark app payments panel (faithful to GroupPaymentsPage + ChargeChannelSheet) */}
        <div className="rounded-2xl bg-[#0F141C] text-white p-4 sm:p-5 border border-white/10 shadow-[0_22px_50px_-15px_rgba(11,25,38,0.48)]">
          {/* Header */}
          <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-white/10">
            <span className="text-sm sm:text-base font-bold text-white">
              {copy.headerTitle}
            </span>
            <span className="text-[11px] font-semibold text-white/75 bg-white/[0.06] border border-white/10 px-3 py-1 rounded-full">
              {copy.monthLabel}
            </span>
          </div>

          {/* Collected vs Pending summary */}
          <div className="mt-3.5 rounded-xl bg-white/[0.04] border border-white/[0.08] p-3.5">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <div className="text-[11px] text-white/55 font-medium">
                  {copy.receivedLabel}
                </div>
                <div className="text-lg sm:text-xl font-extrabold font-mono text-emerald-400 mt-0.5 tabular-nums">
                  {copy.receivedValue}
                </div>
              </div>
              <div className="text-right">
                <div className="text-[11px] text-white/55 font-medium">
                  {copy.pendingLabel}
                </div>
                <div className="text-lg sm:text-xl font-extrabold font-mono text-rose-400 mt-0.5 tabular-nums">
                  {copy.pendingValue}
                </div>
              </div>
            </div>
            <div
              aria-hidden="true"
              className="mt-2.5 h-1.5 w-full rounded-full bg-rose-500/30 overflow-hidden"
            >
              <div className="h-full w-[84%] rounded-full bg-emerald-400" />
            </div>
          </div>

          {/* Interactive ChargeChannelSheet switcher */}
          <div className="mt-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] p-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-white/60">
                {copy.whereToChargeLabel}
              </span>
              <div
                role="tablist"
                aria-label={copy.whereToChargeLabel}
                className="grid grid-cols-2 gap-1.5 bg-black/35 p-1 rounded-lg border border-white/10"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={channel === "private"}
                  onClick={() => setChannel("private")}
                  className={cn(
                    "inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-semibold transition cursor-pointer",
                    channel === "private"
                      ? "bg-[#0DA6F2]/20 text-[#38BDF8] border border-[#0DA6F2]/50 shadow-xs"
                      : "text-white/65 hover:text-white border border-transparent"
                  )}
                >
                  <MessageCircle aria-hidden="true" className="w-3.5 h-3.5" />
                  <span>{copy.channelPrivate}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={channel === "group"}
                  onClick={() => setChannel("group")}
                  className={cn(
                    "inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-semibold transition cursor-pointer",
                    channel === "group"
                      ? "bg-[#0DA6F2]/20 text-[#38BDF8] border border-[#0DA6F2]/50 shadow-xs"
                      : "text-white/65 hover:text-white border border-transparent"
                  )}
                >
                  <Users aria-hidden="true" className="w-3.5 h-3.5" />
                  <span>{copy.channelGroup}</span>
                </button>
              </div>
            </div>
            <p className="mt-2 text-[11px] text-white/55 leading-relaxed">
              {channel === "private"
                ? copy.channelHintPrivate
                : copy.channelHintGroup}
            </p>
          </div>

          {/* Member & Guest ledger rows */}
          <div className="mt-3.5">
            <div className="text-[10px] font-bold uppercase tracking-wider text-white/45 mb-1.5">
              {copy.membersHeader}
            </div>
            <div className="divide-y divide-white/[0.07]">
              {copy.rows.map((row, idx) => {
                const isPaid = row.status === "paid";
                const isReminded = idx === 2;
                return (
                  <div
                    key={idx}
                    className="py-2 flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        aria-hidden="true"
                        className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold text-white/80 shrink-0"
                      >
                        {row.initial}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-[13px] font-semibold text-white truncate">
                          {row.name}
                        </div>
                        <div className="text-[10px] text-white/45 truncate">
                          {row.role}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs font-mono font-semibold text-white/80 tabular-nums">
                        {row.amount}
                      </span>
                      <span
                        className={cn(
                          "text-[10px] font-semibold px-2 py-0.5 rounded-full border",
                          isPaid
                            ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                            : isReminded
                            ? "bg-amber-500/15 text-amber-300 border-amber-500/30"
                            : "bg-rose-500/15 text-rose-400 border-rose-500/30"
                        )}
                      >
                        {row.badge}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Companion WhatsApp auto-block proof card */}
        <div className="rounded-2xl bg-white p-3.5 sm:p-4 border border-rose-200/90 shadow-[0_16px_36px_-12px_rgba(15,23,42,0.12)]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-rose-600">
              <Lock aria-hidden="true" className="w-3.5 h-3.5" />
              {copy.blockCardBot}
            </span>
            <code className="text-[11px] font-mono font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md">
              {copy.blockCardCmd}
            </code>
          </div>
          <p className="mt-2 text-xs sm:text-[13px] text-slate-800 font-medium bg-rose-50/75 border border-rose-200/70 rounded-xl px-3 py-2 leading-snug">
            {copy.blockCardReply}
          </p>
        </div>
      </div>
    </StageSurface>
  );
};

/**
 * Pillar 03 — Match card with play-linked video buttons + GameVideos player highlight cuts & ranking.
 */
export const GameDayVideosStage: React.FC<{
  copy: FeaturesCopy["mockups"]["gameday"];
}> = ({ copy }) => {
  const [activeTab, setActiveTab] = useState<"highlights" | "mine" | "ranking">(
    "highlights"
  );
  const [selectedClip, setSelectedClip] = useState<number>(0);

  return (
    <StageSurface>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4 items-stretch">
        {/* Left Card: MatchCard with [▶ 0:28] play buttons linked to each goal */}
        <div className="rounded-2xl bg-[#0F141C] text-white p-4 border border-white/10 shadow-[0_20px_45px_-15px_rgba(11,25,38,0.45)] flex flex-col justify-between">
          <div>
            {/* Match header */}
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
              <span className="text-xs font-semibold text-white/65">
                {copy.matchHeader}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#0DA6F2]/40 bg-[#0DA6F2]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#38BDF8]">
                <Clapperboard aria-hidden="true" className="w-3 h-3" />
                {copy.clipsCountBadge}
              </span>
            </div>

            {/* Scoreboard */}
            <div className="py-3.5 border-b border-white/10 space-y-2.5">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-full bg-[#0DA6F2] shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-bold text-white truncate">
                    {copy.teamAName}
                  </div>
                  <div className="text-[11px] text-white/50 truncate">
                    {copy.teamAScorers}
                  </div>
                </div>
                <span className="text-2xl font-extrabold text-white tabular-nums">
                  {copy.teamAScore}
                </span>
              </div>

              <div className="flex items-center gap-2.5 opacity-75">
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-full bg-[#22C55E] shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium text-white/85 truncate">
                    {copy.teamBName}
                  </div>
                  <div className="text-[11px] text-white/50 truncate">
                    {copy.teamBScorers}
                  </div>
                </div>
                <span className="text-2xl font-bold text-white/85 tabular-nums">
                  {copy.teamBScore}
                </span>
              </div>
            </div>

            {/* Play-linked match events timeline */}
            <div className="pt-3">
              <div className="text-[10px] font-bold uppercase tracking-wider text-white/45 mb-2">
                {copy.timelineLabel}
              </div>
              <ul className="space-y-2">
                {copy.events.map((ev, idx) => {
                  const isActive =
                    selectedClip === idx && activeTab !== "ranking";
                  return (
                    <li
                      key={idx}
                      className="flex items-center justify-between gap-2"
                    >
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span
                          aria-hidden="true"
                          className={cn(
                            "w-2 h-2 rounded-full shrink-0",
                            ev.team === "A" ? "bg-[#0DA6F2]" : "bg-[#22C55E]"
                          )}
                        />
                        <span className="text-[11px] font-mono text-white/45 w-5 shrink-0">
                          {ev.minute}
                        </span>
                        <span className="text-xs text-white/90 truncate">
                          ⚽ {ev.text}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedClip(idx);
                          if (activeTab === "ranking") {
                            setActiveTab("highlights");
                          }
                        }}
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-extrabold transition shrink-0 cursor-pointer",
                          isActive
                            ? "bg-[#38BDF8] text-slate-950 ring-2 ring-sky-300/60"
                            : "bg-[#0DA6F2] hover:bg-[#38BDF8] text-white"
                        )}
                      >
                        <Play
                          aria-hidden="true"
                          className="w-2.5 h-2.5 fill-current"
                        />
                        <span className="font-mono">{ev.duration}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Full match clips button */}
          <button
            type="button"
            onClick={() => setActiveTab("highlights")}
            className="mt-4 w-full rounded-xl bg-[#0DA6F2] hover:bg-sky-400 text-white text-xs font-bold py-2.5 px-3 flex items-center justify-center gap-1.5 transition cursor-pointer shadow-sm"
          >
            <Play aria-hidden="true" className="w-3.5 h-3.5 fill-current" />
            <span>{copy.watchMatchCta}</span>
          </button>
        </div>

        {/* Right Card: GameVideos (HighlightHero + 9:14 player cuts + Ranking tab) */}
        <div className="rounded-2xl bg-[#0F141C] text-white p-4 border border-sky-400/30 shadow-[0_22px_50px_-15px_rgba(11,25,38,0.5)] flex flex-col justify-between">
          <div>
            {/* Filter chips (faithful to GameVideos/index.tsx) */}
            <div
              role="tablist"
              aria-label={copy.videosTabTitle}
              className="flex flex-wrap gap-1.5 pb-3 border-b border-white/10"
            >
              {(["highlights", "mine", "ranking"] as const).map((tabKey) => {
                const active = activeTab === tabKey;
                return (
                  <button
                    key={tabKey}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tabKey)}
                    className={cn(
                      "rounded-lg border px-2.5 py-1 text-[11px] transition cursor-pointer",
                      active
                        ? "border-[#0DA6F2] bg-[#0DA6F2]/20 font-bold text-[#38BDF8]"
                        : "border-white/10 bg-white/[0.04] text-white/65 hover:text-white"
                    )}
                  >
                    {copy.filters[tabKey]}
                  </button>
                );
              })}
            </div>

            {activeTab !== "ranking" ? (
              <div className="pt-3 space-y-3.5">
                {/* HighlightHero card (faithful to HighlightHero.tsx) */}
                <div className="flex items-stretch gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
                  <div className="relative aspect-[9/14] w-16 shrink-0 overflow-hidden rounded-lg border border-white/15 bg-slate-900">
                    <Image
                      src={CLIP_IMAGES[selectedClip] ?? CLIP_IMAGES[0]}
                      alt=""
                      width={270}
                      height={420}
                      sizes="72px"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="space-y-0.5">
                      <p className="text-[9px] font-extrabold tracking-wider text-[#38BDF8] uppercase">
                        {copy.heroTag}
                      </p>
                      <p className="text-sm font-extrabold text-white truncate">
                        {copy.heroTitle}
                      </p>
                      <p className="text-[11px] text-white/60 leading-snug line-clamp-2">
                        {copy.heroMeta}
                      </p>
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#0DA6F2] px-2.5 py-1 text-[11px] font-bold text-white">
                        <Play
                          aria-hidden="true"
                          className="w-3 h-3 fill-current"
                        />
                        {copy.heroWatch}
                      </span>
                      <span className="text-[11px] font-mono text-white/45">
                        {copy.heroDuration}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 9:14 player highlight cuts row (faithful to VideoRow + VideoThumb.tsx) */}
                <div>
                  <div className="flex items-baseline justify-between gap-2 mb-2">
                    <span className="text-xs font-bold text-white">
                      {activeTab === "mine"
                        ? copy.mineRowTitle
                        : copy.clipsRowTitle}
                    </span>
                    <span className="text-[10px] text-white/45 inline-flex items-center gap-1">
                      <Film aria-hidden="true" className="w-3 h-3" />
                      {copy.clipsRowCount}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {copy.playerClips.map((clip, idx) => {
                      const isSelected =
                        activeTab === "mine" ? idx === 0 : selectedClip === idx;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setSelectedClip(idx)}
                          className="text-left group transition cursor-pointer"
                        >
                          <div
                            className={cn(
                              "relative aspect-[9/14] overflow-hidden rounded-lg border border-white/10 border-b-[3px] bg-slate-900 transition",
                              isSelected && "ring-2 ring-[#38BDF8]"
                            )}
                            style={{ borderBottomColor: clip.color }}
                          >
                            <Image
                              src={CLIP_IMAGES[idx]}
                              alt=""
                              width={270}
                              height={420}
                              sizes="100px"
                              className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <span className="absolute top-1.5 right-1.5 rounded bg-black/70 px-1.5 py-0.5 text-[9px] font-mono font-bold text-white backdrop-blur-xs">
                              {clip.duration}
                            </span>
                          </div>
                          <p className="mt-1.5 truncate text-[11px] font-semibold leading-tight text-white/95">
                            {clip.player}
                          </p>
                          <p className="truncate text-[10px] leading-tight text-white/45">
                            {clip.sub}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              /* Ranking podium view */
              <div className="pt-3.5 space-y-2.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
                  <Trophy aria-hidden="true" className="w-4 h-4" />
                  <span>{copy.filters.ranking}</span>
                </div>
                <div className="space-y-2">
                  {copy.rankingRows.map((row, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2.5 flex items-center justify-between gap-2"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={cn(
                            "w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-extrabold shrink-0",
                            idx === 0
                              ? "bg-amber-400 text-slate-950"
                              : idx === 1
                              ? "bg-slate-300 text-slate-950"
                              : "bg-amber-700 text-white"
                          )}
                        >
                          {row.pos}
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-white truncate">
                            {row.name}
                          </div>
                          <div className="text-[10px] text-white/50 truncate">
                            {row.stats}
                          </div>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#0DA6F2]/15 text-[#38BDF8] border border-[#0DA6F2]/30 shrink-0">
                        {row.badge}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </StageSurface>
  );
};

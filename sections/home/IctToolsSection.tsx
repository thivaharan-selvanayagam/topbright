"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type Base = 2 | 8 | 10 | 16;
type GateType = "AND" | "OR" | "NOT" | "NAND" | "NOR" | "XOR";

const BASE_META: { base: Base; label: string; placeholder: string; regex: RegExp; hint: string }[] = [
  { base: 10, label: "Decimal (10)", placeholder: "e.g. 218", regex: /^[0-9]+$/, hint: "Digits 0–9" },
  { base: 2, label: "Binary (2)", placeholder: "e.g. 11011010", regex: /^[01]+$/, hint: "Digits 0 and 1 only" },
  { base: 8, label: "Octal (8)", placeholder: "e.g. 332", regex: /^[0-7]+$/, hint: "Digits 0–7 only" },
  { base: 16, label: "Hex (16)", placeholder: "e.g. DA", regex: /^[0-9a-fA-F]+$/, hint: "0–9 and A–F" },
];

const GATES: Record<
  GateType,
  { expr: string; rule: string; singleInput?: boolean; eval: (a: number, b: number) => number }
> = {
  AND: {
    expr: "Q = A · B",
    rule: "Outputs 1 only when BOTH inputs A and B are 1.",
    eval: (a, b) => (a === 1 && b === 1 ? 1 : 0),
  },
  OR: {
    expr: "Q = A + B",
    rule: "Outputs 1 when AT LEAST ONE input (A or B) is 1.",
    eval: (a, b) => (a === 1 || b === 1 ? 1 : 0),
  },
  NOT: {
    expr: "Q = A'",
    rule: "Inverts the input: 0 becomes 1, and 1 becomes 0.",
    singleInput: true,
    eval: (a) => (a === 1 ? 0 : 1),
  },
  NAND: {
    expr: "Q = (A · B)'",
    rule: "Universal gate: outputs 0 ONLY when both inputs are 1.",
    eval: (a, b) => (a === 1 && b === 1 ? 0 : 1),
  },
  NOR: {
    expr: "Q = (A + B)'",
    rule: "Universal gate: outputs 1 ONLY when both inputs are 0.",
    eval: (a, b) => (a === 0 && b === 0 ? 1 : 0),
  },
  XOR: {
    expr: "Q = A ⊕ B",
    rule: "Outputs 1 when inputs A and B are DIFFERENT.",
    eval: (a, b) => (a !== b ? 1 : 0),
  },
};

export default function IctToolsSection({ standalone = false }: { standalone?: boolean }) {
  const [activeTab, setActiveTab] = useState<"converter" | "gates">("converter");

  // Number System Converter state
  const [inputBase, setInputBase] = useState<Base>(10);
  const [rawInput, setRawInput] = useState("218");
  const [copiedBase, setCopiedBase] = useState<Base | null>(null);

  // Logic Gate Simulator state
  const [gate, setGate] = useState<GateType>("AND");
  const [inputA, setInputA] = useState<0 | 1>(1);
  const [inputB, setInputB] = useState<0 | 1>(0);

  const conversion = useMemo(() => {
    const trimmed = rawInput.trim();
    if (!trimmed) return { valid: false, error: "Enter a number to convert." };

    const meta = BASE_META.find((b) => b.base === inputBase)!;
    if (!meta.regex.test(trimmed)) {
      return { valid: false, error: `Invalid ${meta.label} value. Allowed: ${meta.hint}.` };
    }

    const dec = parseInt(trimmed, inputBase);
    if (!Number.isSafeInteger(dec) || dec < 0 || dec > 1048576) {
      return { valid: false, error: "Please enter a value between 0 and 1,048,576." };
    }

    // Build repeated division by 2 steps (capped at 16 steps for clean UI)
    const steps: { dividend: number; quotient: number; remainder: number }[] = [];
    let cur = dec;
    if (cur === 0) {
      steps.push({ dividend: 0, quotient: 0, remainder: 0 });
    } else {
      while (cur > 0 && steps.length < 20) {
        steps.push({
          dividend: cur,
          quotient: Math.floor(cur / 2),
          remainder: cur % 2,
        });
        cur = Math.floor(cur / 2);
      }
    }

    return {
      valid: true,
      dec,
      bin: dec.toString(2),
      oct: dec.toString(8),
      hex: dec.toString(16).toUpperCase(),
      steps,
    };
  }, [rawInput, inputBase]);

  const currentGate = GATES[gate];
  const gateOutput = currentGate.eval(inputA, inputB);

  const truthRows = currentGate.singleInput
    ? [
        { a: 0, b: null, out: currentGate.eval(0, 0) },
        { a: 1, b: null, out: currentGate.eval(1, 0) },
      ]
    : [
        { a: 0, b: 0, out: currentGate.eval(0, 0) },
        { a: 0, b: 1, out: currentGate.eval(0, 1) },
        { a: 1, b: 0, out: currentGate.eval(1, 0) },
        { a: 1, b: 1, out: currentGate.eval(1, 1) },
      ];

  function copyValue(base: Base, val: string) {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(val);
      setCopiedBase(base);
      setTimeout(() => setCopiedBase(null), 1500);
    }
  }

  return (
    <section
      className={`relative overflow-hidden bg-slate-950 text-white ${
        standalone ? "py-14" : "py-24 border-b border-slate-800"
      }`}
    >
      {/* Ambient Glows */}
      <div className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-[#8a00c2]/15 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 bottom-1/4 h-80 w-80 rounded-full bg-[#f0822b]/15 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        {/* Header Row */}
        {!standalone && (
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-purple-800 bg-purple-950 px-3.5 py-1 text-xs font-mono font-bold tracking-widest text-[#d880ff] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#f0822b] animate-ping" />
                Free Interactive ICT Lab
              </span>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white uppercase">
                Practice ICT Tools{" "}
                <span className="bg-gradient-to-r from-[#8a00c2] to-[#f0822b] bg-clip-text text-transparent">
                  Live On-Site.
                </span>
              </h2>
              <p className="mt-3 max-w-xl text-sm text-slate-300">
                Try our free O/L &amp; A/L exam tools — convert number systems with step-by-step division working or test logic gates live.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/downloads"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-xs sm:text-sm font-bold text-white transition hover:bg-white/10"
              >
                Browse Past Papers →
              </Link>
              <Link
                href="/tools"
                className="inline-flex items-center gap-2 rounded-xl bg-[#8a00c2] px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-lg shadow-[#8a00c2]/30 transition hover:bg-[#7200a3]"
              >
                Open Full Lab
              </Link>
            </div>
          </div>
        )}

        {/* Tool Tabs */}
        <div className="flex flex-wrap gap-3 mb-8">
          <button
            type="button"
            onClick={() => setActiveTab("converter")}
            className={`rounded-2xl border px-5 py-3 text-xs sm:text-sm font-bold transition-all ${
              activeTab === "converter"
                ? "border-[#8a00c2] bg-[#8a00c2] text-white shadow-lg shadow-[#8a00c2]/30"
                : "border-white/10 bg-slate-900/80 text-slate-300 hover:border-white/25 hover:text-white"
            }`}
          >
            01 · Number System Converter (Bin / Oct / Dec / Hex)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("gates")}
            className={`rounded-2xl border px-5 py-3 text-xs sm:text-sm font-bold transition-all ${
              activeTab === "gates"
                ? "border-[#f0822b] bg-[#f0822b] text-slate-950 shadow-lg shadow-[#f0822b]/25"
                : "border-white/10 bg-slate-900/80 text-slate-300 hover:border-white/25 hover:text-white"
            }`}
          >
            02 · Logic Gate Simulator &amp; Truth Table
          </button>
        </div>

        {/* TAB 1: NUMBER SYSTEM CONVERTER */}
        {activeTab === "converter" && (
          <div className="grid gap-8 lg:grid-cols-12 items-start">
            {/* Left: Input + 4 Base Cards */}
            <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-slate-900/90 p-6 sm:p-8 shadow-2xl space-y-6">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#f0822b]">
                  Select Input Base
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {BASE_META.map((b) => (
                    <button
                      key={b.base}
                      type="button"
                      onClick={() => {
                        setInputBase(b.base);
                        if (conversion.valid) {
                          const nextVal =
                            b.base === 10
                              ? String(conversion.dec)
                              : b.base === 2
                              ? conversion.bin!
                              : b.base === 8
                              ? conversion.oct!
                              : conversion.hex!;
                          setRawInput(nextVal);
                        } else {
                          setRawInput("");
                        }
                      }}
                      className={`rounded-xl px-3.5 py-2 font-mono text-xs font-bold transition ${
                        inputBase === b.base
                          ? "bg-[#8a00c2] text-white"
                          : "border border-white/10 bg-slate-950 text-slate-300 hover:text-white"
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  Enter Value
                </label>
                <input
                  type="text"
                  value={rawInput}
                  onChange={(e) => setRawInput(e.target.value.toUpperCase())}
                  placeholder={BASE_META.find((b) => b.base === inputBase)?.placeholder}
                  className="w-full rounded-xl border border-white/15 bg-slate-950 px-4 py-3.5 font-mono text-lg font-bold text-white placeholder-slate-600 outline-none focus:border-[#8a00c2] focus:ring-1 focus:ring-[#8a00c2]"
                />
                {!conversion.valid && (
                  <p className="mt-2 text-xs font-semibold text-rose-400">
                    ⚠️ {conversion.error}
                  </p>
                )}
              </div>

              {/* 4 Output Cards */}
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { base: 2 as Base, name: "Binary (Base 2)", value: conversion.valid ? conversion.bin : "—" },
                  { base: 8 as Base, name: "Octal (Base 8)", value: conversion.valid ? conversion.oct : "—" },
                  { base: 10 as Base, name: "Decimal (Base 10)", value: conversion.valid ? String(conversion.dec) : "—" },
                  { base: 16 as Base, name: "Hexadecimal (Base 16)", value: conversion.valid ? conversion.hex : "—" },
                ].map((out) => (
                  <div
                    key={out.base}
                    className="rounded-2xl border border-white/10 bg-slate-950/90 p-4 flex flex-col justify-between gap-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        {out.name}
                      </span>
                      {conversion.valid && out.value && (
                        <button
                          type="button"
                          onClick={() => copyValue(out.base, out.value!)}
                          className="font-mono text-[10px] font-bold text-[#f0822b] hover:underline"
                        >
                          {copiedBase === out.base ? "Copied!" : "Copy"}
                        </button>
                      )}
                    </div>
                    <p className="font-mono text-lg sm:text-xl font-extrabold text-white break-all">
                      {out.value}
                      {conversion.valid && (
                        <sub className="ml-0.5 text-xs text-purple-300">{out.base}</sub>
                      )}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Step-by-Step Division Working Table */}
            <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-slate-900/90 p-6 sm:p-7 shadow-2xl">
              <div className="border-b border-white/10 pb-4 mb-4">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                  Exam Method Working
                </span>
                <h3 className="mt-1 font-display text-lg font-bold text-white">
                  Decimal → Binary (Division by 2)
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Read remainders from bottom to top to get the binary answer.
                </p>
              </div>

              {conversion.valid && conversion.steps ? (
                <div className="overflow-x-auto rounded-xl border border-white/10 bg-slate-950">
                  <table className="w-full text-left font-mono text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 bg-white/5 text-[#f0822b]">
                        <th scope="col" className="py-2.5 px-3">Division</th>
                        <th scope="col" className="py-2.5 px-3">Quotient</th>
                        <th scope="col" className="py-2.5 px-3 text-right">Remainder</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-slate-300">
                      {conversion.steps.map((s, idx) => (
                        <tr key={idx}>
                          <td className="py-2 px-3">{s.dividend} ÷ 2</td>
                          <td className="py-2 px-3 text-slate-400">{s.quotient}</td>
                          <td className="py-2 px-3 text-right font-extrabold text-emerald-400">
                            {s.remainder}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-xs text-slate-400 font-mono py-6 text-center">
                  Enter a valid number to see step-by-step working.
                </p>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: LOGIC GATE SIMULATOR */}
        {activeTab === "gates" && (
          <div className="grid gap-8 lg:grid-cols-12 items-start">
            {/* Left: Gate Selector & Interactive Switches */}
            <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-slate-900/90 p-6 sm:p-8 shadow-2xl space-y-6">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#f0822b]">
                  Choose Logic Gate
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {(Object.keys(GATES) as GateType[]).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGate(g)}
                      className={`rounded-xl px-4 py-2 font-mono text-xs font-extrabold transition ${
                        gate === g
                          ? "bg-[#f0822b] text-slate-950 shadow-md"
                          : "border border-white/10 bg-slate-950 text-slate-300 hover:text-white"
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              {/* Interactive Input/Output Playground */}
              <div className="rounded-2xl border border-white/10 bg-slate-950 p-6 grid gap-6 sm:grid-cols-3 items-center text-center">
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => setInputA((v) => (v === 1 ? 0 : 1))}
                    className={`w-full rounded-xl border px-4 py-3 font-mono text-sm font-extrabold transition ${
                      inputA === 1
                        ? "border-emerald-500 bg-emerald-500/20 text-emerald-300"
                        : "border-white/15 bg-slate-900 text-slate-400"
                    }`}
                  >
                    Input A = {inputA}
                  </button>

                  {!currentGate.singleInput && (
                    <button
                      type="button"
                      onClick={() => setInputB((v) => (v === 1 ? 0 : 1))}
                      className={`w-full rounded-xl border px-4 py-3 font-mono text-sm font-extrabold transition ${
                        inputB === 1
                          ? "border-emerald-500 bg-emerald-500/20 text-emerald-300"
                          : "border-white/15 bg-slate-900 text-slate-400"
                      }`}
                    >
                      Input B = {inputB}
                    </button>
                  )}
                </div>

                <div className="flex flex-col items-center justify-center">
                  <div className="rounded-2xl border border-[#8a00c2]/60 bg-[#8a00c2]/20 px-6 py-4">
                    <span className="block font-display text-xl font-black text-white">{gate}</span>
                    <span className="block font-mono text-[11px] text-purple-200 mt-1">
                      {currentGate.expr}
                    </span>
                  </div>
                </div>

                <div>
                  <div
                    className={`rounded-2xl border p-5 transition-all ${
                      gateOutput === 1
                        ? "border-emerald-400 bg-emerald-500/20 shadow-lg shadow-emerald-500/20"
                        : "border-rose-500/40 bg-rose-950/30"
                    }`}
                  >
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-300">
                      Output Q
                    </span>
                    <span
                      className={`mt-1 block font-mono text-4xl font-black ${
                        gateOutput === 1 ? "text-emerald-300" : "text-rose-300"
                      }`}
                    >
                      {gateOutput}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                <strong className="text-white">Rule:</strong> {currentGate.rule}
              </p>
            </div>

            {/* Right: Truth Table */}
            <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-slate-900/90 p-6 sm:p-7 shadow-2xl">
              <div className="border-b border-white/10 pb-4 mb-4">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#f0822b]">
                  Live Truth Table
                </span>
                <h3 className="mt-1 font-display text-lg font-bold text-white">
                  {gate} Gate ({currentGate.expr})
                </h3>
              </div>

              <div className="overflow-x-auto rounded-xl border border-white/10 bg-slate-950">
                <table className="w-full text-center font-mono text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/5 text-[#f0822b] text-xs uppercase">
                      <th scope="col" className="py-3 px-4">Input A</th>
                      {!currentGate.singleInput && (
                        <th scope="col" className="py-3 px-4">Input B</th>
                      )}
                      <th scope="col" className="py-3 px-4">Output Q</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {truthRows.map((r, i) => {
                      const isActive =
                        r.a === inputA && (currentGate.singleInput || r.b === inputB);
                      return (
                        <tr
                          key={i}
                          className={
                            isActive
                              ? "bg-[#8a00c2]/30 text-white font-extrabold"
                              : "text-slate-300"
                          }
                        >
                          <td className="py-3 px-4">{r.a}</td>
                          {!currentGate.singleInput && (
                            <td className="py-3 px-4">{r.b}</td>
                          )}
                          <td
                            className={`py-3 px-4 font-extrabold ${
                              r.out === 1 ? "text-emerald-400" : "text-rose-400"
                            }`}
                          >
                            {r.out}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

"use client";

import { useMemo, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

/* ============================================================================
   1. INTERACTIVE SQL QUERY EXPLORER (GRADE 11 O/L & GRADE 12 A/L)
   ============================================================================ */
type StudentRow = {
  StudentID: string;
  FullName: string;
  Grade: number;
  Medium: "Tamil" | "English";
  Marks: number;
};

const SAMPLE_STUDENTS: StudentRow[] = [
  { StudentID: "ICT001", FullName: "Aarav K.", Grade: 11, Medium: "Tamil", Marks: 88 },
  { StudentID: "ICT002", FullName: "Fathima N.", Grade: 12, Medium: "English", Marks: 92 },
  { StudentID: "ICT003", FullName: "Kavishan S.", Grade: 11, Medium: "Tamil", Marks: 64 },
  { StudentID: "ICT004", FullName: "Dilani R.", Grade: 12, Medium: "Tamil", Marks: 79 },
  { StudentID: "ICT005", FullName: "Tharun M.", Grade: 11, Medium: "English", Marks: 47 },
  { StudentID: "ICT006", FullName: "Nithusha P.", Grade: 12, Medium: "English", Marks: 85 },
];

type SqlPreset = {
  id: string;
  title: string;
  tag: string;
  sql: string;
  explanation: string;
  columns: string[];
  run: () => Record<string, string | number>[];
};

const SQL_PRESETS: SqlPreset[] = [
  {
    id: "all",
    title: "Select All Records",
    tag: "SELECT *",
    sql: "SELECT * FROM Student;",
    explanation: "Retrieves every column and every row from the Student table.",
    columns: ["StudentID", "FullName", "Grade", "Medium", "Marks"],
    run: () => SAMPLE_STUDENTS,
  },
  {
    id: "where",
    title: "Filter High Scorers (A Grade)",
    tag: "WHERE",
    sql: "SELECT FullName, Grade, Marks\nFROM Student\nWHERE Marks >= 75\nORDER BY Marks DESC;",
    explanation: "Filters students with Marks >= 75 and sorts them from highest to lowest using ORDER BY DESC.",
    columns: ["FullName", "Grade", "Marks"],
    run: () =>
      SAMPLE_STUDENTS.filter((s) => s.Marks >= 75)
        .sort((a, b) => b.Marks - a.Marks)
        .map(({ FullName, Grade, Marks }) => ({ FullName, Grade, Marks })),
  },
  {
    id: "and",
    title: "Multiple Conditions (Grade 11 Tamil)",
    tag: "WHERE ... AND",
    sql: "SELECT StudentID, FullName, Marks\nFROM Student\nWHERE Grade = 11 AND Medium = 'Tamil';",
    explanation: "Both conditions must be TRUE for a row to appear in the result.",
    columns: ["StudentID", "FullName", "Marks"],
    run: () =>
      SAMPLE_STUDENTS.filter((s) => s.Grade === 11 && s.Medium === "Tamil").map(
        ({ StudentID, FullName, Marks }) => ({ StudentID, FullName, Marks })
      ),
  },
  {
    id: "groupby",
    title: "Count & Average per Grade",
    tag: "GROUP BY / AVG",
    sql: "SELECT Grade, COUNT(*) AS TotalStudents, ROUND(AVG(Marks), 1) AS AvgMarks\nFROM Student\nGROUP BY Grade;",
    explanation: "Groups rows by Grade and computes aggregate COUNT(*) and AVG(Marks) for each group.",
    columns: ["Grade", "TotalStudents", "AvgMarks"],
    run: () => {
      const grades = [11, 12];
      return grades.map((g) => {
        const rows = SAMPLE_STUDENTS.filter((s) => s.Grade === g);
        const avg = rows.reduce((a, b) => a + b.Marks, 0) / rows.length;
        return { Grade: g, TotalStudents: rows.length, AvgMarks: Number(avg.toFixed(1)) };
      });
    },
  },
  {
    id: "like",
    title: "Pattern Matching (Starts with 'K' or 'N')",
    tag: "LIKE",
    sql: "SELECT StudentID, FullName, Marks\nFROM Student\nWHERE FullName LIKE 'K%' OR FullName LIKE 'N%';",
    explanation: "The '%' wildcard matches any sequence of characters after the starting letter.",
    columns: ["StudentID", "FullName", "Marks"],
    run: () =>
      SAMPLE_STUDENTS.filter(
        (s) => s.FullName.startsWith("K") || s.FullName.startsWith("N")
      ).map(({ StudentID, FullName, Marks }) => ({ StudentID, FullName, Marks })),
  },
];

export function SqlQueryExplorer() {
  const { isTamil } = useLanguage();
  const [selectedId, setSelectedId] = useState<string>(SQL_PRESETS[1].id);
  const preset = SQL_PRESETS.find((p) => p.id === selectedId) || SQL_PRESETS[0];
  const rows = useMemo(() => preset.run(), [preset]);

  return (
    <div className="grid gap-8 lg:grid-cols-12 items-start">
      {/* Left: Query Selector + SQL Code */}
      <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-slate-900/90 p-6 sm:p-7 shadow-2xl space-y-5">
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-400">
            {isTamil ? "தரவுத்தளம் & SQL ஆய்வகம் · தரம் 11–13" : "RDBMS & SQL Lab · Grades 11–13"}
          </span>
          <h3 className="mt-1 font-display text-xl font-bold text-white">
            {isTamil ? "ஊடாடும் SQL வினவல் ஆய்வகம்" : "Interactive SQL Query Explorer"}
          </h3>
          <p className="mt-1 text-sm text-slate-300">
            {isTamil ? (
              <>
                <code className="text-cyan-300">Student</code> அட்டவணையில் நேரடியாக இயக்கக் கீழுள்ள பரீட்சை வினவலைத் தெரிவு செய்க.
              </>
            ) : (
              <>
                Click an exam query below to run it live against the <code className="text-cyan-300">Student</code> table.
              </>
            )}
          </p>
        </div>

        <div className="space-y-2">
          {SQL_PRESETS.map((p) => {
            const active = p.id === preset.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedId(p.id)}
                className={`w-full flex items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left text-xs sm:text-sm font-bold transition ${
                  active
                    ? "border-cyan-400 bg-cyan-400/15 text-white"
                    : "border-white/10 bg-slate-950/70 text-slate-300 hover:border-white/25 hover:text-white"
                }`}
              >
                <span>{p.title}</span>
                <span className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-[10px] text-cyan-300 shrink-0">
                  {p.tag}
                </span>
              </button>
            );
          })}
        </div>

        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
            {isTamil ? "SQL கட்டளை (Statement)" : "SQL Statement"}
          </span>
          <pre className="overflow-x-auto rounded-xl border border-white/10 bg-slate-950 p-4 font-mono text-xs sm:text-sm text-emerald-300 leading-relaxed">
            <code>{preset.sql}</code>
          </pre>
          <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
            <strong className="text-white">{isTamil ? "விளக்கம்:" : "How it works:"}</strong> {preset.explanation}
          </p>
        </div>
      </div>

      {/* Right: Live Result Table */}
      <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-slate-900/90 p-6 sm:p-7 shadow-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-400">
              {isTamil ? "வினவல் வெளியீடு" : "Query Output"}
            </span>
            <h4 className="mt-0.5 font-display text-lg font-bold text-white">
              {isTamil
                ? `முடிவு அட்டவணை (${rows.length} பதிவுகள்)`
                : `Result Set (${rows.length} ${rows.length === 1 ? "row" : "rows"})`}
            </h4>
          </div>
          <span className="rounded-lg bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 font-mono text-xs font-bold text-emerald-300">
            Table: Student
          </span>
        </div>

        <div className="overflow-x-auto rounded-xl border border-white/10 bg-slate-950">
          <table className="w-full text-left font-mono text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-white/5 text-[#f0822b]">
                {preset.columns.map((col) => (
                  <th key={col} scope="col" className="py-3 px-4 whitespace-nowrap">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-200">
              {rows.map((row, idx) => (
                <tr key={idx} className="hover:bg-white/[0.03]">
                  {preset.columns.map((col) => (
                    <td key={col} className="py-3 px-4 whitespace-nowrap">
                      {row[col]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   2. IPv4 SUBNETTING & CLASS CALCULATOR (G.C.E. A/L · GRADES 12–13)
   ============================================================================ */
function ipToInt(octets: number[]): number {
  return (
    ((octets[0] << 24) >>> 0) +
    ((octets[1] << 16) >>> 0) +
    ((octets[2] << 8) >>> 0) +
    (octets[3] >>> 0)
  );
}

function intToIp(num: number): string {
  return [
    (num >>> 24) & 255,
    (num >>> 16) & 255,
    (num >>> 8) & 255,
    num & 255,
  ].join(".");
}

export function IpSubnetCalculator() {
  const { isTamil } = useLanguage();
  const [ipInput, setIpInput] = useState("192.168.10.25");
  const [cidr, setCidr] = useState(26);

  const calc = useMemo(() => {
    const parts = ipInput.trim().split(".");
    if (parts.length !== 4) return { valid: false, error: "Enter a valid IPv4 address (e.g. 192.168.10.25)." };

    const octets = parts.map((p) => (/^\d+$/.test(p) ? Number(p) : -1));
    if (octets.some((o) => o < 0 || o > 255)) {
      return { valid: false, error: "Each octet must be a number between 0 and 255." };
    }

    const first = octets[0];
    let ipClass = "Class C";
    if (first >= 1 && first <= 126) ipClass = "Class A";
    else if (first === 127) ipClass = "Loopback (127.x.x.x)";
    else if (first >= 128 && first <= 191) ipClass = "Class B";
    else if (first >= 192 && first <= 223) ipClass = "Class C";
    else if (first >= 224 && first <= 239) ipClass = "Class D (Multicast)";
    else ipClass = "Class E / Reserved";

    const ipInt = ipToInt(octets);
    const maskInt = cidr === 0 ? 0 : (0xffffffff << (32 - cidr)) >>> 0;
    const networkInt = (ipInt & maskInt) >>> 0;
    const broadcastInt = (networkInt | (~maskInt >>> 0)) >>> 0;

    const hostBits = 32 - cidr;
    const totalAddresses = Math.pow(2, hostBits);
    const usableHosts = hostBits >= 2 ? totalAddresses - 2 : 0;

    return {
      valid: true,
      ipClass,
      subnetMask: intToIp(maskInt),
      networkId: intToIp(networkInt),
      broadcast: intToIp(broadcastInt),
      firstHost: hostBits >= 2 ? intToIp(networkInt + 1) : "N/A",
      lastHost: hostBits >= 2 ? intToIp(broadcastInt - 1) : "N/A",
      hostBits,
      usableHosts,
    };
  }, [ipInput, cidr]);

  return (
    <div className="grid gap-8 lg:grid-cols-12 items-start">
      {/* Left: Inputs */}
      <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-slate-900/90 p-6 sm:p-7 shadow-2xl space-y-6">
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-amber-400">
            {isTamil ? "A/L வலையமைப்பு · தரம் 12–13" : "A/L Networking Core · Grades 12–13"}
          </span>
          <h3 className="mt-1 font-display text-xl font-bold text-white">
            {isTamil ? "IPv4 உபவலை கணிப்பான் (Subnet Calculator)" : "IPv4 Subnetting Calculator"}
          </h3>
          <p className="mt-1 text-sm text-slate-300">
            {isTamil
              ? "A/L வினாத்தாள் II பயிற்சிக்காக IPv4 முகவரி மற்றும் CIDR முன்னொட்டை உள்ளிட்டு Network ID, Broadcast ID மற்றும் Host எண்ணிக்கையைக் காண்க."
              : "Enter an IPv4 address and CIDR prefix to check Network ID, Broadcast ID, and usable hosts for A/L Paper II."}
          </p>
        </div>

        <div>
          <label className="block font-mono text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
            {isTamil ? "IPv4 முகவரி (Address)" : "IPv4 Address"}
          </label>
          <input
            type="text"
            value={ipInput}
            onChange={(e) => setIpInput(e.target.value)}
            placeholder="192.168.10.25"
            className="w-full rounded-xl border border-white/15 bg-slate-950 px-4 py-3 font-mono text-base font-bold text-white outline-none focus:border-amber-400"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-400">
              CIDR Prefix Length
            </label>
            <span className="rounded-lg bg-amber-400/15 border border-amber-400/30 px-2.5 py-0.5 font-mono text-xs font-extrabold text-amber-300">
              /{cidr}
            </span>
          </div>
          <input
            type="range"
            min={8}
            max={30}
            value={cidr}
            onChange={(e) => setCidr(Number(e.target.value))}
            className="w-full accent-[#f0822b]"
          />
          <div className="mt-2 flex flex-wrap gap-2">
            {[8, 16, 24, 25, 26, 27, 28, 30].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setCidr(p)}
                className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-bold transition ${
                  cidr === p
                    ? "bg-[#f0822b] text-slate-950"
                    : "border border-white/10 bg-slate-950 text-slate-300 hover:text-white"
                }`}
              >
                /{p}
              </button>
            ))}
          </div>
        </div>

        {!calc.valid && (
          <p className="text-xs font-semibold text-rose-400">⚠️ {calc.error}</p>
        )}
      </div>

      {/* Right: Subnet Breakdown Table */}
      <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-slate-900/90 p-6 sm:p-7 shadow-2xl space-y-5">
        <div className="border-b border-white/10 pb-4 flex items-center justify-between">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-400">
              Instant Subnet Breakdown
            </span>
            <h4 className="mt-0.5 font-display text-lg font-bold text-white">
              {calc.valid ? `${ipInput.trim()} /${cidr}` : "Waiting for valid IPv4"}
            </h4>
          </div>
          {calc.valid && (
            <span className="rounded-lg bg-[#8a00c2]/20 border border-[#8a00c2]/40 px-3 py-1 font-mono text-xs font-bold text-purple-200">
              {calc.ipClass}
            </span>
          )}
        </div>

        {calc.valid ? (
          <div className="overflow-x-auto rounded-xl border border-white/10 bg-slate-950">
            <table className="w-full text-left font-mono text-xs sm:text-sm border-collapse">
              <tbody className="divide-y divide-white/5">
                <tr>
                  <th scope="row" className="py-3 px-4 text-slate-400 font-semibold w-48">Subnet Mask</th>
                  <td className="py-3 px-4 text-white font-bold">{calc.subnetMask}</td>
                </tr>
                <tr>
                  <th scope="row" className="py-3 px-4 text-slate-400 font-semibold">Network ID</th>
                  <td className="py-3 px-4 text-emerald-400 font-extrabold">{calc.networkId}</td>
                </tr>
                <tr>
                  <th scope="row" className="py-3 px-4 text-slate-400 font-semibold">Broadcast Address</th>
                  <td className="py-3 px-4 text-[#f0822b] font-extrabold">{calc.broadcast}</td>
                </tr>
                <tr>
                  <th scope="row" className="py-3 px-4 text-slate-400 font-semibold">Usable Host Range</th>
                  <td className="py-3 px-4 text-purple-300 font-bold">
                    {calc.firstHost} – {calc.lastHost}
                  </td>
                </tr>
                <tr>
                  <th scope="row" className="py-3 px-4 text-slate-400 font-semibold">Usable Hosts Formula</th>
                  <td className="py-3 px-4 text-white font-bold">
                    2<sup>{calc.hostBits}</sup> − 2 ={" "}
                    <span className="text-emerald-400">{calc.usableHosts?.toLocaleString()} hosts</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        ) : (
          <p className="py-8 text-center font-mono text-xs text-slate-400">
            Enter a valid IPv4 address (e.g. 192.168.10.25) to calculate subnet details.
          </p>
        )}
      </div>
    </div>
  );
}

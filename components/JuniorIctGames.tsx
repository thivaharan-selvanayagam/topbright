"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

function pickRandom<T>(bank: T[], count: number): T[] {
  const copy = [...bank];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(count, copy.length));
}

const CATEGORY_TAMIL: Record<DeviceCategory, string> = {
  Input: "உள்ளீடு (Input)",
  Output: "வெளியீடு (Output)",
  Storage: "சேமிப்பு (Storage)",
  Processing: "செயலாக்கம் (CPU/GPU)",
  Networking: "வலையமைப்பு (Network)",
};

/* ============================================================================
   1. HARDWARE DEVICE SORTER (30-DEVICE BANK · 12 RANDOM PER ROUND)
   ============================================================================ */
type DeviceCategory = "Input" | "Output" | "Storage" | "Processing" | "Networking";

type DeviceCard = {
  name: string;
  nameTa: string;
  icon: string;
  category: DeviceCategory;
  reason: string;
  reasonTa: string;
};

const DEVICE_CATEGORIES: DeviceCategory[] = [
  "Input",
  "Output",
  "Storage",
  "Processing",
  "Networking",
];

const DEVICE_BANK: DeviceCard[] = [
  {
    name: "Barcode Reader",
    nameTa: "பட்டைக்குறி வாசிப்பான் (Barcode Reader)",
    icon: "🏷️",
    category: "Input",
    reason: "Scans printed product barcodes and sends the data into the computer.",
    reasonTa: "பொருட்களில் அச்சிடப்பட்ட பட்டைக்குறிகளை (Barcodes) வருடித் தரவைக் கணினிக்குள் அனுப்புகிறது.",
  },
  {
    name: "Central Processing Unit (CPU)",
    nameTa: "மையச் செயலாக்க அலகு (CPU)",
    icon: "🧠",
    category: "Processing",
    reason: "Executes instructions using the ALU (Arithmetic Logic Unit — does math & logic) and CU (Control Unit — directs the computer).",
    reasonTa: "ALU (எண்கணித தர்க்க அலகு — கணிதம் & ஒப்பீடுகளைச் செய்யும்) மற்றும் CU (கட்டுப்பாட்டு அலகு — கணினியை வழிநடத்தும்) மூலம் கட்டளைகளை இயக்குகிறது.",
  },
  {
    name: "Plotter",
    nameTa: "வரைவி (Plotter)",
    icon: "📐",
    category: "Output",
    reason: "Prints large, high-precision architectural plans and engineering drawings on paper.",
    reasonTa: "பெரிய அளவிலான கட்டட வரைபடங்கள் மற்றும் பொறியியல் படங்களைத் துல்லியமாகத் தாளில் அச்சிடுகிறது.",
  },
  {
    name: "Wi-Fi Router",
    nameTa: "வழிப்படுத்தி (Wi-Fi Router)",
    icon: "📡",
    category: "Networking",
    reason: "Connects devices to the internet and routes data packets between networks.",
    reasonTa: "சாதனங்களை இணையத்துடன் இணைத்து வலையமைப்புகளுக்கிடையில் தரவுப் பொதிகளை வழிப்படுத்துகிறது.",
  },
  {
    name: "Solid State Drive (SSD)",
    nameTa: "திட நிலை இயக்கி (SSD)",
    icon: "💾",
    category: "Storage",
    reason: "Fast non-volatile secondary storage (non-volatile means it keeps your files safe even after power is turned off).",
    reasonTa: "வேகமான அழியாத் துணைத் தேக்ககம் (Non-volatile என்பது மின்சாரம் அணைந்த பின்னரும் கோப்புகளைப் பாதுகாப்பாக வைத்திருக்கும் என்பதாகும்).",
  },
  {
    name: "OMR (Optical Mark Reader)",
    nameTa: "ஒளியியல் குறி வாசிப்பான் (OMR)",
    icon: "📝",
    category: "Input",
    reason: "Reads shaded pencil marks on MCQ exam answer sheets into the computer.",
    reasonTa: "பல்விடைப் பரீட்சை விடைத்தாள்களில் நிழற்றப்பட்ட பென்சில் குறிகளைக் கணினிக்குள் வாசிக்கிறது.",
  },
  {
    name: "Graphics Processing Unit (GPU)",
    nameTa: "வரைகலை செயலாக்க அலகு (GPU)",
    icon: "🎮",
    category: "Processing",
    reason: "Specialized processor that rapidly computes images, video rendering, and 3D graphics.",
    reasonTa: "படங்கள், வீடியோ மற்றும் முப்பரிமாண (3D) வரைகலைகளை வேகமாகச் செயலாக்கும் விசேட செயலி.",
  },
  {
    name: "Network Switch",
    nameTa: "வலையமைப்பு ஆளி (Network Switch)",
    icon: "🔀",
    category: "Networking",
    reason: "Connects multiple computers in a LAN using MAC addresses (a MAC address is a unique hardware ID built into every network device).",
    reasonTa: "MAC முகவரிகள் மூலம் LAN வலையமைப்பில் பல கணினிகளை இணைக்கிறது (MAC முகவரி என்பது ஒவ்வொரு வலையமைப்புச் சாதனத்திற்கும் உள்ள தனித்துவமான வன்பொருள் அடையாளம் ஆகும்).",
  },
  {
    name: "Multimedia Projector",
    nameTa: "பல்லூடக எறிவி (Multimedia Projector)",
    icon: "📽️",
    category: "Output",
    reason: "Projects visual images and slides from the computer onto a large screen.",
    reasonTa: "கணினியிலுள்ள படங்களையும் வில்லைகளையும் (Slides) பெரிய திரையில் காண்பிக்கிறது.",
  },
  {
    name: "USB Flash Drive (Pen Drive)",
    nameTa: "USB பளிச்சீட்டு இயக்கி (Pen Drive)",
    icon: "🔌",
    category: "Storage",
    reason: "Portable flash memory device used to store and transfer files between computers.",
    reasonTa: "கணினிகளுக்கிடையில் கோப்புகளைச் சேமித்துப் பரிமாறப் பயன்படும் கையடக்கத் தேக்கச் சாதனம்.",
  },
  {
    name: "Microphone",
    nameTa: "ஒலிவாங்கி (Microphone)",
    icon: "🎙️",
    category: "Input",
    reason: "Captures voice or sound waves and inputs them as digital audio.",
    reasonTa: "குரல் அல்லது ஒலி அலைகளைப் பிடித்து இலக்கமுறை ஒலியாகக் கணினிக்குள் உள்ளிடுகிறது.",
  },
  {
    name: "DVD / Blu-ray Disc",
    nameTa: "DVD / Blu-ray வட்டு",
    icon: "💿",
    category: "Storage",
    reason: "Optical secondary storage medium that saves data using laser technology.",
    reasonTa: "லேசர் தொழில்நுட்பத்தைப் பயன்படுத்தித் தரவைச் சேமிக்கும் ஒளியியல் துணைத் தேக்க ஊடகம்.",
  },
  {
    name: "Keyboard",
    nameTa: "விசைப்பலகை (Keyboard)",
    icon: "⌨️",
    category: "Input",
    reason: "Allows the user to type text, numbers, and commands into the computer.",
    reasonTa: "எழுத்துகள், எண்கள் மற்றும் கட்டளைகளைக் கணினிக்குள் தட்டச்சு செய்யப் பயன்படுகிறது.",
  },
  {
    name: "Computer Mouse",
    nameTa: "சுட்டி (Mouse)",
    icon: "🖱️",
    category: "Input",
    reason: "Pointing input device used to move the cursor, click icons, and select items.",
    reasonTa: "சுட்டியை நகர்த்தவும், படவுருக்களைக் கிளிக் செய்யவும் பயன்படும் சுட்டிக்காட்டும் உள்ளீட்டுச் சாதனம்.",
  },
  {
    name: "Flatbed Scanner",
    nameTa: "வருடி (Scanner)",
    icon: "📄",
    category: "Input",
    reason: "Converts printed pages or photos into digital images inside the computer.",
    reasonTa: "அச்சிடப்பட்ட ஆவணங்கள் அல்லது புகைப்படங்களை இலக்கமுறைப் படங்களாகக் கணினிக்குள் மாற்றுகிறது.",
  },
  {
    name: "Webcam",
    nameTa: "இணையக் கமரா (Webcam)",
    icon: "📷",
    category: "Input",
    reason: "Captures live video and photos to input into online classes or video calls.",
    reasonTa: "நேரலை வீடியோ மற்றும் புகைப்படங்களைப் பிடித்து இணைய வகுப்புகளுக்கு உள்ளிடுகிறது.",
  },
  {
    name: "MICR (Magnetic Ink Character Reader)",
    nameTa: "காந்த மை எழுத்து வாசிப்பான் (MICR)",
    icon: "🏦",
    category: "Input",
    reason: "Used in banks to rapidly read special magnetic ink numbers printed on cheques.",
    reasonTa: "வங்கிகளில் காசோலைகளில் அச்சிடப்பட்ட காந்த மை எண்களை வேகமாக வாசிக்கப் பயன்படுகிறது.",
  },
  {
    name: "Joystick / Gamepad",
    nameTa: "இயக்கப்பிடி (Joystick)",
    icon: "🕹️",
    category: "Input",
    reason: "Sends directional control signals into the computer for games and simulations.",
    reasonTa: "விளையாட்டுகள் மற்றும் உருவகப்படுத்தல்களுக்குத் திசைக் கட்டுப்பாட்டு உள்ளீடுகளை அனுப்புகிறது.",
  },
  {
    name: "LED Monitor",
    nameTa: "திரை (LED Monitor)",
    icon: "🖥️",
    category: "Output",
    reason: "Displays soft-copy visual output (text, images, and videos) to the user.",
    reasonTa: "உரை, படங்கள் மற்றும் வீடியோக்களை மென்பிரதி (Soft-copy) வெளியீடாகத் திரையில் காட்டுகிறது.",
  },
  {
    name: "Laser Printer",
    nameTa: "லேசர் அச்சுப்பொறி (Laser Printer)",
    icon: "🖨️",
    category: "Output",
    reason: "Produces fast, crisp hard-copy text and graphics on paper using toner.",
    reasonTa: "டோனர் மூலம் தாளில் வேகமாகவும் தெளிவாகவும் வன்பிரதி (Hard-copy) வெளியீட்டை அச்சிடுகிறது.",
  },
  {
    name: "Speakers / Headphones",
    nameTa: "ஒலிபெருக்கி (Speakers)",
    icon: "🔊",
    category: "Output",
    reason: "Converts digital audio signals from the computer into sound you can hear.",
    reasonTa: "கணினியின் இலக்கமுறை ஒலிச் சமிக்ஞைகளை நாம் கேட்கக்கூடிய ஒலியாக வெளிப்படுத்துகிறது.",
  },
  {
    name: "Dot Matrix Printer",
    nameTa: "புள்ளி அணி அச்சுப்பொறி (Dot Matrix)",
    icon: "🧾",
    category: "Output",
    reason: "Impact printer that prints receipts and multi-copy carbon bills by striking an ink ribbon.",
    reasonTa: "மை நாடாவில் அடித்து இரசீதுகளையும் பல பிரதிப் பட்டியல்களையும் அச்சிடும் வெளியீட்டுச் சாதனம்.",
  },
  {
    name: "Hard Disk Drive (HDD)",
    nameTa: "வன்வட்டு (Hard Disk Drive)",
    icon: "🗄️",
    category: "Storage",
    reason: "Magnetic secondary storage using spinning platters to store large amounts of data permanently.",
    reasonTa: "சுழலும் காந்தத் தட்டுகள் மூலம் அதிக அளவு தரவை நிரந்தரமாகச் சேமிக்கும் துணைத் தேக்ககம்.",
  },
  {
    name: "SD Memory Card",
    nameTa: "நினைவக அட்டை (SD Card)",
    icon: "💳",
    category: "Storage",
    reason: "Tiny flash storage card used in phones, cameras, and Raspberry Pi boards.",
    reasonTa: "திறன்பேசிகள் மற்றும் கமராக்களில் தரவுகளைச் சேமிக்கப் பயன்படும் சிறிய நினைவக அட்டை.",
  },
  {
    name: "Magnetic Tape",
    nameTa: "காந்த நாடா (Magnetic Tape)",
    icon: "📼",
    category: "Storage",
    reason: "Sequential-access storage used by large organizations for long-term data backups.",
    reasonTa: "பெரிய நிறுவனங்கள் நீண்டகால தரவுக் காப்புப்பிரதிகளுக்குப் (Backups) பயன்படுத்தும் தேக்க ஊடகம்.",
  },
  {
    name: "Microcontroller (Arduino Chip)",
    nameTa: "நுண்கட்டுப்படுத்தி (Microcontroller)",
    icon: "🤖",
    category: "Processing",
    reason: "Compact single-chip processor that reads sensors and controls motors in robotics & IoT.",
    reasonTa: "ரோபோட்டிக்ஸ் மற்றும் IoT திட்டங்களில் உணரிகளை வாசித்துச் செயலாக்கும் சிறிய ஒற்றைச் சில்லுச் செயலி.",
  },
  {
    name: "Arithmetic Logic Unit (ALU)",
    nameTa: "எண்கணித தர்க்க அலகு (ALU)",
    icon: "➕",
    category: "Processing",
    reason: "The part inside the CPU that carries out all math (+, -, *, /) and logic comparisons (<, >, =).",
    reasonTa: "CPU க்குள் அனைத்து எண்கணித மற்றும் தர்க்க ஒப்பீடுகளையும் செய்யும் முக்கிய செயலாக்கப் பகுதி.",
  },
  {
    name: "Modem",
    nameTa: "மோடம் (Modem)",
    icon: "🌐",
    category: "Networking",
    reason: "Modulates and demodulates signals so your home network can connect to your Internet Service Provider (ISP).",
    reasonTa: "இணைய சேவை வழங்குநருடன் (ISP) இணைக்கச் சமிக்ஞைகளை மாற்றும் வலையமைப்புச் சாதனம்.",
  },
  {
    name: "Network Interface Card (NIC)",
    nameTa: "வலையமைப்பு அட்டை (NIC)",
    icon: "🧩",
    category: "Networking",
    reason: "Hardware card inside a computer that lets it connect to a wired (Ethernet) or Wi-Fi network.",
    reasonTa: "கணினியை கம்பி (Ethernet) அல்லது Wi-Fi வலையமைப்புடன் இணைக்கும் வன்பொருள் அட்டை.",
  },
  {
    name: "Wireless Access Point (AP)",
    nameTa: "கம்பியில்லா அணுகல் புள்ளி (Access Point)",
    icon: "📶",
    category: "Networking",
    reason: "Extends a wired LAN by creating a Wi-Fi zone so laptops and phones can connect wirelessly.",
    reasonTa: "கம்பி வலையமைப்பிலிருந்து Wi-Fi வலயத்தை உருவாக்கிப் பல சாதனங்களை இணையத்துடன் இணைக்கிறது.",
  },
];

const DEVICE_ROUND_SIZE = 12;

export function DeviceSorterGame() {
  const { isTamil } = useLanguage();
  const [roundCards, setRoundCards] = useState<DeviceCard[]>(() =>
    DEVICE_BANK.slice(0, DEVICE_ROUND_SIZE)
  );

  useEffect(() => {
    setRoundCards(pickRandom(DEVICE_BANK, DEVICE_ROUND_SIZE));
  }, []);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<DeviceCategory | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = roundCards[index];

  function handlePick(cat: DeviceCategory) {
    if (picked !== null) return;
    setPicked(cat);
    if (cat === current.category) {
      setScore((s) => s + 1);
      setStreak((st) => st + 1);
    } else {
      setStreak(0);
    }
  }

  function handleNext() {
    if (index + 1 >= roundCards.length) setFinished(true);
    else {
      setIndex((i) => i + 1);
      setPicked(null);
    }
  }

  function reset() {
    setRoundCards(pickRandom(DEVICE_BANK, DEVICE_ROUND_SIZE));
    setIndex(0);
    setPicked(null);
    setScore(0);
    setStreak(0);
    setFinished(false);
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-slate-900/90 p-6 sm:p-8 shadow-2xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-sky-400">
            {isTamil
              ? `கனிஷ்ட ICT விளையாட்டு · 30 சாதன வங்கியிலிருந்து 12 புதியவை`
              : `Junior ICT Game · 12 Random from 30-Device Bank`}
          </span>
          <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white">
            {isTamil
              ? "வன்பொருள் சாதன வகைப்படுத்தி (5 பிரிவுகள்)"
              : "Hardware Device Sorter (5 Categories)"}
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-slate-400">
            {isTamil
              ? "ஒவ்வொரு சுற்றிலும் புதிய சாதனங்கள் வரும் — உள்ளீடு, வெளியீடு, சேமிப்பு, செயலாக்கம் அல்லது வலையமைப்பு என வகைப்படுத்தவும்."
              : "Fresh shuffled devices every round — sort each into Input, Output, Storage, Processing, or Networking."}
          </p>
        </div>

        <div className="flex items-center gap-2.5 font-mono text-xs">
          <span className="rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2 text-slate-200 font-bold">
            {isTamil ? "புள்ளி:" : "Score:"}{" "}
            <span className="text-emerald-400">{score}</span> / {roundCards.length}
          </span>
          {streak > 1 && (
            <span className="rounded-xl border border-amber-400/30 bg-amber-400/10 px-3 py-2 text-amber-300 font-bold">
              🔥 {streak}
            </span>
          )}
        </div>
      </div>

      {finished ? (
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-8 text-center space-y-4">
          <span className="text-4xl block">🏆</span>
          <h4 className="font-display text-2xl font-extrabold text-white">
            {isTamil
              ? `சுற்று நிறைவு! உங்கள் புள்ளி: ${score} / ${roundCards.length}`
              : `Round Complete! You Scored ${score} / ${roundCards.length}`}
          </h4>
          <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
            {score >= 10
              ? isTamil
                ? "மிகச்சிறப்பு! கணினி வன்பொருள் பிரிவுகளை நீங்கள் நன்கு அறிந்துள்ளீர்கள். புதிய சாதனங்களுடன் அடுத்த சுற்றை முயற்சிக்கவும்!"
                : "Excellent work! Play another round to practice a fresh random set from our 30-device bank."
              : isTamil
              ? "நல்ல முயற்சி! தவணைப் பரீட்சைக்கு முன் முழுப் புள்ளி பெற புதிய சுற்றை முயற்சிக்கவும்."
              : "Good practice! Start a new shuffled round to aim for a full score before your term test."}
          </p>
          <button
            type="button"
            onClick={reset}
            className="rounded-xl bg-sky-400 px-6 py-3 text-xs sm:text-sm font-extrabold text-slate-950 hover:bg-sky-300 transition"
          >
            {isTamil ? "புதிய சுற்று விளையாடு →" : "New Shuffled Round →"}
          </button>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
              <span>
                {isTamil
                  ? `சாதனம் ${index + 1} / ${roundCards.length}`
                  : `Device ${index + 1} of ${roundCards.length}`}
              </span>
              <span>{Math.round(((index + 1) / roundCards.length) * 100)}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-950 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#8a00c2] to-sky-400 transition-all duration-300"
                style={{ width: `${((index + 1) / roundCards.length) * 100}%` }}
              />
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-950 p-8 text-center">
            <span className="text-5xl block mb-3">{current.icon}</span>
            <h4 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              {isTamil ? current.nameTa : current.name}
            </h4>
            <p className="mt-2 font-mono text-xs text-slate-400 uppercase tracking-wider">
              {isTamil
                ? "இது எந்தப் பிரிவைச் சேர்ந்த சாதனம்?"
                : "Which category does this belong to?"}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {DEVICE_CATEGORIES.map((cat) => {
              const isPicked = picked === cat;
              const isCorrectCat = cat === current.category;

              let style =
                "border-white/15 bg-slate-950 text-white hover:border-sky-400 hover:bg-sky-400/10";
              if (picked !== null) {
                if (isCorrectCat) {
                  style = "border-emerald-400 bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400";
                } else if (isPicked) {
                  style = "border-rose-500 bg-rose-500/20 text-rose-200 ring-1 ring-rose-500";
                } else {
                  style = "border-white/5 bg-slate-950/40 text-slate-500 opacity-60";
                }
              }

              return (
                <button
                  key={cat}
                  type="button"
                  disabled={picked !== null}
                  onClick={() => handlePick(cat)}
                  className={`rounded-2xl border py-3.5 px-3 font-display text-xs sm:text-sm font-bold transition-all last:col-span-2 sm:last:col-span-1 ${style}`}
                >
                  {isTamil ? CATEGORY_TAMIL[cat] : cat}
                </button>
              );
            })}
          </div>

          {picked !== null && (
            <div
              className={`rounded-2xl border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                picked === current.category
                  ? "border-emerald-500/40 bg-emerald-950/30 text-emerald-200"
                  : "border-rose-500/40 bg-rose-950/30 text-rose-200"
              }`}
            >
              <p className="text-sm sm:text-base leading-relaxed">
                <strong className="block mb-0.5 text-white">
                  {(() => {
                    const article = /^[AEIOU]/i.test(current.category) ? "an" : "a";
                    if (picked === current.category) {
                      return isTamil
                        ? `✓ சரியான விடை! இது ${CATEGORY_TAMIL[current.category]} சாதனம்.`
                        : `✓ Correct! It is ${article} ${current.category} device.`;
                    }
                    return isTamil
                      ? `✕ தவறு — இது ${CATEGORY_TAMIL[current.category]} சாதனம்.`
                      : `✕ Not quite — it is ${article} ${current.category} device.`;
                  })()}
                </strong>
                {isTamil ? current.reasonTa : current.reason}
              </p>
              <button
                type="button"
                onClick={handleNext}
                className="rounded-xl bg-white px-5 py-2.5 text-xs font-extrabold text-slate-950 hover:bg-slate-200 transition shrink-0"
              >
                {index + 1 >= roundCards.length
                  ? isTamil
                    ? "முடிவுகளைப் பார் →"
                    : "See Results →"
                  : isTamil
                  ? "அடுத்த சாதனம் →"
                  : "Next Device →"}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   2. FLOWCHART SYMBOL MATCHER (5 SHAPE + 10 SITUATION BANK · 8 RANDOM PER ROUND)
   ============================================================================ */
type FlowchartShape = "oval" | "parallelogram" | "rectangle" | "diamond" | "arrow";

type FlowchartQuestion = {
  kind: "shape" | "situation";
  shape?: FlowchartShape;
  labelInside?: string;
  prompt: string;
  promptTa: string;
  options: string[];
  optionsTa: string[];
  correctIndex: number;
  explanation: string;
  explanationTa: string;
};

const SYMBOL_OPTIONS_EN = [
  "Oval (Terminator)",
  "Parallelogram (Input / Output)",
  "Rectangle (Process)",
  "Diamond (Decision)",
];

const SYMBOL_OPTIONS_TA = [
  "நீள்வட்டம் — Oval (Start / Stop)",
  "இணைகரம் — Parallelogram (Input / Output)",
  "செவ்வகம் — Rectangle (Process)",
  "சாய்சதுரம் — Diamond (Decision)",
];

const FLOWCHART_BANK: FlowchartQuestion[] = [
  // --- 5 SHAPE RECOGNITION QUESTIONS ---
  {
    kind: "shape",
    shape: "oval",
    labelInside: "START",
    prompt: "What is this Oval (Terminator) symbol used for in a flowchart?",
    promptTa: "பாய்வுக்கோட்டுப் படத்தில் (Flowchart) இந்த நீள்வட்ட (Oval / Terminator) குறியீடு எதற்குப் பயன்படுகிறது?",
    options: ["Start or Stop of the algorithm", "Math calculation", "Asking a Yes/No question", "Printing an output"],
    optionsTa: [
      "நெறிமுறையின் ஆரம்பம் அல்லது முடிவு (Start / Stop)",
      "கணிதக் கணக்கீடு (Calculation)",
      "ஆம்/இல்லை கேள்வி கேட்டல் (Decision)",
      "வெளியீட்டை அச்சிடுதல் (Output)",
    ],
    correctIndex: 0,
    explanation: "The Oval (Terminator) always marks the Start or Stop (End) point of a flowchart.",
    explanationTa: "நீள்வட்டக் குறியீடு எப்போதும் ஒரு பாய்வுக்கோட்டுப் படத்தின் ஆரம்பம் (Start) அல்லது முடிவைக் (Stop) குறிக்கும்.",
  },
  {
    kind: "shape",
    shape: "parallelogram",
    labelInside: "INPUT marks",
    prompt: "Which operation belongs inside this Parallelogram symbol?",
    promptTa: "இந்த இணைகரக் (Parallelogram) குறியீட்டிற்குள் எந்தச் செயற்பாடு இடம்பெறும்?",
    options: ["Processing / Assignment", "Input or Output", "Decision / Condition", "Flow direction"],
    optionsTa: [
      "செயலாக்கம் (Processing / Assignment)",
      "உள்ளீடு அல்லது வெளியீடு (Input / Output)",
      "தீர்மானம் / நிபந்தனை (Decision)",
      "பாய்ச்சல் திசை (Flow direction)",
    ],
    correctIndex: 1,
    explanation: "Parallelograms represent Input (reading data from the user) and Output (displaying results).",
    explanationTa: "இணைகரம் (Parallelogram) பயனரிடமிருந்து தரவைப் பெறும் உள்ளீட்டையும் (Input) முடிவைக் காட்டும் வெளியீட்டையும் (Output) குறிக்கும்.",
  },
  {
    kind: "shape",
    shape: "rectangle",
    labelInside: "total = a + b",
    prompt: "What does this Rectangle symbol represent?",
    promptTa: "இந்த செவ்வகக் (Rectangle) குறியீடு எதனைக் குறிக்கின்றது?",
    options: ["Start / End", "Decision Branch", "Process / Calculation", "User Input"],
    optionsTa: [
      "ஆரம்பம் / முடிவு (Start / End)",
      "தீர்மானக் கிளை (Decision Branch)",
      "செயலாக்கம் / கணக்கீடு (Process)",
      "பயனர் உள்ளீடு (User Input)",
    ],
    correctIndex: 2,
    explanation: "Rectangles hold processing steps such as arithmetic calculations and variable assignments.",
    explanationTa: "செவ்வகக் குறியீடு கணிதக் கணக்கீடுகள் மற்றும் மாறி மதிப்பளித்தல் போன்ற செயலாக்க (Process) படிகளைக் கொண்டிருக்கும்.",
  },
  {
    kind: "shape",
    shape: "diamond",
    labelInside: "marks >= 50?",
    prompt: "When do we use this Diamond symbol in a flowchart?",
    promptTa: "பாய்வுக்கோட்டுப் படத்தில் இந்த சாய்சதுர (Diamond) குறியீட்டை எப்போது பயன்படுத்துவோம்?",
    options: ["To start the flowchart", "To make a Decision (Yes / No)", "To display text on screen", "To connect two pages"],
    optionsTa: [
      "பாய்வுக்கோட்டுப் படத்தை ஆரம்பிக்க",
      "தீர்மானம் எடுக்க — ஆம் / இல்லை (Decision)",
      "திரையில் உரையைக் காட்ட",
      "இரு பக்கங்களை இணைக்க",
    ],
    correctIndex: 1,
    explanation: "A Diamond represents a Decision (Selection) that branches into True/Yes or False/No paths.",
    explanationTa: "சாய்சதுரக் குறியீடு சரி/ஆம் அல்லது பிழை/இல்லை என இரு பாதைகளாகப் பிரியும் தீர்மானத்தைக் (Decision / Selection) குறிக்கும்.",
  },
  {
    kind: "shape",
    shape: "arrow",
    labelInside: "",
    prompt: "What is the role of Flowlines (Arrows) in a flowchart?",
    promptTa: "பாய்வுக்கோட்டுப் படத்தில் அம்புக்குறிகளின் (Flowlines / Arrows) பணி யாது?",
    options: ["Perform calculations", "Store variables", "Show the direction & order of steps", "End the program"],
    optionsTa: [
      "கணக்கீடுகளைச் செய்தல்",
      "மாறிகளைச் சேமித்தல்",
      "படிகளின் திசை மற்றும் வரிசையைக் காட்டுதல்",
      "நிரலை முடித்தல்",
    ],
    correctIndex: 2,
    explanation: "Flowlines (arrows) connect symbols and show the exact sequence in which steps execute.",
    explanationTa: "அம்புக்குறிகள் (Flowlines) குறியீடுகளை இணைத்து, படிகள் இயங்கும் சரியான வரிசையையும் திசையையும் காட்டுகின்றன.",
  },

  // --- 10 SITUATION QUESTIONS ("Which symbol fits this situation?") ---
  {
    kind: "situation",
    prompt: "Situation: Ask the student to type their ICT exam marks from the keyboard. Which symbol should you draw?",
    promptTa: "சூழ்நிலை: மாணவரின் ICT பரீட்சைப் புள்ளியை விசைப்பலகையில் உள்ளிடக் கேட்டல். எந்தக் குறியீட்டை வரைவீர்கள்?",
    options: SYMBOL_OPTIONS_EN,
    optionsTa: SYMBOL_OPTIONS_TA,
    correctIndex: 1,
    explanation: "Reading user input from the keyboard uses a Parallelogram (Input / Output).",
    explanationTa: "விசைப்பலகையிலிருந்து தரவை உள்ளிடுவதற்கு இணைகரம் (Parallelogram) பயன்படும்.",
  },
  {
    kind: "situation",
    prompt: "Situation: Calculate the average using the formula average = total / 5. Which symbol fits?",
    promptTa: "சூழ்நிலை: average = total / 5 என்ற சூத்திரத்தால் சராசரியைக் கணக்கிடுதல். எந்தக் குறியீடு பொருந்தும்?",
    options: SYMBOL_OPTIONS_EN,
    optionsTa: SYMBOL_OPTIONS_TA,
    correctIndex: 2,
    explanation: "Formulas and calculations always go inside a Rectangle (Process).",
    explanationTa: "சூத்திரங்களும் கணிதக் கணக்கீடுகளும் எப்போதும் செவ்வகக் (Rectangle) குறியீட்டில் இடம்பெறும்.",
  },
  {
    kind: "situation",
    prompt: "Situation: Check whether a number is even (num MOD 2 = 0?) and branch into Yes or No. Which symbol?",
    promptTa: "சூழ்நிலை: ஒரு எண் இரட்டை எண்ணா (num MOD 2 = 0?) எனச் சரிபார்த்து ஆம்/இல்லை எனப் பிரித்தல். எந்தக் குறியீடு?",
    options: SYMBOL_OPTIONS_EN,
    optionsTa: SYMBOL_OPTIONS_TA,
    correctIndex: 3,
    explanation: "Checking a True/False condition with two branches uses a Diamond (Decision).",
    explanationTa: "ஆம்/இல்லை என்ற இரு கிளைகளைக் கொண்ட நிபந்தனைச் சரிபார்ப்பிற்கு சாய்சதுரம் (Diamond) பயன்படும்.",
  },
  {
    kind: "situation",
    prompt: "Situation: Print the final result 'Congratulations, Pass!' on the computer screen. Which symbol?",
    promptTa: "சூழ்நிலை: 'வாழ்த்துக்கள், சித்தி!' என்ற முடிவைத் திரையில் காண்பித்தல். எந்தக் குறியீட்டைப் பயன்படுத்துவீர்கள்?",
    options: SYMBOL_OPTIONS_EN,
    optionsTa: SYMBOL_OPTIONS_TA,
    correctIndex: 1,
    explanation: "Displaying or printing output uses a Parallelogram (Input / Output).",
    explanationTa: "திரையில் வெளியீட்டைக் காட்டுவதற்கும் இணைகரம் (Parallelogram) பயன்படும்.",
  },
  {
    kind: "situation",
    prompt: "Situation: Mark the final STOP point at the bottom of your algorithm. Which symbol?",
    promptTa: "சூழ்நிலை: உங்கள் நெறிமுறையின் இறுதி STOP புள்ளியைக் குறித்தல். எந்தக் குறியீடு பொருந்தும்?",
    options: SYMBOL_OPTIONS_EN,
    optionsTa: SYMBOL_OPTIONS_TA,
    correctIndex: 0,
    explanation: "Both START and STOP (END) always use the Oval (Terminator) symbol.",
    explanationTa: "ஆரம்பம் (START) மற்றும் முடிவு (STOP) இரண்டிற்கும் நீள்வட்டக் (Oval) குறியீடு பயன்படும்.",
  },
  {
    kind: "situation",
    prompt: "Situation: Increase a loop counter by 1 (count = count + 1). Which symbol fits?",
    promptTa: "சூழ்நிலை: மடக்கி எண்ணியை 1 ஆல் அதிகரித்தல் (count = count + 1). எந்தக் குறியீடு?",
    options: SYMBOL_OPTIONS_EN,
    optionsTa: SYMBOL_OPTIONS_TA,
    correctIndex: 2,
    explanation: "Updating a variable value is a Processing step, so it goes in a Rectangle.",
    explanationTa: "மாறியின் மதிப்பை மாற்றுவது செயலாக்கம் (Process) என்பதால் செவ்வகம் (Rectangle) பயன்படும்.",
  },
  {
    kind: "situation",
    prompt: "Situation: Decide whether a loop should repeat while count <= 10. Which symbol?",
    promptTa: "சூழ்நிலை: count <= 10 ஆகும் வரை மடக்கி (Loop) மீண்டும் இயங்க வேண்டுமா எனத் தீர்மானித்தல். எந்தக் குறியீடு?",
    options: SYMBOL_OPTIONS_EN,
    optionsTa: SYMBOL_OPTIONS_TA,
    correctIndex: 3,
    explanation: "Loop conditions are Yes/No checks, so they use a Diamond (Decision) symbol.",
    explanationTa: "மடக்கி நிபந்தனைகள் ஆம்/இல்லை சரிபார்ப்பு என்பதால் சாய்சதுரம் (Diamond) பயன்படும்.",
  },
  {
    kind: "situation",
    prompt: "Situation: Convert temperature from Celsius to Fahrenheit using F = (C * 9 / 5) + 32. Which symbol?",
    promptTa: "சூழ்நிலை: F = (C * 9 / 5) + 32 என வெப்பநிலையை மாற்றுதல். எந்தக் குறியீடு பொருந்தும்?",
    options: SYMBOL_OPTIONS_EN,
    optionsTa: SYMBOL_OPTIONS_TA,
    correctIndex: 2,
    explanation: "Any arithmetic conversion formula is a Process step inside a Rectangle.",
    explanationTa: "எந்தவொரு கணித மாற்றச் சூத்திரமும் செவ்வகக் (Rectangle) குறியீட்டில் இடம்பெறும்.",
  },
  {
    kind: "situation",
    prompt: "Situation: Read the radius (r) of a circle from the user before calculating its area. Which symbol?",
    promptTa: "சூழ்நிலை: வட்டத்தின் பரப்பளவைக் கணக்கிடப் பயனரிடமிருந்து ஆரை (r) ஐப் பெறுதல். எந்தக் குறியீடு?",
    options: SYMBOL_OPTIONS_EN,
    optionsTa: SYMBOL_OPTIONS_TA,
    correctIndex: 1,
    explanation: "Getting data from the user is an Input step — use a Parallelogram.",
    explanationTa: "பயனரிடமிருந்து தரவைப் பெறுவது உள்ளீடு (Input) என்பதால் இணைகரம் (Parallelogram) பயன்படும்.",
  },
  {
    kind: "situation",
    prompt: "Situation: Check if ATM PIN is correct before allowing cash withdrawal. Which symbol?",
    promptTa: "சூழ்நிலை: பணம் எடுப்பதற்கு முன் ATM PIN சரியானதா எனச் சரிபார்த்தல். எந்தக் குறியீடு?",
    options: SYMBOL_OPTIONS_EN,
    optionsTa: SYMBOL_OPTIONS_TA,
    correctIndex: 3,
    explanation: "Checking whether a PIN is valid (Yes → withdraw, No → error) is a Decision — use a Diamond.",
    explanationTa: "PIN சரியா/தவறா எனப் பிரித்து முடிவெடுப்பது தீர்மானம் (Decision) என்பதால் சாய்சதுரம் (Diamond) பயன்படும்.",
  },
];

const FLOWCHART_ROUND_SIZE = 8;

function FlowchartShapeSvg({ shape, label }: { shape: FlowchartShape; label: string }) {
  if (shape === "oval") {
    return (
      <svg viewBox="0 0 220 80" className="h-20 w-56 mx-auto">
        <rect x="10" y="10" width="200" height="60" rx="30" fill="#8a00c2" fillOpacity="0.2" stroke="#d880ff" strokeWidth="3" />
        <text x="110" y="46" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="bold" fontFamily="monospace">
          {label}
        </text>
      </svg>
    );
  }
  if (shape === "parallelogram") {
    return (
      <svg viewBox="0 0 240 80" className="h-20 w-60 mx-auto">
        <polygon points="35,10 230,10 205,70 10,70" fill="#f0822b" fillOpacity="0.2" stroke="#f0822b" strokeWidth="3" />
        <text x="120" y="46" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="bold" fontFamily="monospace">
          {label}
        </text>
      </svg>
    );
  }
  if (shape === "rectangle") {
    return (
      <svg viewBox="0 0 220 80" className="h-20 w-56 mx-auto">
        <rect x="10" y="10" width="200" height="60" rx="6" fill="#38bdf8" fillOpacity="0.2" stroke="#38bdf8" strokeWidth="3" />
        <text x="110" y="46" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="bold" fontFamily="monospace">
          {label}
        </text>
      </svg>
    );
  }
  if (shape === "diamond") {
    return (
      <svg viewBox="0 0 240 110" className="h-24 w-60 mx-auto">
        <polygon points="120,6 230,55 120,104 10,55" fill="#10b981" fillOpacity="0.2" stroke="#34d399" strokeWidth="3" />
        <text x="120" y="60" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="bold" fontFamily="monospace">
          {label}
        </text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 220 60" className="h-16 w-56 mx-auto">
      <line x1="20" y1="30" x2="185" y2="30" stroke="#f0822b" strokeWidth="4" />
      <polygon points="180,18 205,30 180,42" fill="#f0822b" />
    </svg>
  );
}

export function FlowchartMatcherGame() {
  const { isTamil } = useLanguage();
  const [roundQuestions, setRoundQuestions] = useState<FlowchartQuestion[]>(() =>
    FLOWCHART_BANK.slice(0, FLOWCHART_ROUND_SIZE)
  );

  useEffect(() => {
    setRoundQuestions(pickRandom(FLOWCHART_BANK, FLOWCHART_ROUND_SIZE));
  }, []);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = roundQuestions[idx];
  const displayOptions = isTamil ? q.optionsTa : q.options;

  function handlePick(optIdx: number) {
    if (picked !== null) return;
    setPicked(optIdx);
    if (optIdx === q.correctIndex) setScore((s) => s + 1);
  }

  function handleNext() {
    if (idx + 1 >= roundQuestions.length) setFinished(true);
    else {
      setIdx((i) => i + 1);
      setPicked(null);
    }
  }

  function reset() {
    setRoundQuestions(pickRandom(FLOWCHART_BANK, FLOWCHART_ROUND_SIZE));
    setIdx(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-slate-900/90 p-6 sm:p-8 shadow-2xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-purple-300">
            {isTamil
              ? "நெறிமுறைகள் & பாய்வுக்கோட்டுப் படங்கள் · 15 வினா வங்கி"
              : "Algorithms & Flowcharts · Mixed Shape + Situation Bank"}
          </span>
          <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white">
            {isTamil ? "பாய்வுக்கோட்டுக் குறியீடுகள் (Flowchart Matcher)" : "Flowchart Symbol Matcher"}
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-slate-400">
            {isTamil
              ? "குறியீடுகளை இனங்காணுங்கள் மற்றும் கொடுக்கப்பட்ட சூழ்நிலைகளுக்குப் பொருத்தமான குறியீட்டைத் தெரிவு செய்யுங்கள்."
              : "Practice both identifying flowchart shapes and choosing the right symbol for real exam situations."}
          </p>
        </div>

        <span className="rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2 font-mono text-xs text-slate-200 font-bold self-start sm:self-auto">
          {isTamil ? "புள்ளி:" : "Score:"}{" "}
          <span className="text-emerald-400">{score}</span> / {roundQuestions.length}
        </span>
      </div>

      {finished ? (
        <div className="rounded-2xl border border-purple-500/30 bg-purple-950/20 p-8 text-center space-y-4">
          <span className="text-4xl block">🎯</span>
          <h4 className="font-display text-2xl font-extrabold text-white">
            {isTamil
              ? `வினாடி வினா நிறைவு! புள்ளி: ${score} / ${roundQuestions.length}`
              : `Flowchart Quiz Done! Score: ${score} / ${roundQuestions.length}`}
          </h4>
          <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
            {score === roundQuestions.length
              ? isTamil
                ? "முழுப் புள்ளி! புதிய சூழ்நிலைகளுடன் அடுத்த சுற்றை முயற்சிக்கவும்."
                : "Perfect score! Start a new shuffled round to test even more situations."
              : isTamil
              ? "நல்ல முயற்சி! புதிய வினாக்களுடன் மீண்டும் விளையாடுங்கள்."
              : "Nice effort! Play a fresh shuffled round to master every flowchart symbol."}
          </p>
          <button
            type="button"
            onClick={reset}
            className="rounded-xl bg-[#8a00c2] px-6 py-3 text-xs sm:text-sm font-bold text-white hover:bg-[#7200a3] transition"
          >
            {isTamil ? "புதிய சுற்று விளையாடு →" : "New Shuffled Round →"}
          </button>
        </div>
      ) : (
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="rounded-2xl border border-white/10 bg-slate-950 p-6 sm:p-8 text-center space-y-4">
            <div className="flex items-center justify-center gap-2">
              <span className="font-mono text-[11px] text-slate-400 uppercase">
                {isTamil
                  ? `வினா ${idx + 1} / ${roundQuestions.length}`
                  : `Question ${idx + 1} of ${roundQuestions.length}`}
              </span>
              <span className="rounded-md bg-purple-500/20 border border-purple-500/30 px-2 py-0.5 font-mono text-[10px] font-bold text-purple-200 uppercase">
                {q.kind === "shape"
                  ? isTamil
                    ? "குறியீடு"
                    : "Shape"
                  : isTamil
                  ? "சூழ்நிலை"
                  : "Situation"}
              </span>
            </div>
            {q.shape && (
              <FlowchartShapeSvg shape={q.shape} label={q.labelInside || ""} />
            )}
            <h4 className="font-display text-base sm:text-lg font-bold text-white leading-snug">
              {isTamil ? q.promptTa : q.prompt}
            </h4>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {displayOptions.map((opt, optIdx) => {
              const isSelected = picked === optIdx;
              const isCorrect = optIdx === q.correctIndex;
              let style = "border-white/15 bg-slate-950 text-slate-200 hover:border-[#8a00c2]";
              if (picked !== null) {
                if (isCorrect) style = "border-emerald-400 bg-emerald-500/20 text-white font-bold";
                else if (isSelected) style = "border-rose-500 bg-rose-500/20 text-rose-200 font-bold";
                else style = "border-white/5 bg-slate-950/40 text-slate-500 opacity-60";
              }

              return (
                <button
                  key={optIdx}
                  type="button"
                  disabled={picked !== null}
                  onClick={() => handlePick(optIdx)}
                  className={`rounded-xl border p-4 text-left text-xs sm:text-sm font-semibold transition ${style}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {picked !== null && (
            <div className="rounded-2xl border border-white/10 bg-slate-950/90 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-slate-300 leading-relaxed">
                <strong className="text-white block mb-0.5">
                  {picked === q.correctIndex
                    ? isTamil
                      ? "✓ சரியான விடை!"
                      : "✓ Correct!"
                    : isTamil
                    ? "விளக்கம்:"
                    : "Explanation:"}
                </strong>
                {isTamil ? q.explanationTa : q.explanation}
              </p>
              <button
                type="button"
                onClick={handleNext}
                className="rounded-xl bg-white px-5 py-2.5 text-xs font-extrabold text-slate-950 hover:bg-slate-200 transition shrink-0"
              >
                {idx + 1 >= roundQuestions.length
                  ? isTamil
                    ? "முடிவுகளைப் பார் →"
                    : "See Results →"
                  : isTamil
                  ? "அடுத்த வினா →"
                  : "Next Question →"}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   3. CYBER SAFETY QUIZ (20-SCENARIO BANK · 6 RANDOM PER ROUND)
   ============================================================================ */
type SafetyScenario = {
  icon: string;
  scenario: string;
  scenarioTa: string;
  isSafe: boolean;
  explanation: string;
  explanationTa: string;
};

const SAFETY_BANK: SafetyScenario[] = [
  {
    icon: "📱",
    scenario: "Someone calls claiming to be from a bank and asks you to read out the 6-digit SMS OTP code.",
    scenarioTa: "வங்கியிலிருந்து அழைப்பதாகக் கூறி ஒருவர் உங்கள் தொலைபேசிக்கு வந்த 6-இலக்க SMS OTP எண்ணைக் கேட்கிறார்.",
    isSafe: false,
    explanation: "UNSAFE! Never share an OTP (One-Time Password) with anyone — real banks and teachers never ask for it.",
    explanationTa: "ஆபத்தானது! ஒருமுறைக் கடவுச்சொல்லை (OTP) ஒருபோதும் யாருடனும் பகிராதீர்கள் — உண்மையான வங்கிகளோ ஆசிரியர்களோ இதைக் கேட்க மாட்டார்கள்.",
  },
  {
    icon: "🔐",
    scenario:
      "Using a unique strong password (example only — never reuse this: 'Batti#ICT2027!') and turning on 2-Step Verification on your Google account.",
    scenarioTa:
      "தனித்துவமான வலுவான கடவுச்சொல்லைப் பயன்படுத்தி (இது உதாரணம் மாத்திரமே, இதையே பயன்படுத்தாதீர்கள்: 'Batti#ICT2027!') Google கணக்கில் 2-Step Verification ஐ இயக்குவது.",
    isSafe: true,
    explanation:
      "SAFE! Mixing uppercase, lowercase, numbers, and symbols with 2-Step Verification keeps accounts secure — always invent your own unique password instead of copying examples.",
    explanationTa:
      "பாதுகாப்பானது! பெரிய எழுத்து, சிறிய எழுத்து, எண்கள் மற்றும் குறியீடுகளுடன் 2-Step Verification ஐப் பயன்படுத்துவது கணக்கைப் பாதுகாக்கும் — உதாரணக் கடவுச்சொல்லைப் பயன்படுத்தாமல் எப்போதும் உங்களுக்கெனப் புதிய கடவுச்சொல்லை உருவாக்குங்கள்.",
  },
  {
    icon: "🎁",
    scenario: "Clicking a forwarded WhatsApp link that says 'You won a free iPhone! Enter your details now.'",
    scenarioTa: "'நீங்கள் இலவச iPhone வென்றுள்ளீர்கள்! உங்கள் விவரங்களை உள்ளிடவும்' என வந்த WhatsApp இணைப்பை (Link) கிளிக் செய்வது.",
    isSafe: false,
    explanation: "UNSAFE! This is a classic phishing scam designed to steal personal data or install malware.",
    explanationTa: "ஆபத்தானது! இது உங்கள் தனிப்பட்ட தகவல்களைத் திருட அல்லது தீம்பொருளை (Malware) நிறுவ உருவாக்கப்பட்ட Phishing மோசடி ஆகும்.",
  },
  {
    icon: "🏠",
    scenario: "Posting your home address, school name, and daily timetable publicly on a social media profile.",
    scenarioTa: "உங்கள் வீட்டு முகவரி, பாடசாலை பெயர் மற்றும் தினசரி நேர அட்டவணையை சமூக வலைத்தளங்களில் பொதுவாகப் பதிவிடுவது.",
    isSafe: false,
    explanation: "UNSAFE! Keep personal location details and daily schedules private to protect your physical safety.",
    explanationTa: "ஆபத்தானது! உங்கள் பாதுகாப்பிற்காக தனிப்பட்ட முகவரி மற்றும் தினசரி அட்டவணை விவரங்களை எப்போதும் இரகசியமாக வைத்திருக்க வேண்டும்.",
  },
  {
    icon: "🤝",
    scenario: "Blocking and reporting someone who sends mean messages online, and immediately telling a parent or teacher.",
    scenarioTa: "இணையத்தில் அவமரியாதையான செய்திகளை அனுப்புபவரை Block/Report செய்து, உடனடியாகப் பெற்றோர் அல்லது ஆசிரியரிடம் கூறுவது.",
    isSafe: true,
    explanation: "SAFE! Never reply to cyberbullies — take a screenshot, block/report them, and inform a trusted adult.",
    explanationTa: "பாதுகாப்பானது! இணைய அச்சுறுத்தல் செய்பவர்களுக்குப் பதில் அளிக்காமல், Screenshot எடுத்து Block/Report செய்து பெற்றோர் அல்லது ஆசிரியருக்கு அறிவிக்க வேண்டும்.",
  },
  {
    icon: "💻",
    scenario: "Logging out of your Student Portal and Gmail account after finishing work on a school lab computer.",
    scenarioTa: "பாடசாலை கணினி ஆய்வுகூடத்தில் வேலை முடிந்ததும் Student Portal மற்றும் Gmail கணக்கிலிருந்து வெளியேறுவது (Log out).",
    isSafe: true,
    explanation: "SAFE! Always sign out on shared or school computers so the next user cannot access your accounts.",
    explanationTa: "பாதுகாப்பானது! பகிரப்பட்ட அல்லது பாடசாலை கணினிகளில் வேலை முடிந்ததும் எப்போதும் Sign out செய்வது அடுத்தவர் உங்கள் கணக்கைப் பயன்படுத்துவதைத் தடுக்கும்.",
  },
  {
    icon: "🔒",
    scenario: "Checking that a website URL starts with 'https://' and has the correct spelling before logging in.",
    scenarioTa: "உள்நுழைவதற்கு முன் இணையத்தள முகவரி 'https://' எனத் தொடங்கி சரியான எழுத்துக்கூட்டலுடன் உள்ளதா எனச் சரிபார்ப்பது.",
    isSafe: true,
    explanation: "SAFE! HTTPS encrypts your connection, and checking the domain spelling protects you from fake lookalike sites.",
    explanationTa: "பாதுகாப்பானது! HTTPS இணைப்பை மறைகுறியாக்கம் செய்யும்; சரியான இணைய முகவரியைச் சரிபார்ப்பது போலித் தளங்களிலிருந்து காக்கும்.",
  },
  {
    icon: "🎮",
    scenario: "Downloading a 'free cracked game' from an unknown pop-up website and turning off your antivirus.",
    scenarioTa: "தெரியாத இணையத்தளத்திலிருந்து 'இலவச Cracked Game' பதிவிறக்கம் செய்ய Antivirus ஐ அணைப்பது.",
    isSafe: false,
    explanation: "UNSAFE! Cracked software often hides viruses, ransomware, or spyware — never disable antivirus protection.",
    explanationTa: "ஆபத்தானது! Cracked மென்பொருட்களில் வைரஸ்கள் மற்றும் தீம்பொருட்கள் மறைந்திருக்கலாம் — ஒருபோதும் Antivirus ஐ அணைக்காதீர்கள்.",
  },
  {
    icon: "📶",
    scenario: "Entering your parent's bank card details while connected to an unprotected public Wi-Fi network.",
    scenarioTa: "பாதுகாப்பற்ற பொது Wi-Fi இணைப்பில் இருக்கும்போது பெற்றோரின் வங்கி அட்டை விவரங்களை உள்ளிடுவது.",
    isSafe: false,
    explanation: "UNSAFE! Attackers on open public Wi-Fi can intercept unencrypted traffic — avoid banking on public Wi-Fi.",
    explanationTa: "ஆபத்தானது! பொது Wi-Fi இல் தரவுகள் திருடப்பட வாய்ப்புள்ளது — வங்கிப் பரிவர்த்தனைகளைத் தவிர்க்கவும்.",
  },
  {
    icon: "🔄",
    scenario: "Installing official security updates on your phone and laptop when prompted by the operating system.",
    scenarioTa: "இயக்க முறைமை (OS) அறிவிக்கும்போது தொலைபேசி மற்றும் கணினியில் அதிகாரப்பூர்வ பாதுகாப்புப் புதுப்பிப்புகளை (Updates) நிறுவுவது.",
    isSafe: true,
    explanation: "SAFE! Official OS updates patch security holes that hackers try to exploit.",
    explanationTa: "பாதுகாப்பானது! அதிகாரப்பூர்வ புதுப்பிப்புகள் பாதுகாப்பு ஓட்டைகளைச் சரிசெய்து கணினியைப் பாதுகாக்கும்.",
  },
  {
    icon: "🔑",
    scenario: "Using your own name and birthday (like 'kumar2012') as the password for every single account you own.",
    scenarioTa: "உங்கள் பெயர் மற்றும் பிறந்த ஆண்டை ('kumar2012' போல) அனைத்துக் கணக்குகளுக்கும் ஒரே கடவுச்சொல்லாகப் பயன்படுத்துவது.",
    isSafe: false,
    explanation: "UNSAFE! Personal info is easy to guess, and reusing one password means one leak compromises all your accounts.",
    explanationTa: "ஆபத்தானது! தனிப்பட்ட தகவல்களை எளிதில் ஊகிக்க முடியும்; ஒரே கடவுச்சொல்லை எல்லா இடத்திலும் பயன்படுத்தினால் அனைத்துக் கணக்குகளும் ஆபத்தில் சிக்கும்.",
  },
  {
    icon: "💾",
    scenario: "Backing up your important school ICT project files to Google Drive or an external USB drive.",
    scenarioTa: "முக்கியமான பாடசாலை ICT திட்டக் கோப்புகளை Google Drive அல்லது USB இயக்கி ஒன்றில் காப்புப்பிரதி (Backup) எடுப்பது.",
    isSafe: true,
    explanation: "SAFE! Regular backups protect your work against accidental deletion, hardware failure, or ransomware.",
    explanationTa: "பாதுகாப்பானது! வழக்கமான காப்புப்பிரதிகள் கணினிப் பழுது அல்லது வைரஸ் தாக்குதலில் கோப்புகள் இழக்கப்படுவதைத் தடுக்கும்.",
  },
  {
    icon: "👤",
    scenario: "Accepting a friend request from a stranger online and agreeing to meet them alone without telling your parents.",
    scenarioTa: "இணையத்தில் அறிமுகமில்லாத நபரின் நட்புக் கோரிக்கையை ஏற்று பெற்றோருக்குத் தெரிவிக்காமல் தனியாகச் சந்திக்க ஒப்புக்கொள்வது.",
    isSafe: false,
    explanation: "UNSAFE! People online may not be who they claim to be — never meet online strangers without a parent.",
    explanationTa: "ஆபத்தானது! இணையத்தில் உள்ளவர்கள் உண்மையான அடையாளத்தை மறைக்கலாம் — பெற்றோர் இன்றி ஒருபோதும் சந்திக்காதீர்கள்.",
  },
  {
    icon: "🔌",
    scenario: "Plugging a random USB pen drive you found on the ground into your home computer to see what is inside.",
    scenarioTa: "தரையில் கிடந்த முன்பின் தெரியாத USB Pen Drive ஐ உள்ளே என்ன இருக்கிறது எனப் பார்க்க வீட்டுக் கணினியில் இணைப்பது.",
    isSafe: false,
    explanation: "UNSAFE! Unknown USB drives can automatically spread malware or damage your computer.",
    explanationTa: "ஆபத்தானது! தெரியாத USB இயக்கிகள் கணினியில் வைரஸ் அல்லது தீம்பொருளைப் பரப்பக்கூடும்.",
  },
  {
    icon: "📸",
    scenario: "Asking your friend's permission before uploading a group photo of them to social media.",
    scenarioTa: "நண்பரின் புகைப்படத்தை சமூக வலைத்தளத்தில் பதிவேற்றுவதற்கு முன் அவரின் அனுமதியைக் கேட்பது.",
    isSafe: true,
    explanation: "SAFE! Respecting others' privacy and asking consent is a key part of good digital citizenship.",
    explanationTa: "பாதுகாப்பானது! மற்றவர்களின் தனியுரிமையை மதித்து அனுமதி கேட்பது சிறந்த டிஜிட்டல் ஒழுக்கநெறியாகும்.",
  },
  {
    icon: "📧",
    scenario: "Opening an unexpected '.exe' attachment from an unknown email claiming you have a parcel delivery.",
    scenarioTa: "தெரியாத மின்னஞ்சலிலிருந்து 'உங்களுக்குப் பொதி வந்துள்ளது' என வந்த '.exe' கோப்பைத் திறப்பது.",
    isSafe: false,
    explanation: "UNSAFE! Executable (.exe) attachments from unknown senders are a very common way malware infects PCs.",
    explanationTa: "ஆபத்தானது! தெரியாதவர்களிடமிருந்து வரும் '.exe' கோப்புகள் பெரும்பாலும் தீம்பொருளாக (Malware) இருக்கும்.",
  },
  {
    icon: "🛡️",
    scenario: "Setting your social media profile privacy to 'Friends Only' instead of 'Public'.",
    scenarioTa: "உங்கள் சமூக வலைத்தளக் கணக்கின் தனியுரிமையை 'Public' இற்குப் பதிலாக 'Friends Only' என மாற்றுவது.",
    isSafe: true,
    explanation: "SAFE! Limiting visibility to people you actually know protects your photos and personal details.",
    explanationTa: "பாதுகாப்பானது! அறிந்த நண்பர்களுக்கு மாத்திரம் காண்பிப்பது உங்கள் புகைப்படங்களையும் தகவல்களையும் பாதுகாக்கும்.",
  },
  {
    icon: "💬",
    scenario: "Sharing your Student Portal password with a classmate so they can copy your quiz answers.",
    scenarioTa: "உங்கள் விடைகளைப் பார்த்து எழுத நண்பருடன் உங்கள் Student Portal கடவுச்சொல்லைப் பகிர்வது.",
    isSafe: false,
    explanation: "UNSAFE! Never share your personal login password with anyone — keep your account and academic work private.",
    explanationTa: "ஆபத்தானது! உங்கள் தனிப்பட்ட உள்நுழைவுக் கடவுச்சொல்லை யாருடனும் பகிராதீர்கள்.",
  },
  {
    icon: "🔍",
    scenario: "Verifying a shocking news rumor on a trusted official site before forwarding it to family WhatsApp groups.",
    scenarioTa: "அதிர்ச்சியூட்டும் செய்தியை WhatsApp குழுக்களில் பகிர்வதற்கு முன் நம்பகமான அதிகாரப்பூர்வ தளத்தில் உண்மையா எனச் சரிபார்ப்பது.",
    isSafe: true,
    explanation: "SAFE! Fact-checking stops misinformation and fake news from spreading online.",
    explanationTa: "பாதுகாப்பானது! உண்மைத்தன்மையைச் சரிபார்ப்பது போலிச் செய்திகள் பரவுவதைத் தடுக்கும்.",
  },
  {
    icon: "📚",
    scenario: "Copy-pasting an entire Wikipedia article into your school ICT assignment without crediting the source.",
    scenarioTa: "மூலத்தைக் குறிப்பிடாமல் Wikipedia கட்டுரையை அப்படியே நகலெடுத்து (Copy-Paste) பாடசாலை ஒப்படைப்பில் சமர்ப்பிப்பது.",
    isSafe: false,
    explanation: "UNSAFE / UNETHICAL! Copying without credit is plagiarism — always write in your own words and cite your sources.",
    explanationTa: "தவறானது! மூலத்தைக் குறிப்பிடாமல் நகலெடுப்பது அறிவுத் திருட்டு (Plagiarism) ஆகும் — எப்போதும் சொந்த வார்த்தைகளில் எழுதி மூலத்தைக் குறிப்பிடவும்.",
  },
];

const SAFETY_ROUND_SIZE = 6;

export function CyberSafetyQuiz() {
  const { isTamil } = useLanguage();
  const [roundItems, setRoundItems] = useState<SafetyScenario[]>(() =>
    SAFETY_BANK.slice(0, SAFETY_ROUND_SIZE)
  );

  useEffect(() => {
    setRoundItems(pickRandom(SAFETY_BANK, SAFETY_ROUND_SIZE));
  }, []);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const item = roundItems[idx];

  function handlePick(choice: boolean) {
    if (picked !== null) return;
    setPicked(choice);
    if (choice === item.isSafe) setScore((s) => s + 1);
  }

  function handleNext() {
    if (idx + 1 >= roundItems.length) setFinished(true);
    else {
      setIdx((i) => i + 1);
      setPicked(null);
    }
  }

  function reset() {
    setRoundItems(pickRandom(SAFETY_BANK, SAFETY_ROUND_SIZE));
    setIdx(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-slate-900/90 p-6 sm:p-8 shadow-2xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-rose-400">
            {isTamil
              ? "இணையப் பாதுகாப்பு · 20 சூழ்நிலை வங்கியிலிருந்து 6 புதியவை"
              : "Cyber Ethics & Digital Safety · 6 Random from 20-Scenario Bank"}
          </span>
          <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white">
            {isTamil ? "பாதுகாப்பானதா vs ஆபத்தானதா? (இணையச் சவால்)" : "Safe vs. Unsafe Online Challenge"}
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-slate-400">
            {isTamil
              ? "ஒவ்வொரு சுற்றிலும் புதிய சூழ்நிலைகள் வரும் — பாதுகாப்பானதா அல்லது ஆபத்தானதா எனத் தீர்மானிக்கவும்."
              : "Fresh random scenarios every round — decide whether each everyday online action is safe or risky."}
          </p>
        </div>

        <span className="rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2 font-mono text-xs text-slate-200 font-bold self-start sm:self-auto">
          {isTamil ? "புள்ளி:" : "Score:"}{" "}
          <span className="text-emerald-400">{score}</span> / {roundItems.length}
        </span>
      </div>

      {finished ? (
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-8 text-center space-y-4">
          <span className="text-4xl block">🛡️</span>
          <h4 className="font-display text-2xl font-extrabold text-white">
            {isTamil
              ? `இணையப் பாதுகாப்புப் புள்ளி: ${score} / ${roundItems.length}`
              : `Cyber Safety Score: ${score} / ${roundItems.length}`}
          </h4>
          <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
            {score === roundItems.length
              ? isTamil
                ? "மிகச்சிறப்பு! புதிய சூழ்நிலைகளுடன் அடுத்த சுற்றை முயற்சிக்கவும்."
                : "Cyber Safety Champion! Play another round for a fresh set of scenarios."
              : isTamil
              ? "நல்ல முயற்சி! புதிய சூழ்நிலைகளுடன் மீண்டும் முயற்சிக்கவும்."
              : "Great practice! Try a fresh shuffled round to spot every online risk."}
          </p>
          <button
            type="button"
            onClick={reset}
            className="rounded-xl bg-emerald-400 px-6 py-3 text-xs sm:text-sm font-extrabold text-slate-950 hover:bg-emerald-300 transition"
          >
            {isTamil ? "புதிய சுற்று முயற்சி செய் →" : "New Shuffled Round →"}
          </button>
        </div>
      ) : (
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="rounded-2xl border border-white/10 bg-slate-950 p-7 sm:p-8 text-center space-y-3">
            <span className="font-mono text-[11px] text-slate-400 uppercase block">
              {isTamil
                ? `சூழ்நிலை ${idx + 1} / ${roundItems.length}`
                : `Scenario ${idx + 1} of ${roundItems.length}`}
            </span>
            <span className="text-4xl block">{item.icon}</span>
            <p className="font-display text-base sm:text-xl font-bold text-white leading-snug">
              &ldquo;{isTamil ? item.scenarioTa : item.scenario}&rdquo;
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              disabled={picked !== null}
              onClick={() => handlePick(true)}
              className={`rounded-2xl border py-4 px-5 font-display text-base font-bold transition-all ${
                picked === null
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20"
                  : item.isSafe
                  ? "border-emerald-400 bg-emerald-500/25 text-white ring-1 ring-emerald-400"
                  : picked === true
                  ? "border-rose-500 bg-rose-500/20 text-rose-200"
                  : "border-white/5 bg-slate-950/40 text-slate-500 opacity-50"
              }`}
            >
              {isTamil ? "✅ பாதுகாப்பானது (Safe)" : "✅ Safe Practice"}
            </button>

            <button
              type="button"
              disabled={picked !== null}
              onClick={() => handlePick(false)}
              className={`rounded-2xl border py-4 px-5 font-display text-base font-bold transition-all ${
                picked === null
                  ? "border-rose-500/40 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20"
                  : !item.isSafe
                  ? "border-emerald-400 bg-emerald-500/25 text-white ring-1 ring-emerald-400"
                  : picked === false
                  ? "border-rose-500 bg-rose-500/20 text-rose-200"
                  : "border-white/5 bg-slate-950/40 text-slate-500 opacity-50"
              }`}
            >
              {isTamil ? "⚠️ ஆபத்தானது (Unsafe)" : "⚠️ Unsafe / Risky"}
            </button>
          </div>

          {picked !== null && (
            <div className="rounded-2xl border border-white/10 bg-slate-950/90 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-slate-300 leading-relaxed">
                <strong className="text-white block mb-0.5">
                  {picked === item.isSafe
                    ? isTamil
                      ? "✓ சரியான விடை!"
                      : "✓ Spot on!"
                    : isTamil
                    ? "✕ கவனமாக இருங்கள்!"
                    : "✕ Watch out!"}
                </strong>
                {isTamil ? item.explanationTa : item.explanation}
              </p>
              <button
                type="button"
                onClick={handleNext}
                className="rounded-xl bg-white px-5 py-2.5 text-xs font-extrabold text-slate-950 hover:bg-slate-200 transition shrink-0"
              >
                {idx + 1 >= roundItems.length
                  ? isTamil
                    ? "முடிவுகளைப் பார் →"
                    : "See Results →"
                  : isTamil
                  ? "அடுத்த சூழ்நிலை →"
                  : "Next Scenario →"}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

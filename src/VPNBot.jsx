import { useState, useEffect, useRef } from "react";
import {
  Wallet,
  Smartphone,
  Laptop,
  Tv,
  Users,
  HelpCircle,
  ChevronRight,
  ChevronLeft,
  Plus,
  Check,
  Trash2,
  Copy,
  Calendar,
  Zap,
  ArrowUpRight,
  Send,
  X,
  Sparkles,
  CreditCard,
  Bitcoin,
  Shuffle,
  MessageCircle,
  AlertCircle,
} from "lucide-react";

// ---------- Brand ----------
const RED = "#FF2D45";
const RED_DARK = "#D11A30";

// ---------- Mock data ----------
const MOCK_USER = {
  balance: 1240,
  daysLeft: 27,
  monthlyCost: 150,
  referralCode: "TABOO-A7K2X9",
  referralCount: 4,
};

const MOCK_DEVICES = [
  {
    id: "d1",
    name: "iPhone 15 Pro",
    type: "phone",
    hwid: "A1B2C3D4E5F67890",
    app: "Streisand",
    connectedAt: "12 апр 2026",
  },
  {
    id: "d2",
    name: "MacBook Air",
    type: "laptop",
    hwid: "9F8E7D6C5B4A3210",
    app: "V2RayN",
    connectedAt: "03 фев 2026",
  },
  {
    id: "d3",
    name: "LG OLED TV",
    type: "tv",
    hwid: "11AA22BB33CC4455",
    app: "v2rayTUN",
    connectedAt: "28 янв 2026",
  },
];

const QUICK_AMOUNTS = [100, 300, 600];
const DEVICE_COST = 50;
const CHANNEL_URL = "https://t.me/TabooVPN_News";
const SUPPORT_USER = "@TabooVPN_Support";

const PAY_METHODS = [
  {
    id: "card",
    name: "Карта / СБП",
    icon: CreditCard,
    sub: "Мгновенно · 0% комиссии",
    url: "https://pay.example.com/card",
  },
  {
    id: "usdt",
    name: "USDT · TRC-20",
    icon: Bitcoin,
    sub: "TRON · 1–3 минуты",
    url: "https://pay.example.com/usdt",
  },
  {
    id: "tg",
    name: "Telegram Wallet",
    icon: Send,
    sub: "TON или Stars · мгновенно",
    url: "https://t.me/wallet",
  },
];

// Cyber-style names for auto-naming new devices
const NAME_POOL = [
  "Ghost",
  "Onyx",
  "Vortex",
  "Lynx",
  "Falcon",
  "Phantom",
  "Raven",
  "Eclipse",
  "Nebula",
  "Cipher",
];
const randomName = () =>
  `${NAME_POOL[Math.floor(Math.random() * NAME_POOL.length)]}-${
    Math.floor(Math.random() * 900) + 100
  }`;
const randomHWID = () =>
  Array.from({ length: 16 }, () =>
    "ABCDEF0123456789"[Math.floor(Math.random() * 16)]
  ).join("");

// ---------- Phone frame (no status bar) ----------
const Phone = ({ children }) => (
  <div className="min-h-screen w-full bg-black flex items-center justify-center p-4 font-sans">
    <div
      className="relative w-[390px] h-[844px] rounded-[44px] bg-[#0A0A0F] overflow-hidden shadow-2xl ring-1 ring-white/5"
      style={{ fontFamily: "Inter, system-ui, -apple-system, sans-serif" }}
    >
      {children}
    </div>
  </div>
);

const Header = ({ title, onBack, right }) => (
  <div className="px-5 pt-6 pb-4 flex items-center justify-between">
    {onBack ? (
      <button
        onClick={onBack}
        className="w-10 h-10 rounded-full bg-[#1C1C28] border border-[#2A2A3A] flex items-center justify-center text-[#F0F0F0] active:scale-95 transition"
      >
        <ChevronLeft size={20} />
      </button>
    ) : (
      <div className="w-10 h-10" />
    )}
    <div className="text-[15px] font-semibold text-[#F0F0F0] tracking-tight">
      {title}
    </div>
    <div className="w-10 h-10 flex items-center justify-end">{right}</div>
  </div>
);

const Card = ({ children, className = "", style = {} }) => (
  <div
    className={`rounded-2xl bg-[#1C1C28] border border-[#2A2A3A] ${className}`}
    style={style}
  >
    {children}
  </div>
);

const DeviceIcon = ({ type, size = 20 }) => {
  if (type === "phone") return <Smartphone size={size} />;
  if (type === "laptop") return <Laptop size={size} />;
  return <Tv size={size} />;
};

// TabooVPN visor logo
const TabooLogo = ({ size = 96 }) => (
  <div className="relative" style={{ width: size, height: size }}>
    <div
      className="absolute inset-0 blur-3xl rounded-full"
      style={{ background: `${RED}55` }}
    />
    <div
      className="relative w-full h-full rounded-3xl bg-[#0A0A0F] flex items-center justify-center overflow-hidden"
      style={{ border: `1px solid ${RED}55` }}
    >
      <div
        className="rounded-[3px]"
        style={{
          width: size * 0.62,
          height: size * 0.14,
          background: RED,
          boxShadow: `0 0 24px ${RED}, 0 0 48px ${RED}88`,
        }}
      />
    </div>
  </div>
);

// ---------- Screen 1: Start ----------
const StartScreen = ({ go }) => (
  <div className="px-5 pt-16 flex flex-col items-center text-center h-full">
    <TabooLogo size={96} />

    <h1 className="mt-8 text-[28px] font-bold text-[#F0F0F0] tracking-tight">
      TabooVPN
    </h1>
    <p className="mt-2 text-[15px] text-[#8A8A9A] leading-snug max-w-[280px]">
      Быстрый и надёжный VPN.
      <br />
      Без логов, без рекламы.
    </p>

    <div className="mt-10 w-full space-y-3">
      {[
        { icon: Zap, t: "Молниеносная скорость" },
        { icon: Sparkles, t: "Работает на любых устройствах" },
        { icon: Bitcoin, t: "Оплата картой, USDT или TON" },
      ].map(({ icon: Icon, t }) => (
        <div
          key={t}
          className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#12121A] border border-[#1C1C28]"
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: `${RED}1A`, color: RED }}
          >
            <Icon size={16} />
          </div>
          <span className="text-[14px] text-[#F0F0F0]">{t}</span>
        </div>
      ))}
    </div>

    <div className="mt-auto pb-8 w-full">
      <button
        onClick={() => go("cabinet")}
        className="w-full h-14 rounded-2xl font-semibold text-[16px] active:scale-[0.98] transition flex items-center justify-center gap-2"
        style={{
          background: RED,
          color: "#fff",
          boxShadow: `0 10px 30px -10px ${RED}`,
        }}
      >
        Личный кабинет
        <ChevronRight size={20} strokeWidth={2.5} />
      </button>
    </div>
  </div>
);

// ---------- Screen 2: Cabinet ----------
const CabinetScreen = ({ go, user, devices }) => {
  const totalDeviceCost = devices.length * DEVICE_COST;

  const QuickAction = ({ icon: Icon, label, onClick, accent }) => (
    <button
      onClick={onClick}
      className="flex-1 rounded-2xl bg-[#1C1C28] border border-[#2A2A3A] p-3 flex flex-col items-start gap-2 active:scale-[0.97] transition-transform"
    >
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center"
        style={
          accent
            ? { background: RED, color: "#fff" }
            : {
                background: "#0A0A0F",
                color: RED,
                border: "1px solid #2A2A3A",
              }
        }
      >
        <Icon size={18} strokeWidth={2.2} />
      </div>
      <span className="text-[13px] font-medium text-[#F0F0F0] leading-tight text-left">
        {label}
      </span>
    </button>
  );

  return (
    <div className="h-full overflow-y-auto pb-6">
      <Header
        title="Личный кабинет"
        right={
          <button
            onClick={() => go("help")}
            className="w-10 h-10 rounded-full bg-[#1C1C28] border border-[#2A2A3A] flex items-center justify-center text-[#8A8A9A]"
          >
            <HelpCircle size={18} />
          </button>
        }
      />

      <div className="px-5">
        {/* Balance card */}
        <div
          className="relative rounded-3xl p-5 overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${RED}, ${RED_DARK})`,
          }}
        >
          <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-white/10 blur-2xl" />
          <div className="relative">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-medium text-white/80">
                Баланс
              </span>
              <div className="px-2.5 py-1 rounded-full bg-black/25 text-[11px] font-semibold text-white">
                Активна
              </div>
            </div>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="text-[36px] font-bold text-white tracking-tight leading-none tabular-nums">
                {user.balance}
              </span>
              <span className="text-[16px] font-semibold text-white/70">₽</span>
            </div>
            <div className="mt-4 flex items-center gap-2 text-[13px] text-white/90">
              <Calendar size={14} strokeWidth={2.4} />
              <span>Подписка ещё {user.daysLeft} дней</span>
              <span className="ml-auto font-semibold">
                {user.monthlyCost} ₽/мес
              </span>
            </div>
          </div>
        </div>

        {/* Devices summary */}
        <Card className="mt-3 p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[12px] text-[#8A8A9A]">Устройств</div>
              <div className="mt-0.5 text-[20px] font-semibold text-[#F0F0F0]">
                {devices.length}{" "}
                <span className="text-[13px] font-normal text-[#8A8A9A]">
                  активно
                </span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-[12px] text-[#8A8A9A]">В месяц</div>
              <div className="mt-0.5 text-[20px] font-semibold text-[#F0F0F0]">
                {totalDeviceCost}{" "}
                <span className="text-[13px] font-normal text-[#8A8A9A]">₽</span>
              </div>
            </div>
          </div>

          <div className="mt-4 flex -space-x-2">
            {devices.slice(0, 4).map((d) => (
              <div
                key={d.id}
                className="w-9 h-9 rounded-xl bg-[#0A0A0F] border-2 border-[#1C1C28] flex items-center justify-center"
                style={{ color: RED }}
              >
                <DeviceIcon type={d.type} size={16} />
              </div>
            ))}
            <button
              onClick={() => go("devices")}
              className="w-9 h-9 rounded-xl border-2 border-[#1C1C28] flex items-center justify-center"
              style={{ background: `${RED}1A`, color: RED }}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </Card>

        {/* Quick actions */}
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <QuickAction
            icon={Plus}
            label="Пополнить"
            accent
            onClick={() => go("topup")}
          />
          <QuickAction
            icon={Smartphone}
            label="Устройства"
            onClick={() => go("devices")}
          />
          <QuickAction
            icon={Users}
            label="Пригласить"
            onClick={() => go("referral")}
          />
          <QuickAction
            icon={HelpCircle}
            label="Помощь"
            onClick={() => go("help")}
          />
        </div>

        {/* Referral teaser */}
        <Card className="mt-3 p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[14px] font-semibold text-[#F0F0F0]">
                Приведи друга
              </div>
              <div className="mt-0.5 text-[12px] text-[#8A8A9A]">
                +30 дней за каждого
              </div>
            </div>
            <button
              onClick={() => navigator.clipboard?.writeText(user.referralCode)}
              className="px-3 h-9 rounded-xl bg-[#0A0A0F] border border-[#2A2A3A] flex items-center gap-1.5 text-[12px] font-medium text-[#F0F0F0]"
            >
              <Copy size={13} />
              {user.referralCode}
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};

// ---------- Screen 3: Top-up ----------
const TopUpScreen = ({ go, onPaid }) => {
  const [amount, setAmount] = useState("");
  const [state, setState] = useState("input");
  const [method, setMethod] = useState("card");
  const [pulse, setPulse] = useState(false);

  const setAmt = (v) => {
    setAmount(String(v));
    setPulse(true);
    setTimeout(() => setPulse(false), 320);
  };

  const pay = () => {
    const v = Number(amount);
    if (!v || v < 50) return;
    const m = PAY_METHODS.find((p) => p.id === method);
    if (typeof window !== "undefined" && m?.url) {
      window.open(m.url, "_blank");
    }
    setTimeout(() => {
      setState("success");
      onPaid(v);
    }, 600);
  };

  if (state === "success") {
    return (
      <div className="h-full flex flex-col">
        <Header title="Оплата" />
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
          <div className="relative">
            <div
              className="absolute inset-0 blur-3xl rounded-full"
              style={{ background: `${RED}66` }}
            />
            <div
              className="relative w-24 h-24 rounded-full flex items-center justify-center animate-[pop_0.4s_ease-out]"
              style={{ background: RED }}
            >
              <Check size={56} className="text-white" strokeWidth={3} />
            </div>
          </div>
          <h2 className="mt-6 text-[24px] font-bold text-[#F0F0F0]">
            Оплата прошла
          </h2>
          <p className="mt-2 text-[14px] text-[#8A8A9A] max-w-[260px]">
            Баланс пополнен на {amount || 0} ₽. Подписка продлена.
          </p>
          <button
            onClick={() => go("cabinet")}
            className="mt-10 w-full h-14 rounded-2xl font-semibold text-[16px] active:scale-[0.98] transition"
            style={{ background: RED, color: "#fff" }}
          >
            В личный кабинет
          </button>
        </div>
        <style>{`@keyframes pop{0%{transform:scale(0.4);opacity:0}60%{transform:scale(1.1)}100%{transform:scale(1);opacity:1}}`}</style>
      </div>
    );
  }

  const activeMethod = PAY_METHODS.find((p) => p.id === method);

  return (
    <div className="h-full flex flex-col">
      <Header title="Пополнение" onBack={() => go("cabinet")} />

      <div className="px-5 flex-1 overflow-y-auto">
        {/* Amount card with fluid animation */}
        <Card
          className="p-5 transition-shadow duration-300 ease-out"
          style={
            pulse
              ? { boxShadow: `0 0 0 1px ${RED}77, 0 0 40px -10px ${RED}99` }
              : {}
          }
        >
          <div className="text-[12px] text-[#8A8A9A]">Сумма пополнения</div>
          <div
            className="mt-2 flex items-baseline gap-1 transition-transform duration-300 ease-out origin-left"
            style={{ transform: pulse ? "scale(1.04)" : "scale(1)" }}
          >
            <input
              value={amount}
              onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))}
              placeholder="0"
              inputMode="numeric"
              className="bg-transparent text-[#F0F0F0] tabular-nums font-bold tracking-tight outline-none w-full placeholder:text-[#2A2A3A] transition-all duration-300 ease-out"
              style={{
                fontSize:
                  amount.length > 6 ? 30 : amount.length > 4 ? 36 : 44,
                lineHeight: 1,
              }}
            />
            <span
              className="text-[24px] font-semibold transition-colors duration-300"
              style={{ color: amount ? RED : "#8A8A9A" }}
            >
              ₽
            </span>
          </div>
          <div className="mt-4 flex gap-2">
            {QUICK_AMOUNTS.map((v) => {
              const active = amount === String(v);
              return (
                <button
                  key={v}
                  onClick={() => setAmt(v)}
                  className="flex-1 h-10 rounded-full text-[14px] font-medium transition-all duration-200 active:scale-95"
                  style={
                    active
                      ? {
                          background: RED,
                          color: "#fff",
                          boxShadow: `0 6px 20px -8px ${RED}`,
                        }
                      : {
                          background: "#0A0A0F",
                          color: "#F0F0F0",
                          border: "1px solid #2A2A3A",
                        }
                  }
                >
                  {v} ₽
                </button>
              );
            })}
          </div>
        </Card>

        {/* Payment method selector */}
        <div className="mt-4 text-[12px] text-[#8A8A9A] px-1">Способ оплаты</div>
        <div className="mt-2 space-y-2">
          {PAY_METHODS.map((m) => {
            const active = method === m.id;
            const Icon = m.icon;
            return (
              <button
                key={m.id}
                onClick={() => setMethod(m.id)}
                className="w-full flex items-center gap-3 p-3 rounded-2xl transition-all duration-200 active:scale-[0.99]"
                style={{
                  background: active ? `${RED}12` : "#1C1C28",
                  border: active
                    ? `1px solid ${RED}66`
                    : "1px solid #2A2A3A",
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-200"
                  style={
                    active
                      ? { background: RED, color: "#fff" }
                      : { background: "#0A0A0F", color: RED }
                  }
                >
                  <Icon size={18} strokeWidth={2.2} />
                </div>
                <div className="flex-1 text-left">
                  <div className="text-[14px] font-medium text-[#F0F0F0]">
                    {m.name}
                  </div>
                  <div className="text-[11px] text-[#8A8A9A]">{m.sub}</div>
                </div>
                <div
                  className="w-5 h-5 rounded-full flex items-center justify-center transition-all duration-200"
                  style={{
                    border: `2px solid ${active ? RED : "#2A2A3A"}`,
                    background: active ? RED : "transparent",
                  }}
                >
                  {active && (
                    <Check size={12} className="text-white" strokeWidth={3} />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="px-5 pb-6 pt-3">
        <button
          disabled={!amount || Number(amount) < 50}
          onClick={pay}
          className="w-full h-14 rounded-2xl font-semibold text-[15px] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50"
          style={{
            background: !amount || Number(amount) < 50 ? "#1C1C28" : RED,
            color: !amount || Number(amount) < 50 ? "#2A2A3A" : "#fff",
            boxShadow:
              !amount || Number(amount) < 50
                ? "none"
                : `0 10px 30px -10px ${RED}`,
          }}
        >
          {amount
            ? `Оплатить ${amount} ₽ · ${activeMethod?.name}`
            : "Введите сумму"}
          <ArrowUpRight size={20} strokeWidth={2.5} />
        </button>
        <p className="mt-2 text-center text-[11px] text-[#8A8A9A]">
          Минимальная сумма — 50 ₽
        </p>
      </div>
    </div>
  );
};

// ---------- Add device sheet ----------
const AddDeviceSheet = ({ onClose, onCreate }) => {
  const [name, setName] = useState(randomName());
  const [type, setType] = useState("phone");
  const [enter, setEnter] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setEnter(true), 10);
    return () => clearTimeout(t);
  }, []);

  const close = () => {
    setEnter(false);
    setTimeout(onClose, 200);
  };

  const submit = () => {
    if (!name.trim()) return;
    onCreate({
      id: "d" + Date.now(),
      name: name.trim(),
      type,
      hwid: randomHWID(),
      app:
        type === "phone"
          ? "Streisand"
          : type === "laptop"
          ? "V2RayN"
          : "v2rayTUN",
      connectedAt: "сегодня",
    });
  };

  const types = [
    { id: "phone", label: "Телефон", icon: Smartphone },
    { id: "laptop", label: "Ноутбук", icon: Laptop },
    { id: "tv", label: "ТВ / другое", icon: Tv },
  ];

  return (
    <div className="absolute inset-0 z-50">
      <div
        onClick={close}
        className="absolute inset-0 bg-black/60 transition-opacity duration-200"
        style={{ opacity: enter ? 1 : 0 }}
      />
      <div
        className="absolute left-0 right-0 bottom-0 rounded-t-3xl bg-[#12121A] border-t border-[#2A2A3A] p-5 transition-transform duration-300 ease-out"
        style={{ transform: enter ? "translateY(0)" : "translateY(100%)" }}
      >
        <div className="mx-auto w-10 h-1 rounded-full bg-[#2A2A3A] mb-4" />
        <div className="flex items-center justify-between">
          <h3 className="text-[18px] font-semibold text-[#F0F0F0]">
            Новое устройство
          </h3>
          <button
            onClick={close}
            className="w-9 h-9 rounded-full bg-[#1C1C28] border border-[#2A2A3A] flex items-center justify-center text-[#8A8A9A]"
          >
            <X size={16} />
          </button>
        </div>

        <div className="mt-4">
          <div className="text-[12px] text-[#8A8A9A] mb-1.5">Название</div>
          <div className="flex items-center gap-2">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="flex-1 h-12 px-4 rounded-xl bg-[#1C1C28] border border-[#2A2A3A] text-[15px] text-[#F0F0F0] outline-none transition-colors"
              placeholder="Введите имя"
            />
            <button
              onClick={() => setName(randomName())}
              className="w-12 h-12 rounded-xl bg-[#1C1C28] border border-[#2A2A3A] flex items-center justify-center text-[#F0F0F0] active:scale-95 transition"
              title="Сгенерировать"
            >
              <Shuffle size={16} />
            </button>
          </div>
          <p className="mt-1.5 text-[11px] text-[#8A8A9A]">
            Имя можно изменить позже. Нажми «перемешать», чтобы получить новое.
          </p>
        </div>

        <div className="mt-4">
          <div className="text-[12px] text-[#8A8A9A] mb-1.5">Тип</div>
          <div className="flex gap-2">
            {types.map((t) => {
              const Icon = t.icon;
              const active = type === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setType(t.id)}
                  className="flex-1 h-16 rounded-xl flex flex-col items-center justify-center gap-1 transition-all duration-200 active:scale-95"
                  style={{
                    background: active ? `${RED}14` : "#1C1C28",
                    border: active
                      ? `1px solid ${RED}66`
                      : "1px solid #2A2A3A",
                    color: active ? RED : "#F0F0F0",
                  }}
                >
                  <Icon size={18} />
                  <span className="text-[11px] font-medium">{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          className="mt-4 px-3 py-2.5 rounded-xl bg-[#1C1C28]/60 border border-[#2A2A3A] flex items-start gap-2"
        >
          <AlertCircle size={14} className="mt-0.5 shrink-0" style={{ color: RED }} />
          <p className="text-[11px] text-[#8A8A9A] leading-snug">
            Стоимость — {DEVICE_COST} ₽/мес. Списывается с баланса автоматически.
          </p>
        </div>

        <button
          onClick={submit}
          className="mt-5 w-full h-14 rounded-2xl font-semibold text-[15px] active:scale-[0.98] transition flex items-center justify-center gap-2"
          style={{
            background: RED,
            color: "#fff",
            boxShadow: `0 10px 30px -10px ${RED}`,
          }}
        >
          <Plus size={18} strokeWidth={2.6} />
          Создать устройство
        </button>
      </div>
    </div>
  );
};

// ---------- Screen 4: Devices ----------
const DevicesScreen = ({ go, devices, removeDevice, addDevice }) => {
  const [selected, setSelected] = useState(null);
  const [addOpen, setAddOpen] = useState(false);

  if (selected) {
    return (
      <div className="h-full flex flex-col">
        <Header title="Устройство" onBack={() => setSelected(null)} />
        <div className="px-5 flex-1 overflow-y-auto">
          <div className="flex flex-col items-center text-center py-4">
            <div
              className="w-20 h-20 rounded-2xl bg-[#1C1C28] border border-[#2A2A3A] flex items-center justify-center"
              style={{ color: RED }}
            >
              <DeviceIcon type={selected.type} size={36} />
            </div>
            <h2 className="mt-4 text-[20px] font-semibold text-[#F0F0F0]">
              {selected.name}
            </h2>
            <p className="mt-1 text-[12px] text-[#8A8A9A] font-mono">
              ID …{selected.hwid.slice(-4)}
            </p>
          </div>

          <Card className="mt-2 divide-y divide-[#2A2A3A]">
            {[
              { label: "Приложение", value: selected.app },
              { label: "Подключено", value: selected.connectedAt },
              { label: "Стоимость", value: `${DEVICE_COST} ₽/мес` },
              { label: "Статус", value: "Онлайн", success: true },
            ].map((r) => (
              <div
                key={r.label}
                className="flex items-center justify-between px-4 py-3.5"
              >
                <span className="text-[13px] text-[#8A8A9A]">{r.label}</span>
                <span
                  className="text-[13px] font-medium"
                  style={{ color: r.success ? RED : "#F0F0F0" }}
                >
                  {r.value}
                </span>
              </div>
            ))}
          </Card>
        </div>

        <div className="px-5 pb-6 pt-3">
          <button
            onClick={() => {
              removeDevice(selected.id);
              setSelected(null);
            }}
            className="w-full h-14 rounded-2xl bg-[#FF4D6A]/10 border border-[#FF4D6A]/30 text-[#FF4D6A] font-semibold text-[15px] flex items-center justify-center gap-2 active:scale-[0.98] transition"
          >
            <Trash2 size={18} />
            Удалить устройство
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <Header
        title="Мои устройства"
        onBack={() => go("cabinet")}
        right={
          <button
            onClick={() => setAddOpen(true)}
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: RED, color: "#fff" }}
          >
            <Plus size={18} strokeWidth={2.6} />
          </button>
        }
      />

      <div className="px-5 flex-1 overflow-y-auto pb-4">
        <Card className="p-4 flex items-center justify-between">
          <div>
            <div className="text-[12px] text-[#8A8A9A]">Всего устройств</div>
            <div className="text-[20px] font-semibold text-[#F0F0F0]">
              {devices.length}
            </div>
          </div>
          <div className="text-right">
            <div className="text-[12px] text-[#8A8A9A]">К оплате</div>
            <div className="text-[20px] font-semibold" style={{ color: RED }}>
              {devices.length * DEVICE_COST} ₽
            </div>
          </div>
        </Card>

        <div className="mt-3 space-y-2">
          {devices.map((d) => (
            <button
              key={d.id}
              onClick={() => setSelected(d)}
              className="w-full flex items-center gap-3 p-3 rounded-2xl bg-[#1C1C28] border border-[#2A2A3A] active:scale-[0.99] transition"
            >
              <div
                className="w-11 h-11 rounded-xl bg-[#0A0A0F] flex items-center justify-center"
                style={{ color: RED }}
              >
                <DeviceIcon type={d.type} size={20} />
              </div>
              <div className="flex-1 text-left">
                <div className="text-[14px] font-medium text-[#F0F0F0]">
                  {d.name}
                </div>
                <div className="text-[11px] text-[#8A8A9A] font-mono">
                  ID …{d.hwid.slice(-4)} · {d.app}
                </div>
              </div>
              <ChevronRight size={18} className="text-[#8A8A9A]" />
            </button>
          ))}

          {devices.length === 0 && (
            <div className="py-16 text-center text-[#8A8A9A] text-[13px]">
              Устройств пока нет
            </div>
          )}
        </div>

        <button
          onClick={() => setAddOpen(true)}
          className="mt-3 w-full h-12 rounded-2xl border-2 border-dashed flex items-center justify-center gap-2 text-[14px] font-medium transition-all duration-200 active:scale-[0.99]"
          style={{ borderColor: "#2A2A3A", color: RED }}
        >
          <Plus size={16} strokeWidth={2.6} />
          Добавить устройство
        </button>
      </div>

      {addOpen && (
        <AddDeviceSheet
          onClose={() => setAddOpen(false)}
          onCreate={(d) => {
            addDevice(d);
            setAddOpen(false);
          }}
        />
      )}
    </div>
  );
};

// ---------- Screen 5: Subscription gate ----------
const GateScreen = ({ go }) => {
  const [checked, setChecked] = useState(false);
  const [error, setError] = useState(false);

  const confirm = () => {
    if (checked) go("cabinet");
    else {
      setError(true);
      setTimeout(() => setError(false), 1800);
    }
  };

  return (
    <div className="h-full flex flex-col">
      <Header title="Доступ" onBack={() => go("cabinet")} />

      <div className="px-5 flex-1 flex flex-col items-center justify-center text-center">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center"
          style={{
            background: `${RED}14`,
            border: `1px solid ${RED}33`,
            color: RED,
          }}
        >
          <Send size={28} />
        </div>
        <h2 className="mt-5 text-[22px] font-bold text-[#F0F0F0] tracking-tight">
          Подпишитесь на канал
        </h2>
        <p className="mt-2 text-[14px] text-[#8A8A9A] max-w-[280px] leading-snug">
          Для доступа к боту подпишитесь на наш канал с новостями и промокодами.
        </p>

        <Card className="mt-6 w-full p-3 flex items-center gap-3">
          <div
            className="w-11 h-11 rounded-full flex items-center justify-center"
            style={{
              background: `linear-gradient(135deg, ${RED}, ${RED_DARK})`,
              color: "#fff",
            }}
          >
            <Send size={20} />
          </div>
          <div className="flex-1 text-left">
            <div className="text-[14px] font-semibold text-[#F0F0F0]">
              TabooVPN News
            </div>
            <div className="text-[12px] text-[#8A8A9A]">@TabooVPN_News</div>
          </div>
          <a
            href={CHANNEL_URL}
            target="_blank"
            rel="noreferrer"
            onClick={() => setChecked(true)}
            className="px-4 h-9 rounded-full text-[13px] font-semibold flex items-center"
            style={{ background: RED, color: "#fff" }}
          >
            Открыть
          </a>
        </Card>

        {error && (
          <div className="mt-4 px-3 py-2 rounded-lg bg-[#FF4D6A]/10 border border-[#FF4D6A]/30 text-[#FF4D6A] text-[12px] flex items-center gap-1.5">
            <X size={14} />
            Подписка не найдена
          </div>
        )}
      </div>

      <div className="px-5 pb-6 pt-3">
        <button
          onClick={confirm}
          className="w-full h-14 rounded-2xl font-semibold text-[16px] active:scale-[0.98] transition flex items-center justify-center gap-2"
          style={{ background: RED, color: "#fff" }}
        >
          <Check size={20} strokeWidth={2.6} />
          Я подписался
        </button>
      </div>
    </div>
  );
};

// ---------- Help / Support ----------
const HelpScreen = ({ go }) => (
  <div className="h-full flex flex-col">
    <Header title="Помощь" onBack={() => go("cabinet")} />
    <div className="px-5 flex-1 overflow-y-auto pb-6">
      <Card className="p-5 text-center">
        <div
          className="w-14 h-14 mx-auto rounded-2xl flex items-center justify-center"
          style={{ background: `${RED}14`, color: RED }}
        >
          <HelpCircle size={26} />
        </div>
        <h2 className="mt-3 text-[18px] font-semibold text-[#F0F0F0]">
          Что-то не работает?
        </h2>
        <p className="mt-1 text-[13px] text-[#8A8A9A] max-w-[260px] mx-auto">
          Напиши в Telegram — отвечаем быстро, без ботов.
        </p>
      </Card>

      <div className="mt-3 space-y-2">
        <a
          href={`https://t.me/${SUPPORT_USER.replace("@", "")}`}
          target="_blank"
          rel="noreferrer"
          className="w-full flex items-center gap-3 p-3 rounded-2xl bg-[#1C1C28] border border-[#2A2A3A] active:scale-[0.99] transition"
        >
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center"
            style={{ background: `${RED}14`, color: RED }}
          >
            <MessageCircle size={20} />
          </div>
          <div className="flex-1 text-left">
            <div className="text-[14px] font-medium text-[#F0F0F0]">
              Поддержка
            </div>
            <div className="text-[12px] text-[#8A8A9A]">{SUPPORT_USER}</div>
          </div>
          <ChevronRight size={18} className="text-[#8A8A9A]" />
        </a>

        <a
          href={CHANNEL_URL}
          target="_blank"
          rel="noreferrer"
          className="w-full flex items-center gap-3 p-3 rounded-2xl bg-[#1C1C28] border border-[#2A2A3A] active:scale-[0.99] transition"
        >
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center"
            style={{ background: `${RED}14`, color: RED }}
          >
            <Send size={20} />
          </div>
          <div className="flex-1 text-left">
            <div className="text-[14px] font-medium text-[#F0F0F0]">
              Новостной канал
            </div>
            <div className="text-[12px] text-[#8A8A9A]">@TabooVPN_News</div>
          </div>
          <ChevronRight size={18} className="text-[#8A8A9A]" />
        </a>
      </div>

      <div className="mt-4 text-[12px] text-[#8A8A9A] px-1">Частые вопросы</div>
      <div className="mt-2 space-y-2">
        {[
          {
            q: "Не подключается VPN",
            a: "Проверь приложение и перезапусти конфиг.",
          },
          {
            q: "Не пришла оплата",
            a: "Зачисление обычно мгновенное. Если нет — пиши в поддержку.",
          },
          {
            q: "Сменил телефон",
            a: "Удали старое устройство и добавь новое в «Устройствах».",
          },
        ].map((f) => (
          <Card key={f.q} className="p-3.5">
            <div className="text-[13px] font-medium text-[#F0F0F0]">{f.q}</div>
            <div className="mt-1 text-[12px] text-[#8A8A9A]">{f.a}</div>
          </Card>
        ))}
      </div>
    </div>
  </div>
);

// ---------- Referral ----------
const ReferralScreen = ({ go, user }) => (
  <div className="h-full flex flex-col">
    <Header title="Пригласить друга" onBack={() => go("cabinet")} />
    <div className="px-5 flex-1 overflow-y-auto">
      <div className="rounded-3xl p-5 bg-gradient-to-br from-[#1C1C28] to-[#12121A] border border-[#2A2A3A] text-center">
        <div
          className="w-14 h-14 mx-auto rounded-2xl flex items-center justify-center"
          style={{ background: `${RED}14`, color: RED }}
        >
          <Users size={26} />
        </div>
        <h2 className="mt-4 text-[20px] font-bold text-[#F0F0F0]">
          +30 дней за друга
        </h2>
        <p className="mt-1 text-[13px] text-[#8A8A9A]">
          И ему — 7 дней в подарок
        </p>
        <button
          onClick={() => navigator.clipboard?.writeText(user.referralCode)}
          className="mt-5 w-full h-12 rounded-xl bg-[#0A0A0F] border border-[#2A2A3A] flex items-center justify-center gap-2 text-[#F0F0F0] font-mono text-[14px]"
        >
          <Copy size={14} />
          {user.referralCode}
        </button>
      </div>
      <Card className="mt-3 p-4 flex items-center justify-between">
        <span className="text-[13px] text-[#8A8A9A]">Приглашено</span>
        <span className="text-[16px] font-semibold text-[#F0F0F0]">
          {user.referralCount}{" "}
          <span className="text-[12px] font-normal text-[#8A8A9A]">
            · +120 дней
          </span>
        </span>
      </Card>
    </div>
  </div>
);

// ---------- Root ----------
export default function VPNBot() {
  const [screen, setScreen] = useState("start");
  const [user, setUser] = useState(MOCK_USER);
  const [devices, setDevices] = useState(MOCK_DEVICES);

  const onPaid = (amount) =>
    setUser((u) => ({ ...u, balance: u.balance + amount }));
  const removeDevice = (id) =>
    setDevices((ds) => ds.filter((d) => d.id !== id));
  const addDevice = (d) => setDevices((ds) => [...ds, d]);

  return (
    <Phone>
      {screen === "start" && <StartScreen go={setScreen} />}
      {screen === "cabinet" && (
        <CabinetScreen go={setScreen} user={user} devices={devices} />
      )}
      {screen === "topup" && <TopUpScreen go={setScreen} onPaid={onPaid} />}
      {screen === "devices" && (
        <DevicesScreen
          go={setScreen}
          devices={devices}
          removeDevice={removeDevice}
          addDevice={addDevice}
        />
      )}
      {screen === "gate" && <GateScreen go={setScreen} />}
      {screen === "help" && <HelpScreen go={setScreen} />}
      {screen === "referral" && <ReferralScreen go={setScreen} user={user} />}
    </Phone>
  );
}

import { useState } from "react";
import {
  Shield,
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
} from "lucide-react";

// ---------- Mock data ----------
const MOCK_USER = {
  balance: 1240,
  daysLeft: 27,
  monthlyCost: 150,
  referralCode: "VPN-A7K2X9",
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
const MOCK_PAYMENT_URL = "https://pay.example.com/checkout/abc123";

// ---------- Shared atoms ----------
const Phone = ({ children }) => (
  <div className="min-h-screen w-full bg-black flex items-center justify-center p-4 font-sans">
    <div
      className="relative w-[390px] h-[844px] rounded-[44px] bg-[#0A0A0F] overflow-hidden shadow-2xl ring-1 ring-white/5"
      style={{ fontFamily: "Inter, system-ui, -apple-system, sans-serif" }}
    >
      {/* status bar */}
      <div className="h-11 px-7 flex items-center justify-between text-[14px] font-semibold text-[#F0F0F0]">
        <span>9:41</span>
        <div className="flex items-center gap-1.5">
          <div className="flex gap-0.5">
            <div className="w-1 h-2.5 bg-[#F0F0F0] rounded-sm" />
            <div className="w-1 h-2.5 bg-[#F0F0F0] rounded-sm" />
            <div className="w-1 h-2.5 bg-[#F0F0F0] rounded-sm" />
            <div className="w-1 h-2.5 bg-[#F0F0F0]/40 rounded-sm" />
          </div>
          <div className="w-6 h-2.5 rounded-sm border border-[#F0F0F0]/60 flex items-center justify-end p-0.5">
            <div className="w-3 h-1.5 bg-[#F0F0F0] rounded-[1px]" />
          </div>
        </div>
      </div>
      {children}
    </div>
  </div>
);

const Header = ({ title, onBack, right }) => (
  <div className="px-5 pt-2 pb-4 flex items-center justify-between">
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

const Card = ({ children, className = "" }) => (
  <div
    className={`rounded-2xl bg-[#1C1C28] border border-[#2A2A3A] ${className}`}
  >
    {children}
  </div>
);

const DeviceIcon = ({ type, size = 20 }) => {
  if (type === "phone") return <Smartphone size={size} />;
  if (type === "laptop") return <Laptop size={size} />;
  return <Tv size={size} />;
};

// ---------- Screen 1: Start ----------
const StartScreen = ({ go }) => (
  <div className="px-5 pt-16 flex flex-col items-center text-center h-[calc(100%-44px)]">
    <div className="relative">
      <div className="absolute inset-0 blur-3xl bg-[#00C896]/30 rounded-full" />
      <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-br from-[#00C896] to-[#00A87A] flex items-center justify-center shadow-lg shadow-[#00C896]/30">
        <Shield size={44} className="text-[#0A0A0F]" strokeWidth={2.5} />
      </div>
    </div>

    <h1 className="mt-8 text-[28px] font-bold text-[#F0F0F0] tracking-tight">
      ShieldVPN
    </h1>
    <p className="mt-2 text-[15px] text-[#8A8A9A] leading-snug max-w-[280px]">
      Быстрый и надёжный VPN.
      <br />
      Без логов, без рекламы.
    </p>

    <div className="mt-10 w-full space-y-3">
      {[
        { icon: Zap, t: "Молниеносная скорость" },
        { icon: Shield, t: "Шифрование военного уровня" },
        { icon: Sparkles, t: "Работает на любых устройствах" },
      ].map(({ icon: Icon, t }) => (
        <div
          key={t}
          className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#12121A] border border-[#1C1C28]"
        >
          <div className="w-8 h-8 rounded-lg bg-[#00C896]/10 flex items-center justify-center text-[#00C896]">
            <Icon size={16} />
          </div>
          <span className="text-[14px] text-[#F0F0F0]">{t}</span>
        </div>
      ))}
    </div>

    <div className="mt-auto pb-8 w-full">
      <button
        onClick={() => go("cabinet")}
        className="w-full h-14 rounded-2xl bg-[#00C896] text-[#0A0A0F] font-semibold text-[16px] active:scale-[0.98] transition flex items-center justify-center gap-2 shadow-lg shadow-[#00C896]/20"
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
      className="flex-1 rounded-2xl bg-[#1C1C28] border border-[#2A2A3A] p-3 flex flex-col items-start gap-2 active:scale-[0.97] transition"
    >
      <div
        className={`w-9 h-9 rounded-xl flex items-center justify-center ${
          accent
            ? "bg-[#00C896] text-[#0A0A0F]"
            : "bg-[#0A0A0F] text-[#00C896] border border-[#2A2A3A]"
        }`}
      >
        <Icon size={18} strokeWidth={2.2} />
      </div>
      <span className="text-[13px] font-medium text-[#F0F0F0] leading-tight text-left">
        {label}
      </span>
    </button>
  );

  return (
    <div className="h-[calc(100%-44px)] overflow-y-auto pb-6">
      <Header
        title="Личный кабинет"
        right={
          <button
            onClick={() => go("gate")}
            className="w-10 h-10 rounded-full bg-[#1C1C28] border border-[#2A2A3A] flex items-center justify-center text-[#8A8A9A]"
          >
            <HelpCircle size={18} />
          </button>
        }
      />

      <div className="px-5">
        {/* Balance card */}
        <div className="relative rounded-3xl p-5 overflow-hidden bg-gradient-to-br from-[#00C896] to-[#00A87A]">
          <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-white/10 blur-2xl" />
          <div className="relative">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-medium text-[#0A0A0F]/70">
                Баланс
              </span>
              <div className="px-2.5 py-1 rounded-full bg-[#0A0A0F]/15 text-[11px] font-semibold text-[#0A0A0F]">
                Активна
              </div>
            </div>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="text-[36px] font-bold text-[#0A0A0F] tracking-tight leading-none">
                {user.balance}
              </span>
              <span className="text-[16px] font-semibold text-[#0A0A0F]/70">
                ₽
              </span>
            </div>
            <div className="mt-4 flex items-center gap-2 text-[13px] text-[#0A0A0F]/80">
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
                <span className="text-[13px] font-normal text-[#8A8A9A]">
                  ₽
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 flex -space-x-2">
            {devices.slice(0, 4).map((d) => (
              <div
                key={d.id}
                className="w-9 h-9 rounded-xl bg-[#0A0A0F] border-2 border-[#1C1C28] flex items-center justify-center text-[#00C896]"
              >
                <DeviceIcon type={d.type} size={16} />
              </div>
            ))}
            <button
              onClick={() => go("devices")}
              className="w-9 h-9 rounded-xl bg-[#00C896]/10 border-2 border-[#1C1C28] flex items-center justify-center text-[#00C896]"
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
            onClick={() => go("gate")}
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
  const [state, setState] = useState("input"); // input | success

  const pay = (val) => {
    const v = Number(val);
    if (!v || v < 50) return;
    // Open payment URL directly in browser
    if (typeof window !== "undefined") {
      window.open(MOCK_PAYMENT_URL, "_blank");
    }
    // Simulate payment confirmation
    setTimeout(() => {
      setState("success");
      onPaid(v);
    }, 600);
  };

  if (state === "success") {
    return (
      <div className="h-[calc(100%-44px)] flex flex-col">
        <Header title="Оплата" />
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
          <div className="relative">
            <div className="absolute inset-0 blur-3xl bg-[#00C896]/40 rounded-full" />
            <div className="relative w-24 h-24 rounded-full bg-[#00C896] flex items-center justify-center animate-[pop_0.4s_ease-out]">
              <Check size={56} className="text-[#0A0A0F]" strokeWidth={3} />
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
            className="mt-10 w-full h-14 rounded-2xl bg-[#00C896] text-[#0A0A0F] font-semibold text-[16px] active:scale-[0.98] transition"
          >
            В личный кабинет
          </button>
        </div>
        <style>{`@keyframes pop{0%{transform:scale(0.4);opacity:0}60%{transform:scale(1.1)}100%{transform:scale(1);opacity:1}}`}</style>
      </div>
    );
  }

  return (
    <div className="h-[calc(100%-44px)] flex flex-col">
      <Header title="Пополнение" onBack={() => go("cabinet")} />

      <div className="px-5 flex-1 overflow-y-auto">
        <Card className="p-5">
          <div className="text-[12px] text-[#8A8A9A]">Сумма пополнения</div>
          <div className="mt-2 flex items-baseline gap-1">
            <input
              value={amount}
              onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))}
              placeholder="0"
              inputMode="numeric"
              className="bg-transparent text-[#F0F0F0] text-[40px] font-bold tracking-tight outline-none w-full placeholder:text-[#2A2A3A]"
            />
            <span className="text-[24px] font-semibold text-[#8A8A9A]">₽</span>
          </div>
          <div className="mt-3 flex gap-2">
            {QUICK_AMOUNTS.map((v) => (
              <button
                key={v}
                onClick={() => setAmount(String(v))}
                className={`flex-1 h-10 rounded-full text-[14px] font-medium transition ${
                  amount === String(v)
                    ? "bg-[#00C896] text-[#0A0A0F]"
                    : "bg-[#0A0A0F] border border-[#2A2A3A] text-[#F0F0F0]"
                }`}
              >
                {v} ₽
              </button>
            ))}
          </div>
        </Card>

        <div className="mt-3 space-y-2">
          {[
            { label: "Способ оплаты", value: "СБП / Карта" },
            { label: "Комиссия", value: "0 ₽" },
            { label: "Зачисление", value: "Мгновенно" },
          ].map((r) => (
            <div
              key={r.label}
              className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#12121A]"
            >
              <span className="text-[13px] text-[#8A8A9A]">{r.label}</span>
              <span className="text-[13px] font-medium text-[#F0F0F0]">
                {r.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="px-5 pb-6 pt-3">
        <button
          disabled={!amount || Number(amount) < 50}
          onClick={() => pay(amount)}
          className="w-full h-14 rounded-2xl bg-[#00C896] text-[#0A0A0F] font-semibold text-[16px] active:scale-[0.98] transition disabled:bg-[#1C1C28] disabled:text-[#2A2A3A] flex items-center justify-center gap-2"
        >
          Оплатить {amount ? `${amount} ₽` : ""}
          <ArrowUpRight size={20} strokeWidth={2.5} />
        </button>
        <p className="mt-2 text-center text-[11px] text-[#8A8A9A]">
          Минимальная сумма — 50 ₽
        </p>
      </div>
    </div>
  );
};

// ---------- Screen 4: Devices ----------
const DevicesScreen = ({ go, devices, removeDevice }) => {
  const [selected, setSelected] = useState(null);

  if (selected) {
    return (
      <div className="h-[calc(100%-44px)] flex flex-col">
        <Header title="Устройство" onBack={() => setSelected(null)} />
        <div className="px-5 flex-1 overflow-y-auto">
          <div className="flex flex-col items-center text-center py-4">
            <div className="w-20 h-20 rounded-2xl bg-[#1C1C28] border border-[#2A2A3A] flex items-center justify-center text-[#00C896]">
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
                  className={`text-[13px] font-medium ${
                    r.success ? "text-[#00C896]" : "text-[#F0F0F0]"
                  }`}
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
    <div className="h-[calc(100%-44px)] flex flex-col">
      <Header
        title="Мои устройства"
        onBack={() => go("cabinet")}
        right={
          <button className="w-10 h-10 rounded-full bg-[#00C896] flex items-center justify-center text-[#0A0A0F]">
            <Plus size={18} strokeWidth={2.6} />
          </button>
        }
      />

      <div className="px-5 flex-1 overflow-y-auto">
        <Card className="p-4 flex items-center justify-between">
          <div>
            <div className="text-[12px] text-[#8A8A9A]">Всего устройств</div>
            <div className="text-[20px] font-semibold text-[#F0F0F0]">
              {devices.length}
            </div>
          </div>
          <div className="text-right">
            <div className="text-[12px] text-[#8A8A9A]">К оплате</div>
            <div className="text-[20px] font-semibold text-[#00C896]">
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
              <div className="w-11 h-11 rounded-xl bg-[#0A0A0F] flex items-center justify-center text-[#00C896]">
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
      </div>
    </div>
  );
};

// ---------- Screen 5: Subscription gate ----------
const GateScreen = ({ go }) => {
  const [checked, setChecked] = useState(false);
  const [error, setError] = useState(false);

  const confirm = () => {
    if (checked) {
      go("cabinet");
    } else {
      setError(true);
      setTimeout(() => setError(false), 1800);
    }
  };

  return (
    <div className="h-[calc(100%-44px)] flex flex-col">
      <Header title="Доступ" onBack={() => go("cabinet")} />

      <div className="px-5 flex-1 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 rounded-2xl bg-[#00C896]/10 border border-[#00C896]/20 flex items-center justify-center text-[#00C896]">
          <Send size={28} />
        </div>
        <h2 className="mt-5 text-[22px] font-bold text-[#F0F0F0] tracking-tight">
          Подпишитесь на канал
        </h2>
        <p className="mt-2 text-[14px] text-[#8A8A9A] max-w-[280px] leading-snug">
          Для доступа к боту подпишитесь на наш канал с новостями и промокодами.
        </p>

        <Card className="mt-6 w-full p-3 flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#00C896] to-[#00A87A] flex items-center justify-center text-[#0A0A0F]">
            <Send size={20} />
          </div>
          <div className="flex-1 text-left">
            <div className="text-[14px] font-semibold text-[#F0F0F0]">
              ShieldVPN News
            </div>
            <div className="text-[12px] text-[#8A8A9A]">@shieldvpn_news</div>
          </div>
          <a
            href="https://t.me/shieldvpn_news"
            target="_blank"
            rel="noreferrer"
            onClick={() => setChecked(true)}
            className="px-4 h-9 rounded-full bg-[#00C896] text-[#0A0A0F] text-[13px] font-semibold flex items-center"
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
          className="w-full h-14 rounded-2xl bg-[#00C896] text-[#0A0A0F] font-semibold text-[16px] active:scale-[0.98] transition flex items-center justify-center gap-2"
        >
          <Check size={20} strokeWidth={2.6} />
          Я подписался
        </button>
      </div>
    </div>
  );
};

// ---------- Referral side screen ----------
const ReferralScreen = ({ go, user }) => (
  <div className="h-[calc(100%-44px)] flex flex-col">
    <Header title="Пригласить друга" onBack={() => go("cabinet")} />
    <div className="px-5 flex-1 overflow-y-auto">
      <div className="rounded-3xl p-5 bg-gradient-to-br from-[#1C1C28] to-[#12121A] border border-[#2A2A3A] text-center">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-[#00C896]/10 flex items-center justify-center text-[#00C896]">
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

  return (
    <Phone>
      {screen === "start" && <StartScreen go={setScreen} />}
      {screen === "cabinet" && (
        <CabinetScreen go={setScreen} user={user} devices={devices} />
      )}
      {screen === "topup" && (
        <TopUpScreen go={setScreen} onPaid={onPaid} />
      )}
      {screen === "devices" && (
        <DevicesScreen
          go={setScreen}
          devices={devices}
          removeDevice={removeDevice}
        />
      )}
      {screen === "gate" && <GateScreen go={setScreen} />}
      {screen === "referral" && <ReferralScreen go={setScreen} user={user} />}
    </Phone>
  );
}

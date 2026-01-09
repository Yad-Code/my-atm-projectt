import { useState, useTransition } from "react";
import "./App.css";
import { initialData } from "./data.js";

function App() {
  const [pin, setPin] = useState("");
  const [cardNum, setCardNum] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeAction, setActiveAction] = useState(null);
  const [user, setUser] = useState({});
  const [deposit, setDeposit] = useState(1);
  const [reason, setReason] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  // Dynamic greeting based on time
  const hour = new Date().getHours();

  const greeting =
    hour < 12 ? "Good Morning" : hour < 18 ? "Good Afternoon" : "Good Evening";

  const actions = [
    { id: "deposit", label: "Deposit", icon: "📥", color: "bg-emerald-600" },
    { id: "withdraw", label: "Withdraw", icon: "📤", color: "bg-amber-500" },
    { id: "transfer", label: "Transfer", icon: "🔄", color: "bg-blue-600" },
  ];

  let i = 0;
  let savedData = localStorage.getItem(`atm_user_${initialData[i].name}`);

  {
    /* handling logins */
  }
  function handleAccess() {
    for (i = 0; i <= initialData.length - 1; i++) {
      if (pin === initialData[i].PIN && cardNum === initialData[i].cardNumber) {
        setIsLoggedIn(true);

        let savedData = localStorage.getItem(`atm_user_${initialData[i].name}`);

        if (savedData) {
          setUser(JSON.parse(savedData));
        } else {
          setUser({
            name: initialData[i].name,
            cash: initialData[i].cash,
            transactions: initialData[i].transactions,
          });
        }
        console.log(savedData);
      }
    }
  }

  {
    /* handling logins */
  }
  function handleDeposit(money) {
    const amount = Number(money);
    if (amount <= 0) {
      return;
    }

    setUser((prev) => {
      let newCash = prev.cash;
      let typeLabel = activeAction === "deposit" ? "+" : "-";

      console.log(prev);

      if (activeAction === "deposit") {
        newCash = prev.cash + amount;
      } else if (activeAction === "withdraw") {
        if (prev.cash >= amount) {
          newCash = prev.cash - amount;
        } else {
          alert("Insufficient funds!");
          newCash = prev.cash;
        }
      }

      const newTx = {
        name: reason || `${activeAction} funds`, // Use the reason state!
        date: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "2-digit",
        }),
        amt: `${typeLabel}$${amount}`,
        pos: activeAction === "deposit",
      };

      const updatedUser = {
        ...prev,
        cash: newCash,
        transactions: [newTx, ...(prev.transactions || [])],
      };

      localStorage.setItem(
        `atm_user_${updatedUser.name}`,
        JSON.stringify(updatedUser)
      );
      setActiveAction(null);
      return updatedUser;
    });
  }

  const Login = (
    <>
      <main className="grow flex items-center justify-center p-4">
        <div className="bg-[#1a1a1b] w-full max-w-md p-8 rounded-3xl shadow-2xl border border-white/10 relative overflow-hidden">
          {/* Decorative Glow */}
          <div className="absolute -top-24 -left-24 w-48 h-48 bg-blue-600/10 blur-3xl rounded-full"></div>

          <div className="text-center mb-10">
            <h1 className="text-3xl text-white font-black tracking-tighter mb-2">
              ATM <span className="text-blue-500">HUB</span>
            </h1>
            <p className="text-gray-400 font-medium tracking-widest uppercase text-[10px]">
              Secure Terminal Access
            </p>
          </div>

          <div className="space-y-6">
            {/* Card Number Field */}
            <div>
              <label
                id="card"
                className="block text-xs font-semibold text-gray-500 uppercase mb-2 ml-1"
              >
                Card Number
              </label>
              <input
                type="text"
                placeholder="0000 0000 0000 0000"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-gray-700 focus:outline-none focus:border-blue-500 transition-all font-mono tracking-widest"
                value={cardNum}
                onChange={(e) => {
                  setCardNum(e.target.value);
                }}
              />
            </div>

            {/* PIN/Password Field */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase mb-2 ml-1">
                Security PIN
              </label>
              <input
                type="password"
                placeholder="••••"
                maxLength={4}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-gray-700 focus:outline-none focus:border-blue-500 transition-all text-center text-2xl tracking-[1em]"
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value);
                }}
              />
            </div>

            {/* Submit Button */}
            <button
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-900/20 transition-all active:scale-[0.98] mt-4"
              onClick={() => {
                handleAccess();
              }}
            >
              Authorize Access
            </button>

            {/* Footer Links */}
            <div className="flex justify-between text-xs text-gray-500 px-1">
              <button className="hover:text-white transition">
                Forgot PIN?
              </button>
              <button className="hover:text-white transition">
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </main>
    </>
  );

  {
    /* Dashboard */
  }
  const dashboard = (
    <div className="w-full max-w-5xl mx-auto space-y-6 animate-in fade-in zoom-in-95 duration-500">
      {/* 1. Welcome & Balance Header */}
      <div className="bg-[#1a1a1b] border border-white/10 rounded-[2.5rem] p-10 shadow-2xl relative overflow-hidden">
        {/* Decorative background glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 blur-[100px] rounded-full"></div>

        <div className="relative z-10">
          <p className="text-blue-500 font-bold uppercase tracking-[0.3em] text-[10px] mb-2">
            System Authorized
          </p>
          <h2 className="text-3xl md:text-4xl text-white font-light">
            {greeting},{" "}
            <span className="font-black text-blue-500">{`${user.name}`}</span>
          </h2>

          <div className="mt-12">
            <p className="text-gray-500 text-xs font-medium uppercase tracking-widest">
              Available Funds
            </p>
            <div className="flex items-baseline gap-2">
              <span className="text-6xl font-black text-white tracking-tighter mt-2">
                {`$${user.cash}`}
              </span>
              <span className="text-2xl text-gray-600 font-bold">.00</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Action Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {actions.map((action) => (
          <button
            key={action.id}
            onClick={() => setActiveAction(action.id)}
            className={`${action.color} h-24 rounded-3xl flex items-center justify-center gap-4 text-white font-bold text-lg transition-all hover:scale-[1.02] active:scale-95 shadow-xl`}
          >
            <span className="text-2xl">{action.icon}</span>
            {action.label}
          </button>
        ))}
      </div>

      {/* 3. Dynamic Interaction Panel */}
      {activeAction && (
        <div className="bg-white/5 border border-white/10 rounded-4xl p-8 animate-in slide-in-from-bottom-5 duration-300">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-white text-xl font-bold">
              Confirm {activeAction}
            </h3>
            <button
              onClick={() => setActiveAction(null)}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 text-gray-400 hover:text-white"
            >
              ✕
            </button>
          </div>

          {/* Reason INPUT */}
          <input
            type="text"
            placeholder="ex. atm withdrawal"
            className="w-full bg-[#0f172a] border border-white/10 rounded-2xl py-5 pl-10 pr-6 text-white text-2xl focus:outline-none focus:border-blue-500 transition-all"
            onChange={(e) => {
              setReason(e.target.value);
            }}
          />

          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative grow">
              <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 text-xl">
                $
              </span>
              <input
                type="number"
                placeholder="0.00"
                className="w-full bg-[#0f172a] border border-white/10 rounded-2xl py-5 pl-10 pr-6 text-white text-2xl focus:outline-none focus:border-blue-500 transition-all"
                onChange={(e) => {
                  setDeposit(e.target.value);
                }}
              />
            </div>
            <button
              onClick={() => {
                handleDeposit(deposit);
              }}
              className="bg-blue-600 text-white font-bold px-12 py-5 rounded-2xl hover:bg-blue-500 transition-all shadow-lg shadow-blue-900/20"
            >
              Process Transaction
            </button>
          </div>
        </div>
      )}

      {/* 4. Minimalist History */}
      <div className="bg-[#1a1a1b] rounded-[2.5rem] border border-white/10 p-8 shadow-2xl">
        <h3 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-6 px-2">
          Recent Activity
        </h3>
        <div className="space-y-1">
          {user.transactions && user.transactions.length > 0 ? (
            user.transactions.map((tx, index) => (
              <div
                key={index}
                className="flex justify-between items-center p-5 rounded-2xl hover:bg-white/5 transition"
              >
                <div>
                  <p className="text-white font-bold">{tx.name}</p>
                  <p className="text-gray-500 text-[10px] uppercase font-semibold">
                    {tx.date}
                  </p>
                </div>
                <span
                  className={`font-mono font-bold text-lg ${
                    tx.pos ? "text-emerald-400" : "text-gray-300"
                  }`}
                >
                  {tx.amt}
                </span>
              </div>
            ))
          ) : (
            <div className="text-center py-10 text-gray-600">
              No transactions yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const navBar = (
    <nav className="bg-[#1a1a1b]/80 backdrop-blur-md border-b border-white/10 sticky top-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo Section */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">$</span>
          </div>
          <span className="text-white font-bold text-xl tracking-tighter">
            ATM <span className="text-blue-500">HUB</span>
          </span>
        </div>

        {/* Desktop Links */}
        {isLoggedIn && (
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
            <a href="#" className="hover:text-white transition-colors">
              Dashboard
            </a>
            <button
              onClick={() => {
                setIsLoggedIn(false);
                setCardNum("");
                setPin("");
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full transition-all active:scale-95 shadow-lg shadow-blue-500/20"
            >
              Sign Outs
            </button>
          </div>
        )}

        {/* Mobile Menu Button */}

        {isLoggedIn && (
          <button
            className="md:hidden text-gray-400 hover:text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16m-7 6h7"
                />
              )}
            </svg>
          </button>
        )}
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden pt-4 pb-2 flex flex-col gap-4 text-gray-400 border-t border-white/5 mt-4">
          <a href="#" className="hover:text-white px-2">
            Dashboard
          </a>

          <button
            onClick={() => {
              setIsLoggedIn(false);
              setCardNum("");
              setPin("");
            }}
            className="bg-blue-600 text-white p-3 rounded-xl"
          >
            Sign Out
          </button>
        </div>
      )}
    </nav>
  );
  return (
    <div className="min-h-dvh flex flex-col bg-[#0f172a]">
      {navBar}
      {!isLoggedIn ? Login : dashboard}
    </div>
  );
}

export default App;

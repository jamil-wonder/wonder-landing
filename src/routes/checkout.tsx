import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { ArrowLeft, Lock, Loader2, CheckCircle2, CreditCard } from "lucide-react";

export const Route = createFileRoute("/checkout")({
  validateSearch: (search: Record<string, unknown>) => {
    return {
      billing: (search.billing as string) || "annual",
    };
  },
  head: () => ({
    meta: [
      { title: "Secure Checkout — Wonderscore" },
      { name: "description", content: "Complete your subscription to Wonderscore." },
    ],
  }),
  component: Checkout,
});

function Checkout() {
  const { billing } = Route.useSearch();
  const isAnnual = billing === "annual";
  const navigate = useNavigate();

  const [email, setEmail] = useState("hello@business.com");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [cardName, setCardName] = useState("");
  const [isPaying, setIsPaying] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [countdown, setCountdown] = useState(3);

  const price = isAnnual ? 79 : 99;
  const yearlyTotal = price * 12;

  // Format Card Number (adds spaces every 4 digits)
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = value.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      setCardNumber(parts.join(" "));
    } else {
      setCardNumber(value);
    }
  };

  // Format Expiry Date (MM/YY)
  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    if (value.length > 2) {
      value = value.substring(0, 2) + " / " + value.substring(2, 4);
    }
    setExpiry(value.substring(0, 7));
  };

  // Handle Pay Action
  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setIsPaying(true);

    setTimeout(() => {
      setIsPaying(false);
      setPaymentSuccess(true);
    }, 2000);
  };

  // Countdown and Redirect on Success
  useEffect(() => {
    if (paymentSuccess) {
      const interval = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            navigate({ to: "/" });
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [paymentSuccess, navigate]);

  // Date for trial display (7 days from now)
  const getTrialEndDateString = () => {
    const date = new Date();
    date.setDate(date.getDate() + 7);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  if (paymentSuccess) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 selection:bg-[#635bff] selection:text-white font-sans">
        <div className="max-w-md w-full text-center flex flex-col items-center">
          <div className="relative flex items-center justify-center mb-6">
            {/* Animated Ring */}
            <div className="absolute inset-0 rounded-full bg-emerald-100/50 scale-150 animate-ping" style={{ animationDuration: "2s" }} />
            <CheckCircle2 className="h-20 w-20 text-emerald-500 relative z-10 animate-scale-up" />
          </div>

          <h1 className="text-3xl font-bold text-[#1a1f36] tracking-tight">
            Subscription Activated!
          </h1>
          <p className="mt-3 text-slate-500 text-sm leading-relaxed">
            Thank you for subscribing. Your 7-day free trial of the <strong className="text-slate-800 font-semibold">Growth Plan</strong> has started.
          </p>

          <div className="mt-8 bg-slate-50 border border-slate-100 rounded-xl p-5 w-full text-left space-y-3.5 text-xs text-[#4f5b66]">
            <div className="flex justify-between items-center pb-3.5 border-b border-slate-100">
              <span className="font-semibold text-slate-800">Payment status</span>
              <span className="bg-emerald-50 text-emerald-700 font-bold uppercase tracking-wider px-2 py-0.5 rounded text-[9px]">
                Paid £0.00
              </span>
            </div>
            <div className="flex justify-between">
              <span>Next Invoice Date</span>
              <span className="font-medium text-slate-700">{getTrialEndDateString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Recurring Billing amount</span>
              <span className="font-medium text-slate-700">
                £{price}.00 / month {isAnnual && "(billed annually)"}
              </span>
            </div>
          </div>

          <div className="mt-10 text-xs text-slate-400">
            Redirecting you back to the home page in{" "}
            <span className="font-bold text-slate-600">{countdown}s</span>...
          </div>

          <Link
            to="/"
            className="mt-6 text-sm font-semibold text-[#635bff] hover:text-[#0a2540] transition-colors"
          >
            Go back to homepage now
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col lg:flex-row selection:bg-[#635bff] selection:text-white font-sans text-[#1a1f36]">
      {/* Left Panel: Checkout Summary */}
      <div className="w-full lg:w-[45%] bg-[#f8f9fa] border-b lg:border-b-0 lg:border-r border-[#e3e8ee] px-6 py-10 md:px-12 md:py-16 flex flex-col justify-between lg:h-screen lg:sticky lg:top-0">
        <div>
          {/* Back button */}
          <Link
            to="/signup"
            search={{ url: "" }}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#4f5b66] hover:text-[#1a1f36] transition-colors mb-10 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Wonderscore
          </Link>

          {/* Business branding */}
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
              Wonderscore
            </span>
            <h1 className="mt-1.5 text-2xl font-bold text-[#1a1f36] tracking-tight">
              Growth Plan Subscription
            </h1>

            {/* Price Detail */}
            <div className="mt-5 flex items-baseline gap-1.5">
              <span className="text-5xl font-extrabold text-[#1a1f36] tracking-tight">
                £{price}.00
              </span>
              <span className="text-[#4f5b66] text-sm font-medium">/ month</span>
            </div>

            <p className="mt-2 text-xs text-[#4f5b66] font-medium">
              {isAnnual
                ? `Billed as £${yearlyTotal}.00 annually (saves 20%)`
                : "Billed monthly. Cancel anytime."}
            </p>
          </div>

          {/* Trial Timeline Schedule (Stripe Style) */}
          <div className="mt-10 border-t border-[#e3e8ee] pt-8">
            <h3 className="text-[11px] font-bold text-[#4f5b66] uppercase tracking-wider">
              Subscription Schedule
            </h3>
            <div className="mt-4 relative pl-6 border-l-2 border-[#e3e8ee] space-y-6">
              {/* Point 1: Today */}
              <div className="relative">
                <span className="absolute -left-[31px] top-0.5 rounded-full bg-blue-500 ring-4 ring-[#f8f9fa] h-2.5 w-2.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#1a1f36]">Today</h4>
                  <p className="text-xs text-[#4f5b66] mt-0.5">
                    Your 7-day free trial starts. You won't be charged today.
                  </p>
                  <span className="inline-block mt-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                    Free Trial Active
                  </span>
                </div>
              </div>

              {/* Point 2: Charge Date */}
              <div className="relative">
                <span className="absolute -left-[31px] top-0.5 rounded-full bg-slate-300 ring-4 ring-[#f8f9fa] h-2.5 w-2.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#1a1f36]">
                    {getTrialEndDateString()}
                  </h4>
                  <p className="text-xs text-[#4f5b66] mt-0.5">
                    First charge of £{price}.00 will occur. Cancel before this date to avoid charges.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Invoice breakdown list */}
        <div className="mt-12 pt-8 border-t border-[#e3e8ee]">
          <div className="space-y-3.5 text-xs text-[#4f5b66]">
            <div className="flex justify-between">
              <span>Growth Plan Subscription</span>
              <span>£{price}.00</span>
            </div>
            <div className="flex justify-between text-emerald-600 font-medium">
              <span>7-day free trial discount</span>
              <span>-£{price}.00</span>
            </div>
            <div className="h-px bg-[#e3e8ee] my-2" />
            <div className="flex justify-between text-sm font-bold text-[#1a1f36]">
              <span>Amount due today</span>
              <span>£0.00</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel: Payment Form */}
      <div className="w-full lg:w-[55%] px-6 py-10 md:px-12 md:py-16 flex flex-col justify-center bg-white">
        <form onSubmit={handlePay} className="max-w-md w-full mx-auto space-y-6">
          <h2 className="text-lg font-bold text-[#1a1f36]">Pay with card</h2>

          {/* Form Fields wrapper */}
          <div className="space-y-4">
            {/* Email Address */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#4f5b66]">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-[#e3e8ee] rounded-md px-3 py-2.5 text-sm text-[#1a1f36] bg-white placeholder-slate-400 focus:outline-none focus:border-[#635bff] focus:ring-1 focus:ring-[#635bff] transition-all duration-150"
                placeholder="email@example.com"
              />
            </div>

            {/* Card Information block */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#4f5b66]">
                Card information
              </label>
              <div className="rounded-md border border-[#e3e8ee] divide-y divide-[#e3e8ee] overflow-hidden focus-within:border-[#635bff] focus-within:ring-1 focus-within:ring-[#635bff] transition-all duration-150">
                {/* Card Number Input */}
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={cardNumber}
                    onChange={handleCardNumberChange}
                    className="w-full px-3 py-2.5 text-sm text-[#1a1f36] bg-white placeholder-slate-400 focus:outline-none"
                    placeholder="1234 5678 1234 5678"
                    maxLength={19}
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
                    <CreditCard className="h-5 w-5 text-slate-400" />
                  </div>
                </div>

                {/* Expiry and CVC block */}
                <div className="flex divide-x divide-[#e3e8ee]">
                  <input
                    type="text"
                    required
                    value={expiry}
                    onChange={handleExpiryChange}
                    className="w-1/2 px-3 py-2.5 text-sm text-[#1a1f36] bg-white placeholder-slate-400 focus:outline-none"
                    placeholder="MM / YY"
                    maxLength={7}
                  />
                  <input
                    type="text"
                    required
                    value={cvc}
                    onChange={(e) => setCvc(e.target.value.replace(/[^0-9]/g, "").substring(0, 4))}
                    className="w-1/2 px-3 py-2.5 text-sm text-[#1a1f36] bg-white placeholder-slate-400 focus:outline-none"
                    placeholder="CVC"
                    maxLength={4}
                  />
                </div>
              </div>
            </div>

            {/* Name on Card */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#4f5b66]">
                Name on card
              </label>
              <input
                type="text"
                required
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                className="w-full border border-[#e3e8ee] rounded-md px-3 py-2.5 text-sm text-[#1a1f36] bg-white placeholder-slate-400 focus:outline-none focus:border-[#635bff] focus:ring-1 focus:ring-[#635bff] transition-all duration-150"
                placeholder="Jane Doe"
              />
            </div>

            {/* Country Dropdown */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#4f5b66]">
                Country or region
              </label>
              <select className="w-full border border-[#e3e8ee] rounded-md px-3 py-2.5 text-sm text-[#1a1f36] bg-white focus:outline-none focus:border-[#635bff] focus:ring-1 focus:ring-[#635bff] transition-all duration-150">
                <option>United States</option>
                <option>Canada</option>
                <option>United Kingdom</option>
                <option>Australia</option>
                <option>Germany</option>
                <option>Japan</option>
              </select>
            </div>
          </div>

          {/* Secure transaction notice */}
          <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-2 font-medium">
            <Lock className="h-3 w-3" />
            <span>Secure 256-bit SSL encrypted connection</span>
          </div>

          {/* Checkout Button */}
          <button
            type="submit"
            disabled={isPaying}
            className="w-full py-3 bg-[#635bff] hover:bg-[#0a2540] disabled:bg-[#a3acb9] disabled:cursor-not-allowed text-white font-semibold text-sm rounded-md shadow-sm transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
          >
            {isPaying ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Processing payment...
              </>
            ) : (
              `Start 7-day trial`
            )}
          </button>

          {/* Stripe Terms info */}
          <p className="text-[10px] text-slate-400 text-center leading-relaxed mt-4">
            By subscribing, you authorize Wonderscore to charge your card on file for future billing cycles. You can cancel anytime inside your workspace dashboard.
          </p>
        </form>
      </div>
    </div>
  );
}

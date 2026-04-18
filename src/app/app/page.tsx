"use client";

import { useState } from "react";
import Link from "next/link";

interface LineItem {
  description: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  total: number;
}

interface Quote {
  companyName: string;
  customerName: string;
  customerAddress: string;
  jobTitle: string;
  jobSummary: string;
  lineItems: LineItem[];
  subtotal: number;
  laborTotal: number;
  materialsTotal: number;
  tax: number;
  grandTotal: number;
  estimatedDuration: string;
  validUntil: string;
  terms: string;
  notes: string;
}

const TRADE_TYPES = [
  { value: "HVAC", label: "🌡️ HVAC", emoji: "🌡️" },
  { value: "Plumbing", label: "🔧 Plumbing", emoji: "🔧" },
  { value: "Electrical", label: "⚡ Electrical", emoji: "⚡" },
  { value: "Roofing", label: "🏠 Roofing", emoji: "🏠" },
  { value: "General Contractor", label: "🔨 General", emoji: "🔨" },
  { value: "Painting", label: "🎨 Painting", emoji: "🎨" },
];

const EXAMPLE_JOBS = [
  {
    trade: "HVAC",
    text: "Replace a 5-ton Carrier AC unit on a 2,400 sq ft two-story home. Needs new refrigerant lines, disconnect box, and programmable thermostat. Attic air handler.",
  },
  {
    trade: "Plumbing",
    text: "Repipe entire house from copper to PEX. 3 bed 2 bath, 1,800 sq ft slab foundation. Remove old galvanized supply lines, install new PEX-A with manifold system.",
  },
  {
    trade: "Electrical",
    text: "Panel upgrade from 100A to 200A service. Add 20 new circuits including 2 EV charger circuits in garage, kitchen remodel circuits (2x 20A GFCI), and whole-house surge protector.",
  },
  {
    trade: "Roofing",
    text: "Full roof replacement on 2,200 sq ft ranch home. Remove existing 3-tab shingles, replace rotted decking sections, install GAF Timberline HDZ in Charcoal with ice & water shield.",
  },
];

export default function AppPage() {
  const [jobDescription, setJobDescription] = useState("");
  const [tradeType, setTradeType] = useState("HVAC");
  const [customerName, setCustomerName] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [companyName, setCompanyName] = useState("Your Company");
  const [quote, setQuote] = useState<Quote | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [quoteNumber] = useState(() => `SWB-${Date.now().toString().slice(-6)}`);

  const generateQuote = async () => {
    if (!jobDescription.trim()) {
      setError("Please describe the job first.");
      return;
    }
    setLoading(true);
    setError("");
    setQuote(null);

    try {
      const res = await fetch("/api/generate-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobDescription, tradeType, customerName, customerAddress, companyName }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate quote");
      setQuote(data.quote);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleExample = (example: typeof EXAMPLE_JOBS[0]) => {
    setTradeType(example.trade);
    setJobDescription(example.text);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 bg-orange-500 rounded flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="font-bold text-gray-900">Swiftbid</span>
          </Link>
          <div className="flex items-center gap-3 text-sm">
            <span className="text-gray-400">Quote #{quoteNumber}</span>
            {quote && (
              <button
                onClick={handlePrint}
                className="bg-gray-900 text-white px-4 py-1.5 rounded-lg hover:bg-gray-700 transition-colors text-xs font-medium print:hidden"
              >
                Print / Save PDF
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-6 print:hidden">
        <div className="grid lg:grid-cols-5 gap-6">
          {/* Left: Input Panel */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
              <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <span className="w-6 h-6 bg-orange-100 rounded flex items-center justify-center text-xs">1</span>
                Job Details
              </h2>

              {/* Trade type */}
              <div className="mb-4">
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Trade</label>
                <div className="grid grid-cols-3 gap-2">
                  {TRADE_TYPES.map((t) => (
                    <button
                      key={t.value}
                      onClick={() => setTradeType(t.value)}
                      className={`py-2 px-2 rounded-lg text-xs font-medium transition-all border ${
                        tradeType === t.value
                          ? "bg-orange-50 border-orange-300 text-orange-700"
                          : "border-gray-200 text-gray-600 hover:border-gray-300"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Job description */}
              <div className="mb-4">
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">
                  Describe the job <span className="text-orange-500">*</span>
                </label>
                <textarea
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Example: Replace water heater in a 2,500 sq ft home. 50-gallon gas unit. Currently Bradford White, but open to Rheem. Second floor utility closet, needs new flex connectors and expansion tank..."
                  className="w-full h-36 border border-gray-200 rounded-xl p-3 text-sm text-gray-700 placeholder-gray-300 resize-none focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-300 transition-all"
                />
                <div className="mt-2">
                  <p className="text-xs text-gray-400 mb-2">Try an example:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {EXAMPLE_JOBS.map((ex) => (
                      <button
                        key={ex.trade}
                        onClick={() => handleExample(ex)}
                        className="text-xs bg-gray-50 hover:bg-orange-50 hover:text-orange-600 border border-gray-200 px-2 py-1 rounded-lg transition-colors"
                      >
                        {ex.trade}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Optional fields */}
              <div className="space-y-3 pt-3 border-t border-gray-100">
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 block">Your Company Name</label>
                  <input
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Your Company"
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-200"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 block">Customer Name</label>
                  <input
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="John Smith"
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-200"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 block">Job Address</label>
                  <input
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    placeholder="123 Main St, Austin TX 78701"
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-200"
                  />
                </div>
              </div>
            </div>

            {/* Generate button */}
            <button
              onClick={generateQuote}
              disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white py-4 rounded-xl font-semibold text-base transition-all shadow-md shadow-orange-200 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Generating quote...
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Generate Quote
                </>
              )}
            </button>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-3 text-sm">
                {error}
              </div>
            )}

            {!quote && !loading && (
              <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-sm text-blue-700">
                <p className="font-medium mb-1">💡 Tip</p>
                <p className="text-xs text-blue-600 leading-relaxed">The more detail you provide, the more accurate your quote. Include brand preferences, square footage, access conditions, and any special requirements.</p>
              </div>
            )}
          </div>

          {/* Right: Quote Preview */}
          <div className="lg:col-span-3">
            {loading && (
              <div className="bg-white rounded-2xl border border-gray-100 p-12 shadow-sm flex flex-col items-center justify-center min-h-96">
                <div className="w-12 h-12 border-3 border-orange-200 border-t-orange-500 rounded-full animate-spin mb-4"></div>
                <p className="text-gray-500 font-medium">Building your quote...</p>
                <p className="text-xs text-gray-400 mt-1">Analyzing job scope and pricing</p>
              </div>
            )}

            {!loading && !quote && (
              <div className="bg-white rounded-2xl border border-gray-100 p-12 shadow-sm flex flex-col items-center justify-center min-h-96 text-center">
                <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center text-3xl mb-4">📋</div>
                <h3 className="font-semibold text-gray-700 mb-2">Your quote will appear here</h3>
                <p className="text-sm text-gray-400 max-w-xs">Describe the job on the left and click Generate Quote to create a professional proposal.</p>
              </div>
            )}

            {quote && !loading && <QuotePreview quote={quote} quoteNumber={quoteNumber} />}
          </div>
        </div>
      </div>

      {/* Print view */}
      {quote && <PrintableQuote quote={quote} quoteNumber={quoteNumber} />}
    </div>
  );
}

function QuotePreview({ quote, quoteNumber }: { quote: Quote; quoteNumber: string }) {
  const today = new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden animate-fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white p-6">
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 bg-orange-500 rounded flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="font-bold">{quote.companyName}</span>
            </div>
            <h1 className="text-xl font-bold mb-1">{quote.jobTitle}</h1>
            <p className="text-gray-400 text-sm">{quote.customerName} · {quote.customerAddress}</p>
          </div>
          <div className="text-right">
            <div className="text-xs text-gray-400">QUOTE</div>
            <div className="font-mono font-bold text-lg">#{quoteNumber}</div>
            <div className="text-xs text-gray-400 mt-1">{today}</div>
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="px-6 py-4 bg-orange-50 border-b border-orange-100">
        <p className="text-sm text-gray-700 leading-relaxed">{quote.jobSummary}</p>
      </div>

      {/* Line Items */}
      <div className="p-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 text-xs text-gray-400 uppercase tracking-wider">
              <th className="text-left pb-3 font-semibold">Description</th>
              <th className="text-center pb-3 font-semibold w-16">Qty</th>
              <th className="text-center pb-3 font-semibold w-16">Unit</th>
              <th className="text-right pb-3 font-semibold w-24">Unit Price</th>
              <th className="text-right pb-3 font-semibold w-24">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {quote.lineItems.map((item, i) => (
              <tr key={i} className="py-2">
                <td className="py-2.5 pr-4 text-gray-700">{item.description}</td>
                <td className="py-2.5 text-center text-gray-600">{item.quantity}</td>
                <td className="py-2.5 text-center text-gray-400 text-xs">{item.unit}</td>
                <td className="py-2.5 text-right text-gray-600">${item.unitPrice.toLocaleString()}</td>
                <td className="py-2.5 text-right font-medium text-gray-800">${item.total.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Totals */}
        <div className="mt-6 pt-4 border-t border-gray-100 ml-auto w-64">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-gray-500">
              <span>Materials</span>
              <span>${quote.materialsTotal?.toLocaleString() || "—"}</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>Labor</span>
              <span>${quote.laborTotal?.toLocaleString() || "—"}</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>Tax (8.5%)</span>
              <span>${quote.tax?.toLocaleString() || "—"}</span>
            </div>
            <div className="flex justify-between text-base font-bold text-gray-900 pt-2 border-t border-gray-200">
              <span>Total</span>
              <span className="text-orange-500 text-xl">${quote.grandTotal?.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Footer details */}
        <div className="mt-6 pt-4 border-t border-gray-100 grid grid-cols-2 gap-4 text-xs text-gray-500">
          <div>
            <span className="font-semibold text-gray-700">Estimated Duration: </span>
            {quote.estimatedDuration}
          </div>
          <div>
            <span className="font-semibold text-gray-700">Quote Valid Until: </span>
            {quote.validUntil}
          </div>
          {quote.terms && (
            <div className="col-span-2">
              <span className="font-semibold text-gray-700">Payment Terms: </span>
              {quote.terms}
            </div>
          )}
          {quote.notes && (
            <div className="col-span-2 bg-yellow-50 border border-yellow-100 rounded-lg p-3">
              <span className="font-semibold text-yellow-800">Notes: </span>
              <span className="text-yellow-700">{quote.notes}</span>
            </div>
          )}
        </div>

        {/* CTA */}
        <div className="mt-6 pt-4 border-t border-gray-100 flex gap-3">
          <button
            onClick={() => window.print()}
            className="flex-1 bg-gray-900 text-white py-3 rounded-xl text-sm font-semibold hover:bg-gray-700 transition-colors"
          >
            Print / Save PDF
          </button>
          <button className="flex-1 border border-gray-200 text-gray-700 py-3 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors">
            Copy Link
          </button>
        </div>
      </div>
    </div>
  );
}

function PrintableQuote({ quote, quoteNumber }: { quote: Quote; quoteNumber: string }) {
  const today = new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

  return (
    <div className="hidden print:block p-8 max-w-4xl mx-auto font-sans text-gray-900">
      {/* Print header */}
      <div className="flex justify-between items-start mb-8 pb-6 border-b-2 border-gray-900">
        <div>
          <div className="text-2xl font-bold text-gray-900">{quote.companyName}</div>
          <div className="text-gray-500 text-sm mt-1">Trade Contractor</div>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-orange-500">QUOTE</div>
          <div className="font-mono text-gray-600 mt-1">#{quoteNumber}</div>
          <div className="text-sm text-gray-500">{today}</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-8 mb-8">
        <div>
          <div className="text-xs font-bold text-gray-400 uppercase mb-2">Bill To</div>
          <div className="font-semibold">{quote.customerName}</div>
          <div className="text-gray-600 text-sm">{quote.customerAddress}</div>
        </div>
        <div>
          <div className="text-xs font-bold text-gray-400 uppercase mb-2">Job</div>
          <div className="font-semibold">{quote.jobTitle}</div>
          <div className="text-gray-600 text-sm">Duration: {quote.estimatedDuration}</div>
        </div>
      </div>

      <div className="bg-gray-50 rounded p-4 mb-6 text-sm text-gray-700">
        {quote.jobSummary}
      </div>

      <table className="w-full text-sm mb-6">
        <thead>
          <tr className="bg-gray-900 text-white">
            <th className="text-left p-3">Description</th>
            <th className="text-center p-3 w-16">Qty</th>
            <th className="text-center p-3 w-16">Unit</th>
            <th className="text-right p-3 w-24">Unit Price</th>
            <th className="text-right p-3 w-24">Total</th>
          </tr>
        </thead>
        <tbody>
          {quote.lineItems.map((item, i) => (
            <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
              <td className="p-3">{item.description}</td>
              <td className="p-3 text-center">{item.quantity}</td>
              <td className="p-3 text-center text-gray-500">{item.unit}</td>
              <td className="p-3 text-right">${item.unitPrice.toLocaleString()}</td>
              <td className="p-3 text-right font-medium">${item.total.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex justify-end mb-8">
        <div className="w-64 text-sm space-y-2">
          <div className="flex justify-between"><span className="text-gray-500">Materials:</span><span>${quote.materialsTotal?.toLocaleString()}</span></div>
          <div className="flex justify-between"><span className="text-gray-500">Labor:</span><span>${quote.laborTotal?.toLocaleString()}</span></div>
          <div className="flex justify-between"><span className="text-gray-500">Tax (8.5%):</span><span>${quote.tax?.toLocaleString()}</span></div>
          <div className="flex justify-between font-bold text-base pt-2 border-t-2 border-gray-900">
            <span>TOTAL:</span><span className="text-orange-600">${quote.grandTotal?.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {quote.terms && <p className="text-sm text-gray-600 mb-2"><strong>Payment Terms:</strong> {quote.terms}</p>}
      {quote.notes && <p className="text-sm text-gray-600 mb-2"><strong>Notes:</strong> {quote.notes}</p>}
      <p className="text-sm text-gray-600"><strong>Valid Until:</strong> {quote.validUntil}</p>

      <div className="mt-12 pt-8 border-t border-gray-200 grid grid-cols-2 gap-16">
        <div>
          <div className="border-b border-gray-400 pb-1 mb-1"></div>
          <div className="text-xs text-gray-500">{quote.companyName} — Authorized Signature</div>
        </div>
        <div>
          <div className="border-b border-gray-400 pb-1 mb-1"></div>
          <div className="text-xs text-gray-500">{quote.customerName} — Customer Acceptance</div>
        </div>
      </div>

      <div className="mt-8 text-center text-xs text-gray-400">
        Generated by Swiftbid — AI-powered quoting for trade contractors · swiftbid.ai
      </div>
    </div>
  );
}

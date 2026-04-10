import { Link } from 'react-router-dom'
import { useMemo, useState } from 'react'
import { computeMonthlyPayment } from '../lib/loanMath'

const moneyFormatter = new Intl.NumberFormat('en-PH', {
  style: 'currency',
  currency: 'PHP',
  currencyDisplay: 'symbol',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

const compactMoneyFormatter = new Intl.NumberFormat('en-PH', {
  style: 'currency',
  currency: 'PHP',
  currencyDisplay: 'symbol',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
  notation: 'compact',
})

const MIN_LOAN_AMOUNT = 100000
const MAX_LOAN_AMOUNT = 50000000
const MIN_TERM_MONTHS = 1
const MAX_TERM_MONTHS = 180
const MIN_MONTHLY_RATE = 0.89
const MAX_MONTHLY_RATE = 1.1

const amountPresets = [500000, 1000000, 5000000, 10000000]
const ratePresets = [0.89, 0.95, 1.0, 1.1]
const termPresets = [12, 36, 60, 120, 180]
const whyEstimateCards = [
  {
    title: 'Plan your monthly budget',
  },
  {
    title: 'Adjust anytime',
  },
  {
    title: 'Get a tailored quote',
  },
]

const formatMoney = (value) => moneyFormatter.format(Number(value) || 0)
const formatCompactMoney = (value) => compactMoneyFormatter.format(Number(value) || 0)
const formatMonthlyRatePercent = (value) => new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
}).format(Number(value) || 0)
const formatYears = (value) => {
  const numericValue = Number(value) || 0
  if (Number.isInteger(numericValue)) {
    return `${numericValue} year${numericValue === 1 ? '' : 's'}`
  }

  return `${numericValue.toFixed(1)} years`
}

const clampValue = (value, min, max) => {
  const numericValue = Number(value)
  if (!Number.isFinite(numericValue)) return min
  return Math.min(Math.max(numericValue, min), max)
}

function ControlPanel({
  inputId,
  label,
  helper,
  value,
  minLabel,
  maxLabel,
  numberProps,
  rangeProps,
  presets,
  formatPreset,
  formatValue,
  onPresetSelect,
}) {
  return (
    <div className="rounded-[20px] border border-[#dfe6f3] bg-white p-4 shadow-[0_12px_28px_rgba(15,23,42,0.05)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <label htmlFor={inputId} className="text-xs sm:text-[10px] font-semibold uppercase tracking-[0.2em] text-[#1a1f4e]/55">
            {label}
          </label>
          <p className="mt-1 text-xs sm:text-xs leading-relaxed text-[#56627f]">{helper}</p>
        </div>
        <div className="rounded-full bg-[#eef3ff] px-2.5 py-1 text-xs sm:text-[11px] font-semibold text-[#1a1f4e] whitespace-nowrap">
          {formatValue(value)}
        </div>
      </div>

      <input
        {...numberProps}
        id={inputId}
        className="mt-3 w-full rounded-2xl border border-[#dbe3ff] bg-[#fbfcff] px-4 py-2.5 text-base font-semibold text-[#1a1f4e] outline-none transition-all duration-200 focus:border-red-400 focus:ring-4 focus:ring-red-100"
      />

      <input
        {...rangeProps}
        aria-label={`${label} slider`}
        className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-[#dbe3ff] accent-red-600"
      />

      <div className="mt-2 flex items-center justify-between text-xs sm:text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1a1f4e]/45">
        <span>{minLabel}</span>
        <span>{maxLabel}</span>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {presets.map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => onPresetSelect(preset)}
            className="rounded-full border border-[#d7def3] bg-[#f8fbff] px-2.5 py-1.5 text-xs sm:text-[11px] font-semibold text-[#1a1f4e] transition-all duration-200 hover:border-[#bfcdf8] hover:bg-[#eef4ff] min-h-[40px] flex items-center"
          >
            {formatPreset(preset)}
          </button>
        ))}
      </div>
    </div>
  )
}

function ResultStat({ label, value, accent = false }) {
  return (
    <div className={`rounded-[18px] border p-3.5 ${accent ? 'border-red-200 bg-red-50' : 'border-[#e2e8f0] bg-[#f8fafc]'}`}>
      <p className="text-xs sm:text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1a1f4e]/50">{label}</p>
      <p className={`mt-2 text-base sm:text-lg font-bold leading-tight md:text-xl ${accent ? 'text-red-600' : 'text-[#1a1f4e]'}`}>{value}</p>
    </div>
  )
}

export default function Calculator() {
  const [loanAmount, setLoanAmount] = useState(1000000)
  const [loanAmountInput, setLoanAmountInput] = useState('1000000')
  const [monthlyRatePercent, setMonthlyRatePercent] = useState(0.9)
  const [monthlyRateInput, setMonthlyRateInput] = useState('0.9')
  const [termMonths, setTermMonths] = useState(60)
  const [termMonthsInput, setTermMonthsInput] = useState('60')

  const boundedLoanAmount = clampValue(loanAmount, MIN_LOAN_AMOUNT, MAX_LOAN_AMOUNT)
  const boundedTermMonths = clampValue(termMonths, MIN_TERM_MONTHS, MAX_TERM_MONTHS)
  const boundedMonthlyRatePercent = clampValue(monthlyRatePercent, MIN_MONTHLY_RATE, MAX_MONTHLY_RATE)

  const result = useMemo(() => {
    const monthlyRate = boundedMonthlyRatePercent / 100
    const monthlyPayment = computeMonthlyPayment(boundedLoanAmount, boundedTermMonths, monthlyRate)

    return {
      monthlyPayment,
      years: boundedTermMonths / 12,
    }
  }, [boundedLoanAmount, boundedMonthlyRatePercent, boundedTermMonths])

  const updateLoanAmount = (nextValue) => {
    const clampedValue = clampValue(nextValue, MIN_LOAN_AMOUNT, MAX_LOAN_AMOUNT)
    setLoanAmount(clampedValue)
    setLoanAmountInput(String(clampedValue))
  }

  const updateMonthlyRate = (nextValue) => {
    const clampedValue = clampValue(nextValue, MIN_MONTHLY_RATE, MAX_MONTHLY_RATE)
    setMonthlyRatePercent(clampedValue)
    setMonthlyRateInput(String(clampedValue))
  }

  const updateTermMonths = (nextValue) => {
    const clampedValue = clampValue(nextValue, MIN_TERM_MONTHS, MAX_TERM_MONTHS)
    setTermMonths(clampedValue)
    setTermMonthsInput(String(clampedValue))
  }

  return (
    <div className="bg-[linear-gradient(180deg,#f4f7fb_0%,#edf3fb_100%)]">
      <section className="border-b border-[#e3eaf5] bg-[linear-gradient(180deg,#ffffff_0%,#f7faff_100%)] py-8 md:py-10">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="inline-flex rounded-full bg-red-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-red-600">
                Loan Calculator
              </p>
              <h1 className="mt-3 text-3xl font-bold leading-tight text-[#1a1f4e] md:text-4xl">
                View your loan estimate in one glance.
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#56627f] md:text-base">
                Adjust the amount, monthly rate, and term to instantly update the result.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 lg:min-w-[420px]">
              <div className="rounded-[18px] border border-[#dfe6f3] bg-white p-3.5 shadow-[0_10px_22px_rgba(15,23,42,0.04)]">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1a1f4e]/50">Maximum Loan</p>
                <p className="mt-1.5 text-lg font-bold text-[#1a1f4e]">{formatCompactMoney(MAX_LOAN_AMOUNT)}</p>
              </div>
              <div className="rounded-[18px] border border-[#dfe6f3] bg-white p-3.5 shadow-[0_10px_22px_rgba(15,23,42,0.04)]">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1a1f4e]/50">Rate</p>
                <p className="mt-1.5 text-lg font-bold text-[#1a1f4e]">{formatMonthlyRatePercent(boundedMonthlyRatePercent)}%  Mo.</p>
              </div>
              <div className="rounded-[18px] border border-[#dfe6f3] bg-white p-3.5 shadow-[0_10px_22px_rgba(15,23,42,0.04)]">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1a1f4e]/50">Term</p>
                <p className="mt-1.5 text-lg font-bold text-[#1a1f4e]">{boundedTermMonths} Mo.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-6 md:py-8">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-5 lg:grid-cols-[1.08fr_0.92fr]">
            <div className="rounded-[24px] border border-[#dfe6f3] bg-white p-5 shadow-[0_18px_42px_rgba(15,23,42,0.06)] md:p-6">
              <div className="border-b border-[#e9eef7] pb-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1a1f4e]/50">Calculator</p>
                <h2 className="mt-2 text-xl font-bold text-[#1a1f4e] md:text-2xl">Adjust to your scenario</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#56627f]">
                  Update the fields below to know your estimated monthly payment, total repayment, and finance cost.
                </p>

              </div>

              <div className="mt-5 grid gap-4 xl:grid-cols-2">
                <ControlPanel
                  inputId="loan-amount"
                  label="Loan Amount"
                  helper="Estimated amount to finance."
                  value={boundedLoanAmount}
                  minLabel={formatCompactMoney(MIN_LOAN_AMOUNT)}
                  maxLabel={formatCompactMoney(MAX_LOAN_AMOUNT)}
                  numberProps={{
                    type: 'number',
                    value: loanAmountInput,
                    min: MIN_LOAN_AMOUNT,
                    max: MAX_LOAN_AMOUNT,
                    step: 10000,
                    inputMode: 'numeric',
                    onChange: (e) => {
                      const nextValue = e.target.value
                      setLoanAmountInput(nextValue)
                      if (nextValue === '') return

                      const numericValue = Number(nextValue)
                      if (!Number.isFinite(numericValue)) return
                      setLoanAmount(clampValue(numericValue, MIN_LOAN_AMOUNT, MAX_LOAN_AMOUNT))
                    },
                    onBlur: () => updateLoanAmount(loanAmountInput || MIN_LOAN_AMOUNT),
                  }}
                  rangeProps={{
                    type: 'range',
                    min: MIN_LOAN_AMOUNT,
                    max: MAX_LOAN_AMOUNT,
                    step: 10000,
                    value: boundedLoanAmount,
                    onChange: (e) => updateLoanAmount(e.target.value),
                  }}
                  presets={amountPresets}
                  formatPreset={(preset) => formatCompactMoney(preset)}
                  formatValue={(value) => formatMoney(value)}
                  onPresetSelect={updateLoanAmount}
                />

                <ControlPanel
                  inputId="monthly-rate"
                  label="Monthly Interest Rate"
                  helper="Interest used for this estimate."
                  value={boundedMonthlyRatePercent}
                  minLabel={`${formatMonthlyRatePercent(MIN_MONTHLY_RATE)}%`}
                  maxLabel={`${formatMonthlyRatePercent(MAX_MONTHLY_RATE)}%`}
                  numberProps={{
                    type: 'number',
                    value: monthlyRateInput,
                    min: MIN_MONTHLY_RATE,
                    max: MAX_MONTHLY_RATE,
                    step: 0.01,
                    inputMode: 'decimal',
                    onChange: (e) => {
                      const nextValue = e.target.value
                      setMonthlyRateInput(nextValue)
                      if (nextValue === '') return

                      const numericValue = Number(nextValue)
                      if (!Number.isFinite(numericValue)) return
                      setMonthlyRatePercent(clampValue(numericValue, MIN_MONTHLY_RATE, MAX_MONTHLY_RATE))
                    },
                    onBlur: () => updateMonthlyRate(monthlyRateInput || MIN_MONTHLY_RATE),
                  }}
                  rangeProps={{
                    type: 'range',
                    min: MIN_MONTHLY_RATE,
                    max: MAX_MONTHLY_RATE,
                    step: 0.01,
                    value: boundedMonthlyRatePercent,
                    onChange: (e) => updateMonthlyRate(e.target.value),
                  }}
                  presets={ratePresets}
                  formatPreset={(preset) => `${formatMonthlyRatePercent(preset)}%`}
                  formatValue={(value) => `${formatMonthlyRatePercent(value)}%`}
                  onPresetSelect={updateMonthlyRate}
                />

                <div className="xl:col-span-2">
                  <ControlPanel
                    inputId="loan-term"
                    label="Loan Term"
                    helper="How many months to repay."
                    value={boundedTermMonths}
                    minLabel={`${MIN_TERM_MONTHS} mo`}
                    maxLabel={`${MAX_TERM_MONTHS} mo`}
                    numberProps={{
                      type: 'number',
                      value: termMonthsInput,
                      min: MIN_TERM_MONTHS,
                      max: MAX_TERM_MONTHS,
                      step: 1,
                      inputMode: 'numeric',
                      onChange: (e) => {
                        const nextValue = e.target.value
                        setTermMonthsInput(nextValue)
                        if (nextValue === '') return

                        const numericValue = Number.parseInt(nextValue, 10)
                        if (!Number.isFinite(numericValue)) return
                        setTermMonths(clampValue(numericValue, MIN_TERM_MONTHS, MAX_TERM_MONTHS))
                      },
                      onBlur: () => updateTermMonths(termMonthsInput || MIN_TERM_MONTHS),
                    }}
                    rangeProps={{
                      type: 'range',
                      min: MIN_TERM_MONTHS,
                      max: MAX_TERM_MONTHS,
                      step: 1,
                      value: boundedTermMonths,
                      onChange: (e) => updateTermMonths(e.target.value),
                    }}
                    presets={termPresets}
                    formatPreset={(preset) => `${preset} mo`}
                    formatValue={(value) => `${value} months`}
                    onPresetSelect={updateTermMonths}
                  />
                </div>
              </div>
            </div>

            <div className="rounded-[24px] border border-[#dfe6f3] bg-[linear-gradient(180deg,#ffffff_0%,#f7faff_100%)] p-5 shadow-[0_18px_42px_rgba(15,23,42,0.06)] md:p-6">
              <div className="relative overflow-hidden rounded-[22px] bg-[linear-gradient(135deg,#121c46_0%,#1f3678_56%,#335fc6_100%)] p-5 text-white shadow-[0_16px_34px_rgba(26,31,78,0.22)]">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(125,211,252,0.22),transparent_34%),radial-gradient(circle_at_bottom_left,rgba(248,113,113,0.18),transparent_34%)]" />
                <div className="pointer-events-none absolute -right-6 -top-8 h-24 w-24 rounded-full border border-white/15 bg-white/8" />
                <div className="pointer-events-none absolute bottom-3 right-8 h-6 w-6 rotate-45 rounded-md border border-white/12 bg-white/8" />

                <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div className="max-w-[17rem]">
                    <p className="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/80">
                      Your Starting Monthly Estimate
                    </p>
                    <h2 className="mt-3 text-3xl font-bold leading-none md:text-[2.6rem]">
                      {formatMoney(result.monthlyPayment)}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/76">
                      Based on {formatMoney(boundedLoanAmount)} loan amount at {formatMonthlyRatePercent(boundedMonthlyRatePercent)}% interest rate per month for a total of {boundedTermMonths} months.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 sm:min-w-[180px]">
                    <div className="rounded-2xl border border-white/12 bg-white/10 px-3 py-2.5 backdrop-blur-sm">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/58">Rate</p>
                      <p className="mt-1.5 text-sm font-bold text-white">{formatMonthlyRatePercent(boundedMonthlyRatePercent)}% Months</p>
                    </div>
                    <div className="rounded-2xl border border-white/12 bg-white/10 px-3 py-2.5 backdrop-blur-sm">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/58">Term</p>
                      <p className="mt-1.5 text-sm font-bold text-white">{boundedTermMonths} Months</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <ResultStat label="Chosen Loan Amount" value={formatMoney(boundedLoanAmount)} />
                <ResultStat label="Selected Term" value={`${boundedTermMonths} months`} accent />
                <ResultStat label="Monthly Rate Guide" value={`${formatMonthlyRatePercent(boundedMonthlyRatePercent)}% per month`} />
                <ResultStat label="Equivalent Years" value={formatYears(result.years)} />
              </div>

              <div className="mt-4 rounded-[22px] border border-[#dce5f4] bg-[linear-gradient(180deg,#f8fbff_0%,#f2f6ff_100%)] p-4 shadow-[0_12px_26px_rgba(15,23,42,0.04)]">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1a1f4e]/50">Why this matters</p>
                  </div>

                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {whyEstimateCards.map((card) => (
                    <div
                      key={card.title}
                      className="rounded-[22px] border border-[#d9e3f6] bg-white p-4 shadow-[0_12px_24px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_30px_rgba(15,23,42,0.09)]"
                    >
                      <p className="text-base font-bold leading-snug text-[#1a1f4e]">{card.title}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 rounded-[20px] border border-[#e3eaf5] bg-[#f8fafc] p-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1a1f4e]/50">Important Note</p>
                <p className="mt-2 text-sm leading-relaxed text-[#56627f]">
                  These figures are estimates only. Actual loan payments may vary depending on final approval,
                  fees, and the exact terms offered.
                </p>
              </div>

              <Link
                to="/#inquiry-form"
                className="mt-4 inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-[linear-gradient(135deg,#dc2626_0%,#ef4444_55%,#f97316_100%)] px-6 py-3 text-base font-semibold text-white shadow-[0_12px_26px_rgba(220,38,38,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_34px_rgba(220,38,38,0.28)]"
              >
                Get Your Personalized Quote
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/16">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

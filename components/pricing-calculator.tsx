"use client";

import { useState } from "react";
import Link from "next/link";
import { interpolate as t, type Dictionary } from "@/lib/i18n";
import {
  DISK_GB,
  HOURS_PER_MONTH,
  RAM_MAX_MIB,
  RAM_MIN_MIB,
  RAM_STEP_MIB,
  VCPU_MAX,
  VCPU_MIN,
  calcMonthlyCost,
  formatUsd,
} from "@/lib/pricing";

export default function PricingCalculator({ dict }: { dict: Dictionary }) {
  const [vcpu, setVcpu] = useState("2");
  const [ram, setRam] = useState("2048");
  const [count, setCount] = useState("1");
  const [runHours, setRunHours] = useState(160);
  const [pauseHours, setPauseHours] = useState(320);

  const result = calcMonthlyCost({
    vcpu: +vcpu,
    ramMiB: +ram,
    count: +count,
    runHours,
    pauseHours,
  });
  const { input, recycleHours, billableStorageGb } = result;
  const pct = (h: number) => `${(h / HOURS_PER_MONTH) * 100}%`;

  const handleRunChange = (value: number) => {
    setRunHours(value);
    setPauseHours((p) => Math.min(p, HOURS_PER_MONTH - value));
  };

  return (
    <main className="mx-auto max-w-[640px] px-6 pb-12 pt-[72px] max-[480px]:pt-12">
      <header className="relative mb-12">
        <Link
          href={`/${dict.langSwitch.target}`}
          aria-label={dict.langSwitch.aria}
          className="absolute right-0 top-0 text-[13px] text-ink-soft transition-colors hover:text-accent"
        >
          {dict.langSwitch.label}
        </Link>
        <span className="mb-5 block h-2.5 w-2.5 rounded-full bg-accent" aria-hidden />
        <h1 className="mb-2 text-[28px] font-semibold tracking-[0.02em]">
          {dict.header.title}
        </h1>
        <p className="text-sm text-ink-soft">{dict.header.subtitle}</p>
      </header>

      <section className="mb-12">
        <h2 className="mb-6 text-[13px] font-medium tracking-[0.08em] text-ink-soft">
          {dict.specs.sectionTitle}
        </h2>
        <div className="grid grid-cols-2 gap-6 max-[480px]:grid-cols-1">
          <div>
            <label htmlFor="vcpu" className="mb-2 block text-[13px] text-ink-soft">
              {dict.specs.vcpuLabel}
            </label>
            <input
              type="number"
              id="vcpu"
              min={VCPU_MIN}
              max={VCPU_MAX}
              step={1}
              value={vcpu}
              onChange={(e) => setVcpu(e.target.value)}
              className="w-full rounded-md border border-line bg-paper px-3 py-2.5 text-base tabular-nums transition-colors focus:border-accent focus:outline-none"
            />
            <span className="mt-1.5 block text-xs text-ink-faint">
              {dict.specs.vcpuHint}
            </span>
          </div>
          <div>
            <label htmlFor="ram" className="mb-2 block text-[13px] text-ink-soft">
              {dict.specs.ramLabel}
            </label>
            <input
              type="number"
              id="ram"
              min={RAM_MIN_MIB}
              max={RAM_MAX_MIB}
              step={RAM_STEP_MIB}
              value={ram}
              onChange={(e) => setRam(e.target.value)}
              className="w-full rounded-md border border-line bg-paper px-3 py-2.5 text-base tabular-nums transition-colors focus:border-accent focus:outline-none"
            />
            <span className="mt-1.5 block text-xs text-ink-faint">
              {dict.specs.ramHint}
            </span>
          </div>
          <div>
            <label htmlFor="count" className="mb-2 block text-[13px] text-ink-soft">
              {dict.specs.countLabel}
            </label>
            <input
              type="number"
              id="count"
              min={1}
              step={1}
              value={count}
              onChange={(e) => setCount(e.target.value)}
              className="w-full rounded-md border border-line bg-paper px-3 py-2.5 text-base tabular-nums transition-colors focus:border-accent focus:outline-none"
            />
            <span className="mt-1.5 block text-xs text-ink-faint">
              {t(dict.specs.countHint, { disk: DISK_GB })}
            </span>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="mb-6 text-[13px] font-medium tracking-[0.08em] text-ink-soft">
          {t(dict.lifecycle.sectionTitle, { hours: HOURS_PER_MONTH })}
        </h2>

        <div className="mb-4 flex h-1.5 overflow-hidden" aria-hidden>
          <div className="bg-accent" style={{ width: pct(input.runHours) }} />
          <div className="bg-ink-faint" style={{ width: pct(input.pauseHours) }} />
          <div className="bg-line" style={{ width: pct(recycleHours) }} />
        </div>
        <div className="mb-7 flex gap-5 text-[13px] text-ink-soft">
          <span>
            <i className="mr-1.5 inline-block h-2 w-2 rounded-full bg-accent" />
            {dict.lifecycle.run}
          </span>
          <span>
            <i className="mr-1.5 inline-block h-2 w-2 rounded-full bg-ink-faint" />
            {dict.lifecycle.pause}
          </span>
          <span>
            <i className="mr-1.5 inline-block h-2 w-2 rounded-full bg-line" />
            {dict.lifecycle.recycle}
          </span>
        </div>

        <div className="mb-5">
          <div className="mb-2.5 flex justify-between text-[13px]">
            <span className="text-ink-soft">{dict.lifecycle.run}</span>
            <span className="tabular-nums">
              {t(dict.lifecycle.hours, { n: input.runHours })}
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={HOURS_PER_MONTH}
            step={1}
            value={input.runHours}
            onChange={(e) => handleRunChange(+e.target.value)}
            className="w-full"
            aria-label={dict.lifecycle.runAria}
          />
        </div>

        <div className="mb-5">
          <div className="mb-2.5 flex justify-between text-[13px]">
            <span className="text-ink-soft">{dict.lifecycle.pause}</span>
            <span className="tabular-nums">
              {t(dict.lifecycle.hours, { n: input.pauseHours })}
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={HOURS_PER_MONTH}
            step={1}
            value={input.pauseHours}
            onChange={(e) =>
              setPauseHours(Math.min(+e.target.value, HOURS_PER_MONTH - input.runHours))
            }
            className="w-full"
            aria-label={dict.lifecycle.pauseAria}
          />
        </div>

        <div className="flex justify-between text-[13px] text-ink-soft">
          <span>{dict.lifecycle.recycleNote}</span>
          <span className="tabular-nums text-ink">
            {t(dict.lifecycle.hours, { n: recycleHours })}
          </span>
        </div>
      </section>

      <section className="border-t border-ink" aria-live="polite">
        <dl className="border-b border-line py-5">
          <div className="flex justify-between py-1.5 text-sm">
            <dt className="text-ink-soft">
              {t(dict.result.cpuRow, { hours: input.runHours })}
            </dt>
            <dd className="tabular-nums">{formatUsd(result.cpuCost)}</dd>
          </div>
          <div className="flex justify-between py-1.5 text-sm">
            <dt className="text-ink-soft">
              {t(dict.result.ramRow, { hours: input.runHours })}
            </dt>
            <dd className="tabular-nums">{formatUsd(result.ramCost)}</dd>
          </div>
          <div className="flex justify-between py-1.5 text-sm">
            <dt className="text-ink-soft">
              {t(dict.result.storageRow, { hours: input.pauseHours })} ·{" "}
              {billableStorageGb > 0
                ? t(dict.result.storageOver, { gb: billableStorageGb })
                : dict.result.storageFree}
            </dt>
            <dd className="tabular-nums">{formatUsd(result.storageCost)}</dd>
          </div>
          <div className="flex justify-between py-1.5 text-sm">
            <dt className="text-ink-soft">
              {t(dict.result.recycleRow, { hours: recycleHours })}
            </dt>
            <dd className="tabular-nums">{formatUsd(0)}</dd>
          </div>
        </dl>
        <div className="flex items-baseline justify-between pb-1 pt-5">
          <span className="text-sm">{dict.result.totalLabel}</span>
          <strong className="text-[34px] font-semibold tracking-[-0.01em] text-accent tabular-nums">
            {formatUsd(result.total)}
          </strong>
        </div>
        <p className="text-right text-[13px] text-ink-soft tabular-nums">
          {input.count > 1
            ? t(dict.result.perInstance, { price: formatUsd(result.total / input.count) })
            : t(dict.result.perRunHour, {
                price: formatUsd(input.runHours ? result.total / input.runHours : 0),
              })}
        </p>
      </section>

      <footer className="mt-14 text-xs leading-relaxed text-ink-faint">
        <p>{dict.footer.rates}</p>
        <p>{dict.footer.notes}</p>
      </footer>
    </main>
  );
}

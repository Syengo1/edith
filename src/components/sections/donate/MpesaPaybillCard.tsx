// src/components/sections/donate/MpesaPaybillCard.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import type { DonationImpactTier, MpesaPaybillChannel } from "@/types/domain";

interface MpesaPaybillCardProps {
  channel: MpesaPaybillChannel;
  impactTiers?: DonationImpactTier[];
  className?: string;
}

type CopyField = "business" | "account";

function formatKES(amount: number): string {
  return `KES ${amount.toLocaleString("en-KE")}`;
}

async function copyTextSafe(value: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      // Fall through to legacy selection copy
    }
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = value;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function MpesaPaybillCard({
  channel,
  impactTiers = [],
  className,
}: MpesaPaybillCardProps) {
  const [copiedField, setCopiedField] = useState<CopyField | null>(null);
  const [selectedAmount, setSelectedAmount] = useState<number | null>(
    impactTiers.find((tier) => tier.highlighted)?.amount ?? null
  );
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async (field: CopyField, label: string, value: string) => {
    const copied = await copyTextSafe(value);
    if (!copied) {
      toast.error(`Unable to copy ${label}. Please copy it manually.`);
      return;
    }

    setCopiedField(field);
    toast.success(`${label} copied`, {
      description: value,
    });

    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = setTimeout(() => {
      setCopiedField(null);
    }, 2200);
  };

  const toggleStep = (stepIndex: number) => {
    setCompletedSteps((prev) =>
      prev.includes(stepIndex)
        ? prev.filter((item) => item !== stepIndex)
        : [...prev, stepIndex]
    );
  };

  return (
    <Card
      className={cn(
        "overflow-hidden border-border/90 shadow-lg shadow-brand-navy/5",
        className
      )}
    >
      {/* Top M-PESA brand accent strip */}
      <div
        aria-hidden="true"
        className="h-1.5 w-full bg-gradient-to-r from-brand-green via-brand-cerulean to-brand-gold"
      />

      <CardHeader className="space-y-3 pb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge className="gap-1.5 rounded-full bg-brand-green-soft px-3 py-1 text-xs font-semibold text-brand-green hover:bg-brand-green-soft">
            <Smartphone className="size-3.5" aria-hidden="true" />
            Lipa na M-PESA • Paybill
          </Badge>
          <span className="text-xs font-medium text-muted-foreground">
            Currency: {channel.currency}
          </span>
        </div>

        <div>
          <CardTitle className="font-display text-2xl text-brand-navy sm:text-3xl">
            Give Easily via M-PESA
          </CardTitle>
          <CardDescription className="mt-1.5 text-sm leading-relaxed">
            Copy the Paybill and Account numbers below, then follow the guided
            checklist on your phone.
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Copyable Paybill Credentials */}
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-brand-cerulean/20 bg-brand-cerulean-light/45 p-4">
            <div className="min-w-0">
              <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Business / Paybill No.
              </p>
              <p className="mt-1 font-mono text-2xl font-bold tracking-tight text-brand-navy tabular-nums">
                {channel.businessNumber}
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                handleCopy("business", "Paybill Number", channel.businessNumber)
              }
              aria-label={`Copy Paybill Number ${channel.businessNumber}`}
              className="shrink-0 gap-1.5 border-brand-cerulean/30 bg-background hover:bg-brand-cerulean hover:text-white"
            >
              {copiedField === "business" ? (
                <>
                  <Check
                    className="size-4 text-brand-green"
                    aria-hidden="true"
                  />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="size-4" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-brand-cerulean/20 bg-brand-cerulean-light/45 p-4">
            <div className="min-w-0">
              <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Account Number
              </p>
              <p className="mt-1 break-all font-mono text-base font-bold tracking-tight text-brand-navy tabular-nums sm:text-lg">
                {channel.accountNumber}
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                handleCopy("account", "Account Number", channel.accountNumber)
              }
              aria-label={`Copy Account Number ${channel.accountNumber}`}
              className="shrink-0 gap-1.5 border-brand-cerulean/30 bg-background hover:bg-brand-cerulean hover:text-white"
            >
              {copiedField === "account" ? (
                <>
                  <Check
                    className="size-4 text-brand-green"
                    aria-hidden="true"
                  />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="size-4" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Recipient Verification Callout */}
        <div
          role="note"
          className="flex items-start gap-3 rounded-xl border border-brand-green/25 bg-brand-green-soft/60 px-4 py-3.5"
        >
          <ShieldCheck
            className="mt-0.5 size-5 shrink-0 text-brand-green"
            aria-hidden="true"
          />
          <div className="text-sm leading-snug text-brand-navy">
            <span className="font-semibold">
              Verify recipient before confirming:
            </span>{" "}
            Your M-PESA prompt should display{" "}
            <strong className="font-mono tracking-tight">
              {channel.recipientName}
            </strong>
            .
          </div>
        </div>

        {/* Optional Suggested Amount Selector */}
        {impactTiers.length > 0 && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Optional Giving Guide
              </p>
              {selectedAmount !== null && (
                <button
                  type="button"
                  onClick={() => setSelectedAmount(null)}
                  className="text-xs font-medium text-brand-cerulean underline-offset-4 hover:underline"
                >
                  Use custom amount
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {impactTiers.map((tier) => {
                const isSelected = selectedAmount === tier.amount;

                return (
                  <button
                    key={tier.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedAmount(tier.amount)}
                    className={cn(
                      "rounded-xl border p-3 text-left transition-all",
                      isSelected
                        ? "border-brand-cerulean bg-brand-cerulean-light/70 ring-1 ring-brand-cerulean"
                        : "border-border bg-card hover:border-brand-cerulean/50 hover:bg-muted/50"
                    )}
                  >
                    <p className="font-mono text-sm font-bold text-brand-navy">
                      {formatKES(tier.amount)}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-muted-foreground">
                      {tier.title}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <Separator />

        {/* Interactive Step-by-Step Checklist */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-brand-navy">
              Step-by-Step Instructions
            </h3>
            <span className="text-xs text-muted-foreground" aria-live="polite">
              {completedSteps.length}/{channel.steps.length} completed
            </span>
          </div>

          <ol className="space-y-2">
            {channel.steps.map((step, index) => {
              const isDone = completedSteps.includes(index);
              const isAmountStep =
                selectedAmount !== null &&
                step.toLowerCase().includes("enter the amount");

              return (
                <motion.li key={step} layout transition={{ duration: 0.2 }}>
                  <button
                    type="button"
                    onClick={() => toggleStep(index)}
                    aria-pressed={isDone}
                    className={cn(
                      "flex w-full items-start gap-3 rounded-xl border px-3.5 py-3 text-left text-sm transition-colors",
                      isDone
                        ? "border-brand-green/30 bg-brand-green-soft/40 text-muted-foreground"
                        : "border-border/70 bg-background hover:border-brand-cerulean/40 hover:bg-muted/35"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors",
                        isDone
                          ? "bg-brand-green text-white"
                          : "bg-brand-cerulean-light text-brand-cerulean"
                      )}
                    >
                      {isDone ? (
                        <CheckCircle2 className="size-4" />
                      ) : (
                        index + 1
                      )}
                    </span>

                    <span
                      className={cn(
                        "flex-1 leading-relaxed",
                        isDone && "line-through"
                      )}
                    >
                      {step}
                      {isAmountStep && (
                        <span className="ml-2 inline-flex rounded-md bg-brand-gold-soft px-2 py-0.5 font-mono text-xs font-semibold text-brand-navy no-underline">
                          Suggested: {formatKES(selectedAmount)}
                        </span>
                      )}
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </CardContent>
    </Card>
  );
}
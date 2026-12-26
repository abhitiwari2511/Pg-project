"use client";

import React, { useState } from "react";
import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { toast } from "sonner";
import type { PgId } from "@/types/pg";
import { buildPhoneHref, buildWhatsAppHref } from "@/lib/format";
import { usePgData } from "@/components/providers/pg-data-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const TIME_SLOTS = ["Morning (10–12)", "Afternoon (1–4)", "Evening (5–8)"];

export function VisitScheduler() {
  const { properties, siteConfig } = usePgData();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pgId, setPgId] = useState<PgId>("girls-rohini");
  const [sharing, setSharing] = useState("Double Sharing");
  const [visitDate, setVisitDate] = useState("");
  const [slot, setSlot] = useState(TIME_SLOTS[0]);
  const [note, setNote] = useState("");

  const pg = properties.find((p) => p.id === pgId) ?? properties[0];

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Please enter your name to prepare your WhatsApp message.");
      return;
    }

    const msg = [
      `Hi ${siteConfig.brandName}! I would like to schedule a visit / enquire:`,
      `• Name: ${name.trim()}`,
      phone.trim() ? `• Callback Phone: ${phone.trim()}` : null,
      `• Residence: ${pg.name} — ${pg.area}, Delhi`,
      `• Room Preference: ${sharing}`,
      visitDate ? `• Preferred Visit Date: ${visitDate}` : null,
      `• Preferred Slot: ${slot}`,
      note.trim() ? `• Notes: ${note.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    toast.success("Opening WhatsApp with your pre-filled enquiry!");
    window.open(
      buildWhatsAppHref(siteConfig.whatsapp, msg),
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[2rem] border border-[#D9E8F5] bg-white p-6 sm:p-8 shadow-[0_24px_60px_-30px_rgba(24,78,132,0.24)]"
    >
      <div>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#EE5428]">
          <CalendarCheck className="size-4" />
          Instant WhatsApp Visit Builder
        </span>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0E1418]">
          Plan a quick walkthrough.
        </h2>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-[#526373]">
        Nothing is stored on a server — submitting opens WhatsApp directly with
        your formatted message so you get a fast 24/7 response.
      </p>

      <div className="mt-6 space-y-5">
        <div className="space-y-2">
          <Label>Which PG are you looking for?</Label>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {properties.map((item) => {
              const active = pgId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setPgId(item.id)}
                  className={cn(
                    "flex items-center justify-center gap-2 rounded-2xl border px-4 py-3 text-sm font-semibold transition cursor-pointer",
                    active
                      ? "border-transparent text-white shadow-sm"
                      : "border-[#D9E8F5] bg-[#F5FAFE] text-[#0E1418] hover:border-[#8ABFE8]",
                  )}
                  style={active ? { backgroundColor: item.accentHex } : undefined}
                >
                  {item.name} · {item.area}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="visitor-name">Your Name *</Label>
            <Input
              id="visitor-name"
              placeholder="e.g. Riya / Arjun"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="visitor-phone">Phone (Optional)</Label>
            <Input
              id="visitor-phone"
              type="tel"
              placeholder="+91 98XXX XXXXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Room Preference</Label>
            <div className="flex flex-wrap gap-2">
              {["Triple Sharing", "Double Sharing", "Private Single"].map(
                (type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSharing(type)}
                    className={cn(
                      "rounded-full border px-3 py-1.5 text-xs font-semibold transition cursor-pointer",
                      sharing === type
                        ? "border-[#0E1418] bg-[#0E1418] text-white"
                        : "border-[#D9E8F5] bg-[#F5FAFE] text-[#526373] hover:border-[#8ABFE8]",
                    )}
                  >
                    {type}
                  </button>
                ),
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="visit-date">Preferred Visit Date</Label>
            <Input
              id="visit-date"
              type="date"
              value={visitDate}
              onChange={(e) => setVisitDate(e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label>Preferred Time Slot</Label>
          <div className="flex flex-wrap gap-2">
            {TIME_SLOTS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSlot(s)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer",
                  slot === s
                    ? "border-[#EE5428] bg-[#EE5428] text-white"
                    : "border-[#D9E8F5] bg-[#F5FAFE] text-[#526373] hover:border-[#8ABFE8]",
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="visitor-note">Anything specific? (Optional)</Label>
          <Textarea
            id="visitor-note"
            placeholder="Move-in month, college/office commute, food preferences..."
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button
            type="submit"
            variant="whatsapp"
            size="lg"
            className="flex-1 sm:flex-none"
          >
            <MessageCircle className="size-4" />
            Send Enquiry on WhatsApp
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href={buildPhoneHref(siteConfig.phone)}>
              <Phone className="size-4" />
              Call {siteConfig.phoneDisplay}
            </a>
          </Button>
        </div>
      </div>
    </form>
  );
}

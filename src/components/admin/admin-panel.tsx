"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Lock,
  LogOut,
  Plus,
  RotateCcw,
  Save,
  Trash2,
} from "lucide-react";
import type { AmenityCategory, AmenityItem } from "@/types/pg";
import { useAdminStore } from "@/hooks/use-admin-store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PropertyEditor } from "@/components/admin/property-editor";

const AMENITY_ICONS: AmenityItem["icon"][] = [
  "utensils",
  "wifi",
  "sparkles",
  "clock",
  "droplets",
  "thermometer",
  "flame",
  "cctv",
  "washing",
  "refrigerator",
  "spray",
  "shield",
];

const AMENITY_CATS: Exclude<AmenityCategory, "all">[] = [
  "food",
  "care",
  "essentials",
  "security",
];

export function AdminPanel() {
  const {
    authChecked,
    authed,
    store,
    dirty,
    saving,
    login,
    logout,
    updateStore,
    save,
    reset,
  } = useAdminStore();
  const [pin, setPin] = useState("");
  const [loginBusy, setLoginBusy] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [confirmReset, setConfirmReset] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginBusy(true);
    setLoginError("");
    const result = await login(pin);
    if (!result.ok) {
      setLoginError(result.error || "Incorrect PIN.");
    } else {
      setPin("");
    }
    setLoginBusy(false);
  }

  async function handleReset() {
    if (!confirmReset) {
      setConfirmReset(true);
      setTimeout(() => setConfirmReset(false), 4000);
      return;
    }
    const ok = await reset();
    if (ok) setConfirmReset(false);
  }

  if (!authChecked) {
    return (
      <main className="flex min-h-[80vh] items-center justify-center bg-[#F5FAFE]">
        <Loader2 className="size-6 animate-spin text-[#1F6FD6]" />
      </main>
    );
  }

  if (!authed) {
    return (
      <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-24 pb-16">
        <Image
          src="/images/sky-clouds-hero.jpg"
          alt="Soft blue sky with clouds"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#69AEEA]/26 via-white/25 to-[#F5FAFE]/95" />

        <form
          onSubmit={handleLogin}
          className="relative z-10 w-full max-w-md rounded-[2rem] border border-white/90 bg-white/92 p-8 shadow-[0_28px_72px_-28px_rgba(24,78,132,0.34)] backdrop-blur-xl"
        >
          <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-[#FFF0EB] text-[#EE5428]">
            <Lock className="size-5" />
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#0E1418]">
            Owner{" "}
            <span className="font-display italic font-normal text-[1.15em] text-[#EE5428]">
              Admin Panel
            </span>
          </h1>
          <p className="mt-2 text-sm text-[#526373]">
            Sign in to update addresses, phone numbers, rents, khana menu,
            photos, amenities, and FAQs without editing code.
          </p>

          <div className="mt-6 space-y-2">
            <Label htmlFor="admin-pin">Owner PIN</Label>
            <Input
              id="admin-pin"
              type="password"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="Enter owner PIN"
              autoComplete="current-password"
              required
            />
            {loginError && (
              <p className="text-xs font-medium text-rose-600">{loginError}</p>
            )}
          </div>

          <Button
            type="submit"
            variant="coral"
            size="lg"
            disabled={loginBusy}
            className="mt-6 w-full"
          >
            {loginBusy && <Loader2 className="size-4 animate-spin" />}
            Sign In
          </Button>
        </form>
      </main>
    );
  }

  if (!store) {
    return (
      <main className="flex min-h-[80vh] items-center justify-center bg-[#F5FAFE]">
        <Loader2 className="size-6 animate-spin text-[#1F6FD6]" />
      </main>
    );
  }

  const girlsIdx = store.properties.findIndex((p) => p.id === "girls-rohini");
  const boysIdx = store.properties.findIndex((p) => p.id === "boys-ranibagh");

  return (
    <main className="min-h-screen overflow-x-clip bg-[#F5FAFE] pt-24 pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header & Save Bar (static on phones so it doesn't crowd typing, sticky on tablet+) */}
        <div className="mb-6 flex flex-col gap-3 rounded-[1.5rem] border border-[#D9E8F5] bg-white/92 p-4 shadow-[0_18px_46px_-26px_rgba(24,78,132,0.28)] backdrop-blur-xl sm:sticky sm:top-[78px] sm:z-30 sm:mb-8 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:rounded-[1.75rem]">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-xl font-bold tracking-tight text-[#0E1418]">
              {store.siteConfig.brandName}{" "}
              <span className="font-display italic font-normal text-[1.15em] text-[#EE5428]">
                Owner Panel
              </span>
            </h1>
            {dirty ? (
              <Badge variant="coral">Unsaved changes</Badge>
            ) : (
              <Badge variant="default" className="text-[#169C5E]">
                <CheckCircle2 className="size-3.5" />
                Live &amp; synced
              </Badge>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
            <Button asChild size="sm" variant="outline" className="w-full sm:w-auto">
              <Link href="/" target="_blank">
                View Site
                <ArrowUpRight className="size-3.5" />
              </Link>
            </Button>
            <Button
              type="button"
              size="sm"
              variant={confirmReset ? "girls" : "outline"}
              disabled={saving}
              onClick={handleReset}
              className="w-full sm:w-auto"
            >
              <RotateCcw className="size-3.5" />
              {confirmReset ? "Confirm Reset" : "Reset"}
            </Button>
            <Button
              type="button"
              size="sm"
              variant="coral"
              disabled={saving || !dirty}
              onClick={() => void save()}
              className="w-full sm:w-auto"
            >
              {saving ? (
                <Loader2 className="size-3.5 animate-spin" />
              ) : (
                <Save className="size-3.5" />
              )}
              Save Changes
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => void logout()}
              title="Sign out"
              className="w-full sm:w-auto sm:border-transparent sm:bg-transparent sm:shadow-none"
            >
              <LogOut className="size-4" />
              <span className="sm:hidden">Sign Out</span>
            </Button>
          </div>
        </div>

        {/* Main Editor Tabs — clean 2x3 grid on phones, sleek pill bar on tablet+ */}
        <Tabs defaultValue="brand" className="space-y-6">
          <TabsList className="grid h-auto w-full grid-cols-2 gap-1.5 rounded-3xl p-1.5 sm:flex sm:w-fit sm:flex-wrap sm:gap-1 sm:rounded-full sm:p-1">
            <TabsTrigger value="brand" className="px-3 py-2 text-xs sm:px-4 sm:text-sm">
              Brand &amp; Contact
            </TabsTrigger>
            <TabsTrigger value="girls" className="px-3 py-2 text-xs sm:px-4 sm:text-sm">
              <span className="sm:hidden">Girls PG</span>
              <span className="hidden sm:inline">Girls PG · Rohini</span>
            </TabsTrigger>
            <TabsTrigger value="boys" className="px-3 py-2 text-xs sm:px-4 sm:text-sm">
              <span className="sm:hidden">Boys PG</span>
              <span className="hidden sm:inline">Boys PG · Rani Bagh</span>
            </TabsTrigger>
            <TabsTrigger value="food" className="px-3 py-2 text-xs sm:px-4 sm:text-sm">
              Khana &amp; Menu
            </TabsTrigger>
            <TabsTrigger value="amenities" className="px-3 py-2 text-xs sm:px-4 sm:text-sm">
              Amenities
            </TabsTrigger>
            <TabsTrigger value="faqs" className="px-3 py-2 text-xs sm:px-4 sm:text-sm">
              FAQs
            </TabsTrigger>
          </TabsList>

          {/* 1. BRAND & CONTACT */}
          <TabsContent value="brand" className="space-y-6">
            <section className="rounded-3xl border border-[#D9E8F5] bg-white p-6 space-y-5 shadow-xs">
              <h2 className="text-lg font-bold text-[#0E1418]">
                Brand &amp; 24/7 Contact Numbers
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Brand Name</Label>
                  <Input
                    value={store.siteConfig.brandName}
                    onChange={(e) =>
                      updateStore((prev) => ({
                        ...prev,
                        siteConfig: {
                          ...prev.siteConfig,
                          brandName: e.target.value,
                        },
                      }))
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Availability Text</Label>
                  <Input
                    value={store.siteConfig.availability}
                    onChange={(e) =>
                      updateStore((prev) => ({
                        ...prev,
                        siteConfig: {
                          ...prev.siteConfig,
                          availability: e.target.value,
                        },
                      }))
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Phone Number (tel: digits)</Label>
                  <Input
                    value={store.siteConfig.phone}
                    onChange={(e) =>
                      updateStore((prev) => ({
                        ...prev,
                        siteConfig: {
                          ...prev.siteConfig,
                          phone: e.target.value,
                        },
                      }))
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Phone Display Text</Label>
                  <Input
                    value={store.siteConfig.phoneDisplay}
                    onChange={(e) =>
                      updateStore((prev) => ({
                        ...prev,
                        siteConfig: {
                          ...prev.siteConfig,
                          phoneDisplay: e.target.value,
                        },
                      }))
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>WhatsApp Digits (with country code, no +)</Label>
                  <Input
                    value={store.siteConfig.whatsapp}
                    onChange={(e) =>
                      updateStore((prev) => ({
                        ...prev,
                        siteConfig: {
                          ...prev.siteConfig,
                          whatsapp: e.target.value.replace(/\D/g, ""),
                        },
                      }))
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>WhatsApp Display Text</Label>
                  <Input
                    value={store.siteConfig.whatsappDisplay}
                    onChange={(e) =>
                      updateStore((prev) => ({
                        ...prev,
                        siteConfig: {
                          ...prev.siteConfig,
                          whatsappDisplay: e.target.value,
                        },
                      }))
                    }
                  />
                </div>
              </div>
            </section>

            <section className="rounded-3xl border border-[#D9E8F5] bg-white p-6 space-y-5 shadow-xs">
              <h2 className="text-lg font-bold text-[#0E1418]">
                2-Year Sponsored Trip Banner
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Headline</Label>
                  <Input
                    value={store.siteConfig.loyaltyPerk.title}
                    onChange={(e) =>
                      updateStore((prev) => ({
                        ...prev,
                        siteConfig: {
                          ...prev.siteConfig,
                          loyaltyPerk: {
                            ...prev.siteConfig.loyaltyPerk,
                            title: e.target.value,
                          },
                        },
                      }))
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Highlight Line</Label>
                  <Input
                    value={store.siteConfig.loyaltyPerk.highlight}
                    onChange={(e) =>
                      updateStore((prev) => ({
                        ...prev,
                        siteConfig: {
                          ...prev.siteConfig,
                          loyaltyPerk: {
                            ...prev.siteConfig.loyaltyPerk,
                            highlight: e.target.value,
                          },
                        },
                      }))
                    }
                  />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <Label>Description</Label>
                  <Textarea
                    value={store.siteConfig.loyaltyPerk.description}
                    onChange={(e) =>
                      updateStore((prev) => ({
                        ...prev,
                        siteConfig: {
                          ...prev.siteConfig,
                          loyaltyPerk: {
                            ...prev.siteConfig.loyaltyPerk,
                            description: e.target.value,
                          },
                        },
                      }))
                    }
                  />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <Label>Terms / Disclaimer</Label>
                  <Input
                    value={store.siteConfig.loyaltyPerk.disclaimer}
                    onChange={(e) =>
                      updateStore((prev) => ({
                        ...prev,
                        siteConfig: {
                          ...prev.siteConfig,
                          loyaltyPerk: {
                            ...prev.siteConfig.loyaltyPerk,
                            disclaimer: e.target.value,
                          },
                        },
                      }))
                    }
                  />
                </div>
              </div>
            </section>
          </TabsContent>

          {/* 2. GIRLS PG */}
          <TabsContent value="girls">
            {girlsIdx >= 0 && (
              <PropertyEditor
                property={store.properties[girlsIdx]}
                onChange={(next) =>
                  updateStore((prev) => ({
                    ...prev,
                    properties: prev.properties.map((p, i) =>
                      i === girlsIdx ? next : p,
                    ),
                  }))
                }
              />
            )}
          </TabsContent>

          {/* 3. BOYS PG */}
          <TabsContent value="boys">
            {boysIdx >= 0 && (
              <PropertyEditor
                property={store.properties[boysIdx]}
                onChange={(next) =>
                  updateStore((prev) => ({
                    ...prev,
                    properties: prev.properties.map((p, i) =>
                      i === boysIdx ? next : p,
                    ),
                  }))
                }
              />
            )}
          </TabsContent>

          {/* 4. KHANA & MENU */}
          <TabsContent value="food" className="space-y-6">
            <section className="rounded-3xl border border-[#D9E8F5] bg-white p-6 space-y-5 shadow-xs">
              <h2 className="text-lg font-bold text-[#0E1418]">
                Daily Meal Highlights
              </h2>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {store.mealHighlights.map((meal, idx) => (
                  <div
                    key={meal.id}
                    className="rounded-2xl border border-[#D9E8F5] bg-[#F5FAFE] p-4 space-y-3"
                  >
                    <p className="font-bold text-[#0E1418]">{meal.title}</p>
                    <Input
                      value={meal.time}
                      onChange={(e) =>
                        updateStore((prev) => ({
                          ...prev,
                          mealHighlights: prev.mealHighlights.map((m, i) =>
                            i === idx ? { ...m, time: e.target.value } : m,
                          ),
                        }))
                      }
                      className="h-9 text-xs"
                      placeholder="Timings"
                    />
                    <Input
                      value={meal.subtitle}
                      onChange={(e) =>
                        updateStore((prev) => ({
                          ...prev,
                          mealHighlights: prev.mealHighlights.map((m, i) =>
                            i === idx ? { ...m, subtitle: e.target.value } : m,
                          ),
                        }))
                      }
                      className="h-9 text-xs"
                      placeholder="Subtitle"
                    />
                    <Textarea
                      value={meal.description}
                      onChange={(e) =>
                        updateStore((prev) => ({
                          ...prev,
                          mealHighlights: prev.mealHighlights.map((m, i) =>
                            i === idx
                              ? { ...m, description: e.target.value }
                              : m,
                          ),
                        }))
                      }
                      className="min-h-[82px] text-xs"
                    />
                    <div className="space-y-1">
                      <Label>Sample Dishes (one per line)</Label>
                      <Textarea
                        value={meal.sampleItems.join("\n")}
                        onChange={(e) =>
                          updateStore((prev) => ({
                            ...prev,
                            mealHighlights: prev.mealHighlights.map((m, i) =>
                              i === idx
                                ? {
                                    ...m,
                                    sampleItems: e.target.value
                                      .split("\n")
                                      .map((s) => s.trim())
                                      .filter(Boolean),
                                  }
                                : m,
                            ),
                          }))
                        }
                        className="min-h-[80px] text-xs"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-3xl border border-[#D9E8F5] bg-white p-6 space-y-4 shadow-xs">
              <h2 className="text-lg font-bold text-[#0E1418]">
                7-Day Rotating Menu
              </h2>
              <div className="space-y-2.5">
                {store.weeklyMenu.map((day, idx) => (
                  <div
                    key={day.day}
                    className="grid grid-cols-1 gap-2 rounded-2xl border border-[#D9E8F5] bg-[#F5FAFE] p-3 sm:grid-cols-2 lg:grid-cols-12 items-center"
                  >
                    <span className="font-mono text-xs font-bold text-[#0E1418] sm:col-span-2 lg:col-span-1">
                      {day.day}
                    </span>
                    <Input
                      value={day.breakfast}
                      onChange={(e) =>
                        updateStore((prev) => ({
                          ...prev,
                          weeklyMenu: prev.weeklyMenu.map((d, i) =>
                            i === idx ? { ...d, breakfast: e.target.value } : d,
                          ),
                        }))
                      }
                      placeholder="Breakfast"
                      className="h-9 text-xs lg:col-span-4"
                    />
                    <Input
                      value={day.lunch}
                      onChange={(e) =>
                        updateStore((prev) => ({
                          ...prev,
                          weeklyMenu: prev.weeklyMenu.map((d, i) =>
                            i === idx ? { ...d, lunch: e.target.value } : d,
                          ),
                        }))
                      }
                      placeholder="Lunch"
                      className="h-9 text-xs lg:col-span-3"
                    />
                    <Input
                      value={day.dinner}
                      onChange={(e) =>
                        updateStore((prev) => ({
                          ...prev,
                          weeklyMenu: prev.weeklyMenu.map((d, i) =>
                            i === idx ? { ...d, dinner: e.target.value } : d,
                          ),
                        }))
                      }
                      placeholder="Dinner"
                      className="h-9 text-xs sm:col-span-2 lg:col-span-4"
                    />
                  </div>
                ))}
              </div>
            </section>
          </TabsContent>

          {/* 5. AMENITIES */}
          <TabsContent value="amenities">
            <section className="rounded-3xl border border-[#D9E8F5] bg-white p-6 space-y-5 shadow-xs">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-[#0E1418]">
                  Amenities ({store.amenities.length})
                </h2>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    updateStore((prev) => ({
                      ...prev,
                      amenities: [
                        ...prev.amenities,
                        {
                          id: `amenity-${Date.now()}`,
                          title: "New Facility",
                          shortLabel: "Facility",
                          description: "Brief description of this facility.",
                          icon: "sparkles",
                          category: "essentials",
                          featured: false,
                        },
                      ],
                    }))
                  }
                >
                  <Plus className="size-3.5" />
                  Add Amenity
                </Button>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {store.amenities.map((item, idx) => (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-[#D9E8F5] bg-[#F5FAFE] p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Input
                        value={item.title}
                        onChange={(e) =>
                          updateStore((prev) => ({
                            ...prev,
                            amenities: prev.amenities.map((a, i) =>
                              i === idx ? { ...a, title: e.target.value } : a,
                            ),
                          }))
                        }
                        className="h-9 font-semibold text-sm"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          updateStore((prev) => ({
                            ...prev,
                            amenities: prev.amenities.filter(
                              (_, i) => i !== idx,
                            ),
                          }))
                        }
                        className="rounded-full p-2 text-rose-600 hover:bg-rose-50 cursor-pointer"
                        aria-label="Delete amenity"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                    <Textarea
                      value={item.description}
                      onChange={(e) =>
                        updateStore((prev) => ({
                          ...prev,
                          amenities: prev.amenities.map((a, i) =>
                            i === idx
                              ? { ...a, description: e.target.value }
                              : a,
                          ),
                        }))
                      }
                      className="min-h-[68px] text-xs"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex gap-2">
                        <select
                          value={item.category}
                          onChange={(e) =>
                            updateStore((prev) => ({
                              ...prev,
                              amenities: prev.amenities.map((a, i) =>
                                i === idx
                                  ? {
                                      ...a,
                                      category: e.target
                                        .value as AmenityItem["category"],
                                    }
                                  : a,
                              ),
                            }))
                          }
                          className="h-8 rounded-xl border border-[#D9E8F5] bg-white px-2 text-xs"
                        >
                          {AMENITY_CATS.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                        <select
                          value={item.icon}
                          onChange={(e) =>
                            updateStore((prev) => ({
                              ...prev,
                              amenities: prev.amenities.map((a, i) =>
                                i === idx
                                  ? {
                                      ...a,
                                      icon: e.target
                                        .value as AmenityItem["icon"],
                                    }
                                  : a,
                              ),
                            }))
                          }
                          className="h-8 rounded-xl border border-[#D9E8F5] bg-white px-2 text-xs"
                        >
                          {AMENITY_ICONS.map((ic) => (
                            <option key={ic} value={ic}>
                              {ic}
                            </option>
                          ))}
                        </select>
                      </div>
                      <label className="inline-flex items-center gap-2 text-xs font-medium text-[#526373]">
                        <span>Highlight</span>
                        <Switch
                          checked={Boolean(item.featured)}
                          onCheckedChange={(checked) =>
                            updateStore((prev) => ({
                              ...prev,
                              amenities: prev.amenities.map((a, i) =>
                                i === idx ? { ...a, featured: checked } : a,
                              ),
                            }))
                          }
                        />
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </TabsContent>

          {/* 6. FAQS */}
          <TabsContent value="faqs">
            <section className="rounded-3xl border border-[#D9E8F5] bg-white p-6 space-y-5 shadow-xs">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-[#0E1418]">
                  Frequently Asked Questions
                </h2>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    updateStore((prev) => ({
                      ...prev,
                      faqs: [
                        ...prev.faqs,
                        {
                          id: `faq-${Date.now()}`,
                          question: "New question?",
                          answer: "Answer goes here.",
                        },
                      ],
                    }))
                  }
                >
                  <Plus className="size-3.5" />
                  Add FAQ
                </Button>
              </div>
              <div className="space-y-4">
                {store.faqs.map((faq, idx) => (
                  <div
                    key={faq.id}
                    className="rounded-2xl border border-[#D9E8F5] bg-[#F5FAFE] p-4 space-y-2.5"
                  >
                    <div className="flex items-center gap-2">
                      <Input
                        value={faq.question}
                        onChange={(e) =>
                          updateStore((prev) => ({
                            ...prev,
                            faqs: prev.faqs.map((f, i) =>
                              i === idx
                                ? { ...f, question: e.target.value }
                                : f,
                            ),
                          }))
                        }
                        className="font-semibold text-sm"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          updateStore((prev) => ({
                            ...prev,
                            faqs: prev.faqs.filter((_, i) => i !== idx),
                          }))
                        }
                        className="rounded-full p-2 text-rose-600 hover:bg-rose-50 cursor-pointer"
                        aria-label="Delete FAQ"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                    <Textarea
                      value={faq.answer}
                      onChange={(e) =>
                        updateStore((prev) => ({
                          ...prev,
                          faqs: prev.faqs.map((f, i) =>
                            i === idx ? { ...f, answer: e.target.value } : f,
                          ),
                        }))
                      }
                      className="min-h-[76px] text-sm"
                    />
                  </div>
                ))}
              </div>
            </section>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}

"use client";

import React, { useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ImagePlus,
  Loader2,
  MapPin,
  Plus,
  Trash2,
  Upload,
} from "lucide-react";
import { toast } from "sonner";
import type {
  GalleryPhoto,
  NearbyPlace,
  PropertyData,
  RoomOption,
} from "@/types/pg";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const PHOTO_CATEGORIES: GalleryPhoto["category"][] = [
  "Rooms",
  "Common Area",
  "Kitchen & Food",
  "Washroom",
];

const PLACE_TYPES: NearbyPlace["id"][] = [
  "metro",
  "bus",
  "market",
  "gym",
  "park",
  "hospital",
];

export function PropertyEditor({
  property,
  onChange,
}: {
  property: PropertyData;
  onChange: (next: PropertyData) => void;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [newPhotoUrl, setNewPhotoUrl] = useState("");
  const [newPhotoLabel, setNewPhotoLabel] = useState("");
  const [newPhotoCategory, setNewPhotoCategory] =
    useState<GalleryPhoto["category"]>("Rooms");

  function updateField<K extends keyof PropertyData>(
    key: K,
    value: PropertyData[K],
  ) {
    onChange({ ...property, [key]: value });
  }

  function updateRoom(index: number, patch: Partial<RoomOption>) {
    const rooms = property.rooms.map((r, i) =>
      i === index ? { ...r, ...patch } : r,
    );
    updateField("rooms", rooms);
  }

  function addRoom() {
    const newRoom: RoomOption = {
      id: "double",
      name: "New Room Option",
      occupancy: "2 beds per room",
      monthlyRent: 9500,
      depositNote: "Indicative tariff · Confirm exact rent on call",
      highlights: ["Furnished bed & cupboard", "High-speed Wi-Fi", "Homely meals + daily maid"],
    };
    updateField("rooms", [...property.rooms, newRoom]);
  }

  function removeRoom(index: number) {
    if (property.rooms.length <= 1) {
      toast.error("Keep at least one room option per PG.");
      return;
    }
    updateField(
      "rooms",
      property.rooms.filter((_, i) => i !== index),
    );
  }

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: form,
      });
      const json = await res.json();
      if (!res.ok) {
        toast.error(json.error || "Upload failed");
        return;
      }
      const photo: GalleryPhoto = {
        id: `photo-${Date.now()}`,
        src: json.url,
        alt: `${property.shortName} - ${newPhotoLabel.trim() || "Property photo"}`,
        label: newPhotoLabel.trim() || "New Photo",
        category: newPhotoCategory,
      };
      updateField("gallery", [...property.gallery, photo]);
      setNewPhotoLabel("");
      toast.success("Photo uploaded! Click Save Changes to publish.");
    } catch {
      toast.error("Network error while uploading photo.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  function addPhotoByUrl() {
    const url = newPhotoUrl.trim();
    if (!url) {
      toast.error("Enter an image URL or upload a file.");
      return;
    }
    const photo: GalleryPhoto = {
      id: `photo-${Date.now()}`,
      src: url,
      alt: `${property.shortName} - ${newPhotoLabel.trim() || "Property photo"}`,
      label: newPhotoLabel.trim() || "New Photo",
      category: newPhotoCategory,
    };
    updateField("gallery", [...property.gallery, photo]);
    setNewPhotoUrl("");
    setNewPhotoLabel("");
    toast.success("Photo added to gallery.");
  }

  function movePhoto(index: number, dir: -1 | 1) {
    const target = index + dir;
    if (target < 0 || target >= property.gallery.length) return;
    const copy = [...property.gallery];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    updateField("gallery", copy);
  }

  function updatePhoto(index: number, patch: Partial<GalleryPhoto>) {
    updateField(
      "gallery",
      property.gallery.map((p, i) => (i === index ? { ...p, ...patch } : p)),
    );
  }

  function removePhoto(index: number) {
    if (property.gallery.length <= 1) {
      toast.error("Keep at least one gallery photo.");
      return;
    }
    updateField(
      "gallery",
      property.gallery.filter((_, i) => i !== index),
    );
  }

  function updateNearby(index: number, patch: Partial<NearbyPlace>) {
    updateField(
      "nearby",
      property.nearby.map((n, i) => (i === index ? { ...n, ...patch } : n)),
    );
  }

  function addNearby() {
    updateField("nearby", [
      ...property.nearby,
      {
        id: "metro",
        label: "Landmark",
        name: "Nearby place name",
        distance: "5 min walk",
      },
    ]);
  }

  function removeNearby(index: number) {
    updateField(
      "nearby",
      property.nearby.filter((_, i) => i !== index),
    );
  }

  return (
    <div className="space-y-8">
      {/* Basics & Address */}
      <section className="rounded-3xl border border-[#D9E8F5] bg-white p-6 space-y-5 shadow-xs">
        <div className="flex items-center gap-2.5">
          <span
            className="size-3 rounded-full"
            style={{ backgroundColor: property.accentHex }}
          />
          <h3 className="text-lg font-bold text-[#0E1418]">
            {property.name} · Details &amp; Clickable Address
          </h3>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-1.5">
            <Label>Display Name</Label>
            <Input
              value={property.name}
              onChange={(e) => updateField("name", e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Area</Label>
            <Input
              value={property.area}
              onChange={(e) => updateField("area", e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Availability Badge</Label>
            <Input
              value={property.availabilityBadge}
              onChange={(e) => updateField("availabilityBadge", e.target.value)}
              placeholder="e.g. Few beds open"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label>Short Description (Homepage Card)</Label>
            <Textarea
              value={property.shortDescription}
              onChange={(e) => updateField("shortDescription", e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Page Introduction</Label>
            <Textarea
              value={property.introduction}
              onChange={(e) => updateField("introduction", e.target.value)}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 border-t border-[#E6F0F8] pt-5">
          <div className="space-y-1.5 sm:col-span-2">
            <Label className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5 text-[#EE5428]" />
              Clickable Street Address
            </Label>
            <Input
              value={property.addressLine}
              onChange={(e) => updateField("addressLine", e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Google Maps Share Link (clickable URL)</Label>
            <Input
              value={property.mapsUrl}
              onChange={(e) => updateField("mapsUrl", e.target.value)}
              placeholder="https://www.google.com/maps/..."
            />
          </div>
          <div className="space-y-1.5">
            <Label>Google Maps Embed URL (iframe src)</Label>
            <Input
              value={property.mapsEmbedUrl}
              onChange={(e) => updateField("mapsEmbedUrl", e.target.value)}
              placeholder="https://maps.google.com/maps?...&output=embed"
            />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label>Pre-filled WhatsApp Enquiry Message</Label>
            <Input
              value={property.whatsappMessage}
              onChange={(e) => updateField("whatsappMessage", e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Photo Gallery Manager */}
      <section className="rounded-3xl border border-[#D9E8F5] bg-white p-6 space-y-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-[#0E1418]">Photo Gallery</h3>
            <p className="text-xs text-[#526373]">
              Upload JPG/PNG/WebP photos (max 5 MB) or paste an image URL. First
              photo is used as the cover image.
            </p>
          </div>
          <span className="font-mono text-xs text-[#526373]">
            {property.gallery.length} photos
          </span>
        </div>

        {/* Upload / Add Controls */}
        <div className="grid grid-cols-1 gap-3 rounded-2xl border border-dashed border-[#B9D9F3] bg-[#F5FAFE] p-4 md:grid-cols-2 lg:grid-cols-12 items-end">
          <div className="space-y-1 lg:col-span-3">
            <Label>Caption / Label</Label>
            <Input
              placeholder="e.g. Balcony Room"
              value={newPhotoLabel}
              onChange={(e) => setNewPhotoLabel(e.target.value)}
            />
          </div>
          <div className="space-y-1 lg:col-span-3">
            <Label>Category</Label>
            <select
              value={newPhotoCategory}
              onChange={(e) =>
                setNewPhotoCategory(
                  e.target.value as GalleryPhoto["category"],
                )
              }
              className="flex h-11 w-full rounded-2xl border border-[#D9E8F5] bg-white px-3 text-sm text-[#0E1418] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CA5E8]/25"
            >
              {PHOTO_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1 lg:col-span-4">
            <Label>Image URL (optional)</Label>
            <Input
              placeholder="/images/... or https://..."
              value={newPhotoUrl}
              onChange={(e) => setNewPhotoUrl(e.target.value)}
            />
          </div>
          <div className="flex gap-2 lg:col-span-2">
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={addPhotoByUrl}
              className="h-11 flex-1"
              title="Add from URL"
            >
              <ImagePlus className="size-4" />
            </Button>
            <Button
              type="button"
              size="sm"
              variant="coral"
              disabled={uploading}
              onClick={() => fileInputRef.current?.click()}
              className="h-11 flex-1"
              title="Upload photo file"
            >
              {uploading ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Upload className="size-4" />
              )}
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={handleUpload}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {property.gallery.map((photo, idx) => (
            <div
              key={photo.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#D9E8F5] bg-[#F5FAFE]"
            >
              <div className="relative aspect-[16/10] w-full bg-[#EAF4FC]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="h-full w-full object-cover"
                />
                {idx === 0 && (
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-[#0E1418]/85 px-2.5 py-0.5 text-[10px] font-semibold text-white">
                    Cover
                  </span>
                )}
              </div>
              <div className="space-y-2 p-3">
                <Input
                  value={photo.label}
                  onChange={(e) => updatePhoto(idx, { label: e.target.value })}
                  className="h-9 text-xs"
                />
                <select
                  value={photo.category}
                  onChange={(e) =>
                    updatePhoto(idx, {
                      category: e.target.value as GalleryPhoto["category"],
                    })
                  }
                  className="flex h-9 w-full rounded-2xl border border-[#D9E8F5] bg-white px-3 text-xs text-[#0E1418]"
                >
                  {PHOTO_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <div className="flex items-center justify-between pt-1">
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => movePhoto(idx, -1)}
                      disabled={idx === 0}
                      className="rounded-full border border-[#D9E8F5] bg-white p-1.5 text-[#0E1418] disabled:opacity-35 cursor-pointer"
                      aria-label="Move photo up"
                    >
                      <ArrowUp className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => movePhoto(idx, 1)}
                      disabled={idx === property.gallery.length - 1}
                      className="rounded-full border border-[#D9E8F5] bg-white p-1.5 text-[#0E1418] disabled:opacity-35 cursor-pointer"
                      aria-label="Move photo down"
                    >
                      <ArrowDown className="size-3.5" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removePhoto(idx)}
                    className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-600 hover:bg-rose-100 cursor-pointer"
                  >
                    <Trash2 className="size-3" />
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Room Options & Rent */}
      <section className="rounded-3xl border border-[#D9E8F5] bg-white p-6 space-y-5 shadow-xs">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-bold text-[#0E1418]">
            Room Options &amp; Monthly Rent
          </h3>
          <Button type="button" size="sm" variant="outline" onClick={addRoom}>
            <Plus className="size-3.5" />
            Add Room Type
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {property.rooms.map((room, idx) => (
            <div
              key={`${room.id}-${idx}`}
              className="rounded-2xl border border-[#D9E8F5] bg-[#F5FAFE] p-4 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-[#526373]">
                  Room {idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() => removeRoom(idx)}
                  className="text-rose-600 hover:text-rose-700 cursor-pointer"
                  aria-label="Remove room"
                >
                  <Trash2 className="size-3.5" />
                </button>
              </div>
              <Input
                value={room.name}
                onChange={(e) => updateRoom(idx, { name: e.target.value })}
                placeholder="Room name"
                className="h-9 text-sm font-semibold"
              />
              <div className="grid grid-cols-2 gap-2">
                <Input
                  type="number"
                  value={room.monthlyRent}
                  onChange={(e) =>
                    updateRoom(idx, {
                      monthlyRent: Number(e.target.value) || 0,
                    })
                  }
                  placeholder="Rent ₹"
                  className="h-9 text-xs"
                />
                <Input
                  value={room.occupancy}
                  onChange={(e) =>
                    updateRoom(idx, { occupancy: e.target.value })
                  }
                  placeholder="2 beds/room"
                  className="h-9 text-xs"
                />
              </div>
              <Input
                value={room.badge ?? ""}
                onChange={(e) =>
                  updateRoom(idx, { badge: e.target.value || undefined })
                }
                placeholder="Badge (optional, e.g. Popular)"
                className="h-9 text-xs"
              />
              <div className="space-y-1">
                <Label>Highlights (one per line)</Label>
                <Textarea
                  value={room.highlights.join("\n")}
                  onChange={(e) =>
                    updateRoom(idx, {
                      highlights: e.target.value
                        .split("\n")
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  className="min-h-[82px] text-xs"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* House Rules & Nearby Landmarks */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="lg:col-span-5 rounded-3xl border border-[#D9E8F5] bg-white p-6 space-y-3 shadow-xs">
          <h3 className="text-lg font-bold text-[#0E1418]">
            Key Highlights / Rules
          </h3>
          <p className="text-xs text-[#526373]">One bullet per line.</p>
          <Textarea
            value={property.houseRules.join("\n")}
            onChange={(e) =>
              updateField(
                "houseRules",
                e.target.value
                  .split("\n")
                  .map((s) => s.trim())
                  .filter(Boolean),
              )
            }
            className="min-h-[160px]"
          />
        </section>

        <section className="lg:col-span-7 rounded-3xl border border-[#D9E8F5] bg-white p-6 space-y-4 shadow-xs">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-[#0E1418]">
              Nearby Landmarks
            </h3>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={addNearby}
            >
              <Plus className="size-3.5" />
              Add Place
            </Button>
          </div>
          <div className="space-y-2.5">
            {property.nearby.map((place, idx) => (
              <div
                key={`${place.id}-${idx}`}
                className="grid grid-cols-1 gap-2 rounded-2xl border border-[#D9E8F5] bg-[#F5FAFE] p-3 sm:grid-cols-2 lg:grid-cols-12 items-center"
              >
                <select
                  value={place.id}
                  onChange={(e) =>
                    updateNearby(idx, {
                      id: e.target.value as NearbyPlace["id"],
                    })
                  }
                  className="h-9 rounded-xl border border-[#D9E8F5] bg-white px-2 text-xs lg:col-span-2"
                >
                  {PLACE_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                <Input
                  value={place.label}
                  onChange={(e) => updateNearby(idx, { label: e.target.value })}
                  placeholder="Label"
                  className="h-9 text-xs lg:col-span-3"
                />
                <Input
                  value={place.name}
                  onChange={(e) => updateNearby(idx, { name: e.target.value })}
                  placeholder="Place name"
                  className="h-9 text-xs lg:col-span-4"
                />
                <div className="flex items-center gap-2 lg:col-span-3">
                  <Input
                    value={place.distance}
                    onChange={(e) =>
                      updateNearby(idx, { distance: e.target.value })
                    }
                    placeholder="Distance"
                    className="h-9 text-xs flex-1"
                  />
                  <button
                    type="button"
                    onClick={() => removeNearby(idx)}
                    className="inline-flex shrink-0 items-center justify-center rounded-full p-2 text-rose-600 hover:bg-rose-50 cursor-pointer"
                    aria-label="Remove landmark"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

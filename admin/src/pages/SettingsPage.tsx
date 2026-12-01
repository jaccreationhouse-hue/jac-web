import React, { useState, useEffect } from "react";
import { api } from "@/services/api";
import { resolveMediaUrl } from "@/utils";
import { Button, Input, PageHeader, Textarea } from "@/components/ui/UiPrimitives";
import { Save, Upload } from "lucide-react";

interface SiteSettingsData {
  companyName: string;
  tagline: string;
  officialWebsite: string;
  demoServer: string;
  email: string;
  phone: string;
  whatsappUrl: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  heroTitle: string;
  heroSubtitle: string;
  announcementBanner: string;
  maintenanceMode: boolean;
  founderName: string;
  founderTitle: string;
  founderQuote: string;
  founderPhotoUrl: string;
  socialLinks: {
    linkedin: string;
    instagram: string;
    github: string;
    youtube: string;
  };
}

export function SettingsPage() {
  const [form, setForm] = useState<SiteSettingsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/settings");
        const s = res.data.settings;
        setForm({
          companyName: s.companyName || "",
          tagline: s.tagline || "",
          officialWebsite: s.officialWebsite || "",
          demoServer: s.demoServer || "",
          email: s.email || "",
          phone: s.phone || "",
          whatsappUrl: s.whatsappUrl || "",
          address: s.address || "",
          city: s.city || "",
          state: s.state || "",
          pincode: s.pincode || "",
          heroTitle: s.heroTitle || "",
          heroSubtitle: s.heroSubtitle || "",
          announcementBanner: s.announcementBanner || "",
          maintenanceMode: Boolean(s.maintenanceMode),
          founderName: s.founderName || "John Charles",
          founderTitle: s.founderTitle || "Founder and CEO",
          founderQuote:
            s.founderQuote ||
            "Building a team where thoughtful ideas, bold creativity, and dependable execution come together to create work that matters.",
          founderPhotoUrl: s.founderPhotoUrl || "/assets/team/john-founder.jpg",
          socialLinks: {
            linkedin: s.socialLinks?.linkedin || "",
            instagram: s.socialLinks?.instagram || "",
            github: s.socialLinks?.github || "",
            youtube: s.socialLinks?.youtube || "",
          },
        });
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    setSavedMsg("");
    setErrorMsg("");
    try {
      await api.put("/admin/settings", form);
      setSavedMsg("Site settings and founder spotlight saved successfully.");
    } catch (err: any) {
      setErrorMsg(err.response?.data?.error || "Failed to save site settings.");
    } finally {
      setSaving(false);
    }
  };

  const handleFounderPhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !form) return;
    setUploadingPhoto(true);
    setSavedMsg("");
    setErrorMsg("");
    try {
      const fd = new FormData();
      fd.append("photo", file);
      const res = await api.post("/admin/settings/founder-photo", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (res.data?.founderPhotoUrl) {
        setForm({ ...form, founderPhotoUrl: res.data.founderPhotoUrl });
        setSavedMsg("Founder photo uploaded and updated.");
      }
    } catch (err: any) {
      setErrorMsg(err.response?.data?.error || "Failed to upload founder photo.");
    } finally {
      setUploadingPhoto(false);
    }
  };

  if (loading || !form) {
    return (
      <div className="py-16 text-center text-xs font-mono text-zinc-500">
        Loading settings...
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <PageHeader
        badge="Global Configuration"
        title="Site Settings & Page Content"
        subtitle="Manage founder spotlight, company details, contact channels, home hero copy, and social links."
      />

      {savedMsg && (
        <div className="p-3 rounded bg-zinc-900 border border-white text-xs font-mono text-white">
          {savedMsg}
        </div>
      )}

      {errorMsg && (
        <div className="p-3 rounded bg-red-950/50 border border-red-900 text-xs font-mono text-red-200">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-8">
        {/* Founder Spotlight Section */}
        <div className="bg-[#09090b] border border-zinc-800 rounded-xl p-6 space-y-5">
          <h2 className="text-xs font-mono uppercase tracking-widest text-zinc-400">
            Founder Spotlight (About Us Page)
          </h2>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="w-32 h-32 rounded-xl overflow-hidden border border-zinc-800 bg-black shrink-0">
              <img
                src={resolveMediaUrl(form.founderPhotoUrl)}
                alt={form.founderName}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-3 flex-1 w-full">
              <div className="space-y-1.5">
                <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                  Upload New Founder Photo
                </label>
                <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded bg-zinc-900 border border-zinc-700 hover:border-white text-xs font-mono text-white cursor-pointer transition-colors">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{uploadingPhoto ? "Uploading..." : "Choose Photo"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFounderPhotoUpload}
                    disabled={uploadingPhoto}
                    className="hidden"
                  />
                </label>
              </div>
              <Input
                label="Or Founder Photo URL"
                value={form.founderPhotoUrl}
                onChange={(e) => setForm({ ...form, founderPhotoUrl: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Founder Name"
              value={form.founderName}
              onChange={(e) => setForm({ ...form, founderName: e.target.value })}
            />
            <Input
              label="Founder Title"
              value={form.founderTitle}
              onChange={(e) => setForm({ ...form, founderTitle: e.target.value })}
            />
          </div>
          <Textarea
            label="Founder Quote"
            rows={2}
            value={form.founderQuote}
            onChange={(e) => setForm({ ...form, founderQuote: e.target.value })}
          />
        </div>

        <div className="bg-[#09090b] border border-zinc-800 rounded-xl p-6 space-y-4">
          <h2 className="text-xs font-mono uppercase tracking-widest text-zinc-400">
            Company & Contact Information
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Company Name"
              value={form.companyName}
              onChange={(e) => setForm({ ...form, companyName: e.target.value })}
            />
            <Input
              label="Tagline"
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
            />
            <Input
              label="Official Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <Input
              label="Phone Number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
            <Input
              label="WhatsApp URL"
              value={form.whatsappUrl}
              onChange={(e) => setForm({ ...form, whatsappUrl: e.target.value })}
            />
            <Input
              label="Demo Server URL"
              value={form.demoServer}
              onChange={(e) => setForm({ ...form, demoServer: e.target.value })}
            />
          </div>
          <Textarea
            label="Office Address"
            rows={2}
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
          />
        </div>

        <div className="bg-[#09090b] border border-zinc-800 rounded-xl p-6 space-y-4">
          <h2 className="text-xs font-mono uppercase tracking-widest text-zinc-400">
            Home Page Hero & Banner
          </h2>
          <Input
            label="Hero Headline"
            value={form.heroTitle}
            onChange={(e) => setForm({ ...form, heroTitle: e.target.value })}
          />
          <Textarea
            label="Hero Subtitle"
            rows={2}
            value={form.heroSubtitle}
            onChange={(e) => setForm({ ...form, heroSubtitle: e.target.value })}
          />
          <Input
            label="Top Announcement Banner (leave empty to hide)"
            value={form.announcementBanner}
            onChange={(e) => setForm({ ...form, announcementBanner: e.target.value })}
          />
          <label className="flex items-center gap-2 text-xs font-mono text-zinc-300">
            <input
              type="checkbox"
              checked={form.maintenanceMode}
              onChange={(e) => setForm({ ...form, maintenanceMode: e.target.checked })}
            />
            <span>Maintenance Mode</span>
          </label>
        </div>

        <div className="bg-[#09090b] border border-zinc-800 rounded-xl p-6 space-y-4">
          <h2 className="text-xs font-mono uppercase tracking-widest text-zinc-400">
            Social Channels
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="LinkedIn URL"
              value={form.socialLinks.linkedin}
              onChange={(e) =>
                setForm({ ...form, socialLinks: { ...form.socialLinks, linkedin: e.target.value } })
              }
            />
            <Input
              label="Instagram URL"
              value={form.socialLinks.instagram}
              onChange={(e) =>
                setForm({ ...form, socialLinks: { ...form.socialLinks, instagram: e.target.value } })
              }
            />
            <Input
              label="GitHub URL"
              value={form.socialLinks.github}
              onChange={(e) =>
                setForm({ ...form, socialLinks: { ...form.socialLinks, github: e.target.value } })
              }
            />
            <Input
              label="YouTube URL"
              value={form.socialLinks.youtube}
              onChange={(e) =>
                setForm({ ...form, socialLinks: { ...form.socialLinks, youtube: e.target.value } })
              }
            />
          </div>
        </div>

        <div className="flex justify-end">
          <Button type="submit" isLoading={saving} leftIcon={<Save className="w-3.5 h-3.5" />}>
            Save All Settings
          </Button>
        </div>
      </form>
    </div>
  );
}

import mongoose, { Schema, Document } from "mongoose";

export interface ISiteSetting extends Document {
  key: string;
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
  announcementBanner?: string;
  maintenanceMode: boolean;
  founderName: string;
  founderTitle: string;
  founderQuote: string;
  founderPhotoUrl: string;
  socialLinks: {
    linkedin?: string;
    instagram?: string;
    github?: string;
    youtube?: string;
  };
  updatedAt: Date;
}

const SiteSettingSchema = new Schema<ISiteSetting>(
  {
    key: { type: String, default: "default", unique: true },
    companyName: { type: String, default: "JAC MediaLand IT Solutions" },
    tagline: { type: String, default: "DREAM ZONE" },
    officialWebsite: { type: String, default: "https://www.jacmedialand.com/" },
    demoServer: { type: String, default: "https://service.jacmedialand.com/" },
    email: { type: String, default: "info@jacmedialand.com" },
    phone: { type: String, default: "+91 7338891367" },
    whatsappUrl: { type: String, default: "https://wa.me/917338891367" },
    address: {
      type: String,
      default:
        "NGS Complex, Chennimalai Rd, near Erode Art's and Science College, Rangampalayam, Erode, Tamil Nadu 638009",
    },
    city: { type: String, default: "Erode" },
    state: { type: String, default: "Tamil Nadu" },
    pincode: { type: String, default: "638009" },
    heroTitle: { type: String, default: "Engineering Enterprise Digital Excellence." },
    heroSubtitle: {
      type: String,
      default:
        "Custom web platforms, mobile engineering, UI/UX systems, and strategic digital growth from Erode to global markets.",
    },
    announcementBanner: { type: String, default: "" },
    maintenanceMode: { type: Boolean, default: false },
    founderName: { type: String, default: "John Charles" },
    founderTitle: { type: String, default: "Founder and CEO" },
    founderQuote: {
      type: String,
      default:
        "Building a team where thoughtful ideas, bold creativity, and dependable execution come together to create work that matters.",
    },
    founderPhotoUrl: { type: String, default: "/assets/team/john-founder.jpg" },
    socialLinks: {
      linkedin: { type: String, default: "" },
      instagram: { type: String, default: "" },
      github: { type: String, default: "" },
      youtube: { type: String, default: "" },
    },
  },
  { timestamps: true }
);

export const SiteSetting = mongoose.model<ISiteSetting>("SiteSetting", SiteSettingSchema);

import { Request, Response } from "express";
import { SiteSetting } from "../models/SiteSetting.js";
import { uploadImageWithFallback } from "../utils/uploadImage.js";

export async function getSiteSettings(req: Request, res: Response): Promise<void> {
  try {
    let settings = await SiteSetting.findOne({ key: "default" });
    if (!settings) {
      settings = await SiteSetting.create({ key: "default" });
    }
    res.json({ success: true, settings });
  } catch (error) {
    console.error("Get site settings error:", error);
    res.status(500).json({ success: false, error: "Failed to fetch site settings." });
  }
}

export async function updateSiteSettings(req: Request, res: Response): Promise<void> {
  try {
    const payload = { ...req.body };
    delete payload._id;
    delete payload.key;

    const settings = await SiteSetting.findOneAndUpdate(
      { key: "default" },
      { $set: payload },
      { upsert: true, new: true }
    );
    res.json({ success: true, settings });
  } catch (error) {
    console.error("Update site settings error:", error);
    res.status(500).json({ success: false, error: "Failed to update site settings." });
  }
}

export async function uploadFounderPhoto(req: Request, res: Response): Promise<void> {
  try {
    const file = (req as any).file;
    if (!file) {
      res.status(400).json({ success: false, error: "No image file provided." });
      return;
    }

    const uploaded = await uploadImageWithFallback(file, "jac_founder");
    const settings = await SiteSetting.findOneAndUpdate(
      { key: "default" },
      { $set: { founderPhotoUrl: uploaded.url } },
      { upsert: true, new: true }
    );

    res.json({ success: true, founderPhotoUrl: uploaded.url, settings });
  } catch (error: any) {
    console.error("Upload founder photo error:", error);
    res.status(500).json({
      success: false,
      error: error?.message || "Failed to upload founder photo.",
    });
  }
}

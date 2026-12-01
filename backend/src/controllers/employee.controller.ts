import { Request, Response } from "express";
import { Employee } from "../models/Employee.js";
import { cloudinary } from "../config/cloudinary.js";
import { uploadImageWithFallback } from "../utils/uploadImage.js";

const DESIGNATION_ORDER = [
  "ceo",
  "hr manager",
  "hr executive",
  "team lead",
  "project manager",
  "full-stack developer",
  "frontend developer",
  "backend developer",
  "developer",
  "mobile app developer",
  "devops & cloud engineer",
  "ui/ux designer",
  "brand & visual designer",
  "bde",
  "digital marketing specialist",
  "seo specialist",
  "social media management",
  "videographer",
  "video editing",
  "multimedia",
  "intern / trainee",
];

function getRolePriority(designation?: string): number {
  const d = String(designation || "").trim().toLowerCase();
  const exactIdx = DESIGNATION_ORDER.indexOf(d);
  if (exactIdx !== -1) return exactIdx;

  if (d.includes("ceo") || d.includes("founder") || d.includes("director")) return 0;
  if (d.includes("hr") || d.includes("human resource")) return 1;
  if (d.includes("lead") || d.includes("manager")) return 3;
  if (d.includes("developer") || d.includes("engineer")) return 8;
  if (d.includes("designer") || d.includes("ui/ux")) return 11;
  if (d.includes("bde") || d.includes("business development")) return 13;
  if (d.includes("marketing") || d.includes("seo") || d.includes("social")) return 14;
  if (d.includes("videographer") || d.includes("video") || d.includes("multimedia")) return 17;
  if (d.includes("intern") || d.includes("trainee")) return 20;
  return 99;
}

export async function getPublicTeam(req: Request, res: Response): Promise<void> {
  try {
    const members = await Employee.find({ status: "ACTIVE", showOnTeam: true })
      .select("fullName designation department photoUrl createdAt")
      .sort({ createdAt: 1 });

    members.sort((a, b) => {
      const pDiff = getRolePriority(a.designation) - getRolePriority(b.designation);
      if (pDiff !== 0) return pDiff;
      return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    });

    res.json({ success: true, members });
  } catch (error) {
    console.error("Get public team error:", error);
    res.status(500).json({ success: false, error: "Failed to fetch team members." });
  }
}

export async function getEmployees(req: Request, res: Response): Promise<void> {
  try {
    const { search, status, department } = req.query;
    const query: Record<string, any> = {};

    if (status && status !== "ALL") query.status = String(status);
    if (department && department !== "ALL") query.department = String(department);
    if (search) {
      const regex = new RegExp(String(search), "i");
      query.$or = [
        { fullName: regex },
        { email: regex },
        { employeeId: regex },
        { designation: regex },
        { department: regex },
      ];
    }

    const employees = await Employee.find(query).sort({ createdAt: 1 });
    employees.sort((a, b) => {
      const pDiff = getRolePriority(a.designation) - getRolePriority(b.designation);
      if (pDiff !== 0) return pDiff;
      return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    });

    res.json({ success: true, employees });
  } catch (error) {
    console.error("Get employees error:", error);
    res.status(500).json({ success: false, error: "Failed to fetch employees." });
  }
}

export async function createEmployee(req: Request, res: Response): Promise<void> {
  try {
    const {
      employeeId,
      fullName,
      email,
      phone,
      designation,
      department,
      employmentType,
      status,
      joiningDate,
      salary,
      photoUrl: bodyPhotoUrl,
      showOnTeam,
      sortOrder,
      notes,
    } = req.body;

    const normalizedEmail = String(email).trim().toLowerCase();
    const existingEmail = await Employee.findOne({ email: normalizedEmail });
    if (existingEmail) {
      res.status(409).json({ success: false, error: "An employee with this email already exists." });
      return;
    }

    let finalEmpId = employeeId ? String(employeeId).trim().toUpperCase() : "";
    if (finalEmpId) {
      const existingId = await Employee.findOne({ employeeId: finalEmpId });
      if (existingId) {
        res.status(409).json({ success: false, error: `Employee ID ${finalEmpId} already exists.` });
        return;
      }
    } else {
      const count = await Employee.countDocuments();
      finalEmpId = `JAC-${String(count + 1).padStart(3, "0")}`;
      while (await Employee.findOne({ employeeId: finalEmpId })) {
        finalEmpId = `JAC-${Math.floor(100 + Math.random() * 900)}`;
      }
    }

    let photoUrl: string | undefined = bodyPhotoUrl ? String(bodyPhotoUrl).trim() : undefined;
    let cloudinaryPublicId: string | undefined;
    const file = (req as any).file;
    if (file) {
      const uploaded = await uploadImageWithFallback(file, "jac_team");
      photoUrl = uploaded.url;
      cloudinaryPublicId = uploaded.publicId;
    }

    const employee = await Employee.create({
      employeeId: finalEmpId,
      fullName: String(fullName).trim(),
      email: normalizedEmail,
      phone: phone ? String(phone).trim() : undefined,
      designation: String(designation).trim(),
      department: department ? String(department).trim() : "Engineering",
      employmentType: employmentType || "FULL_TIME",
      status: status || "ACTIVE",
      joiningDate: joiningDate ? new Date(joiningDate) : undefined,
      salary: salary ? String(salary).trim() : undefined,
      photoUrl,
      cloudinaryPublicId,
      showOnTeam: showOnTeam !== undefined ? String(showOnTeam) !== "false" : true,
      sortOrder: sortOrder !== undefined ? Number(sortOrder) : 0,
      notes: notes ? String(notes).trim() : undefined,
    });

    res.status(201).json({ success: true, employee });
  } catch (error: any) {
    console.error("Create employee error:", error);
    res.status(500).json({
      success: false,
      error: error?.message || "Failed to create employee.",
    });
  }
}

export async function updateEmployee(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const employee = await Employee.findById(id);
    if (!employee) {
      res.status(404).json({ success: false, error: "Employee not found." });
      return;
    }

    const {
      employeeId,
      fullName,
      email,
      phone,
      designation,
      department,
      employmentType,
      status,
      joiningDate,
      salary,
      photoUrl: bodyPhotoUrl,
      showOnTeam,
      sortOrder,
      notes,
    } = req.body;

    const file = (req as any).file;
    if (file) {
      if (employee.cloudinaryPublicId) {
        await cloudinary.uploader.destroy(employee.cloudinaryPublicId).catch(() => {});
      }
      const uploaded = await uploadImageWithFallback(file, "jac_team");
      employee.photoUrl = uploaded.url;
      employee.cloudinaryPublicId = uploaded.publicId;
    } else if (bodyPhotoUrl !== undefined) {
      employee.photoUrl = String(bodyPhotoUrl).trim() || undefined;
    }

    if (employeeId) employee.employeeId = String(employeeId).trim().toUpperCase();
    if (fullName !== undefined) employee.fullName = String(fullName).trim();
    if (email !== undefined) employee.email = String(email).trim().toLowerCase();
    if (phone !== undefined) employee.phone = String(phone).trim() || undefined;
    if (designation !== undefined) employee.designation = String(designation).trim();
    if (department !== undefined) employee.department = String(department).trim();
    if (employmentType !== undefined) employee.employmentType = employmentType;
    if (status !== undefined) employee.status = status;
    if (joiningDate !== undefined) {
      employee.joiningDate = joiningDate ? new Date(joiningDate) : undefined;
    }
    if (salary !== undefined) employee.salary = String(salary).trim() || undefined;
    if (showOnTeam !== undefined) employee.showOnTeam = String(showOnTeam) !== "false";
    if (sortOrder !== undefined) employee.sortOrder = Number(sortOrder);
    if (notes !== undefined) employee.notes = String(notes).trim() || undefined;

    await employee.save();
    res.json({ success: true, employee });
  } catch (error) {
    console.error("Update employee error:", error);
    res.status(500).json({ success: false, error: "Failed to update employee." });
  }
}

export async function deleteEmployee(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const employee = await Employee.findById(id);
    if (!employee) {
      res.status(404).json({ success: false, error: "Employee not found." });
      return;
    }
    if (employee.cloudinaryPublicId) {
      await cloudinary.uploader.destroy(employee.cloudinaryPublicId).catch(() => {});
    }
    await Employee.findByIdAndDelete(id);
    res.json({ success: true, message: "Employee deleted successfully." });
  } catch (error) {
    console.error("Delete employee error:", error);
    res.status(500).json({ success: false, error: "Failed to delete employee." });
  }
}

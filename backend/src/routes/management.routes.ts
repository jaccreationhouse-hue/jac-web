import { Router } from "express";
import multer from "multer";
import { authMiddleware, requireRole } from "../middleware/auth.middleware.js";
import { getServices, createService, updateService, deleteService } from "../controllers/service.controller.js";
import {
  getPublicJobs,
  getAllJobs,
  createJob,
  updateJob,
  deleteJob,
  submitApplication,
  getApplications,
  updateApplication,
  deleteApplication,
} from "../controllers/career.controller.js";
import { getPrograms, createProgram, updateProgram, deleteProgram } from "../controllers/program.controller.js";
import {
  getSiteSettings,
  updateSiteSettings,
  uploadFounderPhoto,
} from "../controllers/setting.controller.js";
import {
  getAdminUsers,
  createAdminUser,
  updateAdminUser,
  deleteAdminUser,
} from "../controllers/user.controller.js";
import {
  getPublicTeam,
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from "../controllers/employee.controller.js";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

const router = Router();

// --- Services ---
router.get("/services", getServices);
router.post("/admin/services", authMiddleware, createService);
router.patch("/admin/services/:id", authMiddleware, updateService);
router.delete("/admin/services/:id", authMiddleware, deleteService);

// --- Careers: Jobs & Applications ---
router.get("/careers/jobs", getPublicJobs);
router.post("/careers/apply", submitApplication);
router.get("/admin/jobs", authMiddleware, getAllJobs);
router.post("/admin/jobs", authMiddleware, createJob);
router.patch("/admin/jobs/:id", authMiddleware, updateJob);
router.delete("/admin/jobs/:id", authMiddleware, deleteJob);
router.get("/admin/applications", authMiddleware, getApplications);
router.patch("/admin/applications/:id", authMiddleware, updateApplication);
router.delete("/admin/applications/:id", authMiddleware, deleteApplication);

// --- Programs ---
router.get("/programs", getPrograms);
router.post("/admin/programs", authMiddleware, createProgram);
router.patch("/admin/programs/:id", authMiddleware, updateProgram);
router.delete("/admin/programs/:id", authMiddleware, deleteProgram);

// --- Site Settings ---
router.get("/settings", getSiteSettings);
router.put("/admin/settings", authMiddleware, updateSiteSettings);
router.post("/admin/settings/founder-photo", authMiddleware, upload.single("photo"), uploadFounderPhoto);

// --- Admin Users ---
router.get("/admin/users", authMiddleware, getAdminUsers);
router.post("/admin/users", authMiddleware, requireRole("SUPER_ADMIN"), createAdminUser);
router.patch("/admin/users/:id", authMiddleware, requireRole("SUPER_ADMIN"), updateAdminUser);
router.delete("/admin/users/:id", authMiddleware, requireRole("SUPER_ADMIN"), deleteAdminUser);

// --- Employees & Public Team ---
router.get("/team", getPublicTeam);
router.get("/admin/employees", authMiddleware, getEmployees);
router.post("/admin/employees", authMiddleware, upload.single("photo"), createEmployee);
router.patch("/admin/employees/:id", authMiddleware, upload.single("photo"), updateEmployee);
router.delete("/admin/employees/:id", authMiddleware, deleteEmployee);

export default router;

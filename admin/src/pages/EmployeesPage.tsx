import React, { useState, useEffect } from "react";
import { api } from "@/services/api";
import { Badge, Button, Input, Modal, PageHeader, Textarea } from "@/components/ui/UiPrimitives";
import { Plus, Pencil, Trash2, Download, RefreshCw, User } from "lucide-react";
import { formatDate, resolveMediaUrl } from "@/utils";

interface EmployeeItem {
  _id: string;
  employeeId: string;
  fullName: string;
  email: string;
  phone?: string;
  designation: string;
  department: string;
  employmentType: "FULL_TIME" | "PART_TIME" | "INTERN" | "CONTRACT";
  status: "ACTIVE" | "ON_LEAVE" | "INACTIVE";
  joiningDate?: string;
  salary?: string;
  photoUrl?: string;
  showOnTeam?: boolean;
  sortOrder?: number;
  notes?: string;
  createdAt: string;
}

const DEPARTMENTS = [
  "Executive / Leadership",
  "Human Resources",
  "Engineering",
  "Design",
  "Mobile Engineering",
  "Cloud & Infrastructure",
  "Business Development",
  "Marketing",
  "Media",
  "Operations",
  "Administration",
];

const DESIGNATIONS = [
  "CEO",
  "HR Manager",
  "HR Executive",
  "Team Lead",
  "Project Manager",
  "Full-Stack Developer",
  "Frontend Developer",
  "Backend Developer",
  "Developer",
  "Mobile App Developer",
  "DevOps & Cloud Engineer",
  "UI/UX Designer",
  "Brand & Visual Designer",
  "BDE",
  "Digital Marketing Specialist",
  "SEO Specialist",
  "Social Media Management",
  "Videographer",
  "Video Editing",
  "Multimedia",
  "Intern / Trainee",
];

const EMPTY_FORM = {
  employeeId: "",
  fullName: "",
  email: "",
  phone: "",
  designation: "Full-Stack Developer",
  department: "Engineering",
  employmentType: "FULL_TIME" as EmployeeItem["employmentType"],
  status: "ACTIVE" as EmployeeItem["status"],
  joiningDate: "",
  salary: "",
  photoUrl: "",
  showOnTeam: true,
  sortOrder: 0,
  notes: "",
};

export function EmployeesPage() {
  const [employees, setEmployees] = useState<EmployeeItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [file, setFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const params: Record<string, string> = {};
      if (search) params.search = search;
      if (statusFilter !== "ALL") params.status = statusFilter;
      const res = await api.get("/admin/employees", { params });
      setEmployees(res.data.employees || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, [statusFilter]);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFile(null);
    setError("");
    setModalOpen(true);
  };

  const openEdit = (emp: EmployeeItem) => {
    setEditingId(emp._id);
    setForm({
      employeeId: emp.employeeId,
      fullName: emp.fullName,
      email: emp.email,
      phone: emp.phone || "",
      designation: emp.designation,
      department: emp.department,
      employmentType: emp.employmentType,
      status: emp.status,
      joiningDate: emp.joiningDate ? emp.joiningDate.slice(0, 10) : "",
      salary: emp.salary || "",
      photoUrl: emp.photoUrl || "",
      showOnTeam: emp.showOnTeam !== false,
      sortOrder: emp.sortOrder ?? 0,
      notes: emp.notes || "",
    });
    setFile(null);
    setError("");
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const fd = new FormData();
      if (form.employeeId) fd.append("employeeId", form.employeeId);
      fd.append("fullName", form.fullName);
      fd.append("email", form.email);
      fd.append("phone", form.phone);
      fd.append("designation", form.designation || DESIGNATIONS[0]);
      fd.append("department", form.department || DEPARTMENTS[0]);
      fd.append("employmentType", form.employmentType);
      fd.append("status", form.status);
      if (form.joiningDate) fd.append("joiningDate", form.joiningDate);
      fd.append("salary", form.salary);
      fd.append("photoUrl", form.photoUrl);
      fd.append("showOnTeam", String(form.showOnTeam));
      fd.append("sortOrder", String(form.sortOrder));
      fd.append("notes", form.notes);
      if (file) fd.append("photo", file);

      if (editingId) {
        await api.patch(`/admin/employees/${editingId}`, fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        await api.post("/admin/employees", fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }
      setModalOpen(false);
      fetchEmployees();
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to save employee.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Remove this employee record?")) return;
    await api.delete(`/admin/employees/${id}`);
    setEmployees((prev) => prev.filter((e) => e._id !== id));
  };

  const exportCsv = () => {
    const headers = ["Employee ID", "Name", "Email", "Phone", "Designation", "Department", "Type", "Status", "ShowOnTeam"];
    const rows = employees.map((e) => [
      e.employeeId,
      e.fullName,
      e.email,
      e.phone || "",
      e.designation,
      e.department,
      e.employmentType,
      e.status,
      e.showOnTeam !== false ? "Yes" : "No",
    ]);
    const csv = [headers, ...rows]
      .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `jac-employees-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const statuses = ["ALL", "ACTIVE", "ON_LEAVE", "INACTIVE"];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <PageHeader
        badge="Team Directory"
        title="Employees Management"
        subtitle="Add or edit team members here — active employees marked 'Show on Our Team' appear on the About page."
        actions={
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={exportCsv}
              leftIcon={<Download className="w-3.5 h-3.5" />}
            >
              Export CSV
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={fetchEmployees}
              isLoading={loading}
              leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
            >
              Refresh
            </Button>
            <Button onClick={openCreate} size="sm" leftIcon={<Plus className="w-3.5 h-3.5" />}>
              Add Employee
            </Button>
          </>
        }
      />

      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5 bg-black p-1 rounded border border-zinc-800">
          {statuses.map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded text-xs font-mono uppercase tracking-wider transition-colors ${
                statusFilter === st
                  ? "bg-white text-black font-semibold"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchEmployees();
          }}
          className="flex items-center gap-2 max-w-md w-full"
        >
          <Input
            placeholder="Search by ID, name, email, role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Button type="submit" variant="secondary" size="sm" className="h-10 px-4">
            Search
          </Button>
        </form>
      </div>

      <div className="bg-[#09090b] border border-zinc-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-zinc-800 bg-black text-zinc-400 font-mono uppercase">
                <th className="py-3.5 px-4">ID</th>
                <th className="py-3.5 px-4">Employee</th>
                <th className="py-3.5 px-4">Role & Dept</th>
                <th className="py-3.5 px-4">Our Team</th>
                <th className="py-3.5 px-4">Joined</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-900">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-zinc-500 font-mono">
                    Loading employees...
                  </td>
                </tr>
              ) : employees.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-16 text-center text-zinc-500 font-mono">
                    No employees found. Click &quot;Add Employee&quot; to add one.
                  </td>
                </tr>
              ) : (
                employees.map((emp) => (
                  <tr key={emp._id} className="hover:bg-zinc-950">
                    <td className="py-4 px-4 font-mono text-zinc-300 whitespace-nowrap">
                      {emp.employeeId}
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-zinc-900 border border-zinc-800 overflow-hidden flex items-center justify-center shrink-0">
                          {emp.photoUrl ? (
                            <img
                              src={resolveMediaUrl(emp.photoUrl)}
                              alt={emp.fullName}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <User className="w-4 h-4 text-zinc-500" />
                          )}
                        </div>
                        <div>
                          <div className="font-semibold text-white">{emp.fullName}</div>
                          <div className="text-[11px] font-mono text-zinc-400">{emp.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-zinc-200">{emp.designation}</div>
                      <div className="text-[11px] font-mono text-zinc-500">{emp.department}</div>
                    </td>
                    <td className="py-4 px-4 font-mono text-[11px]">
                      {emp.showOnTeam !== false ? (
                        <span className="text-white">Visible</span>
                      ) : (
                        <span className="text-zinc-500">Hidden</span>
                      )}
                    </td>
                    <td className="py-4 px-4 font-mono text-[11px] text-zinc-400 whitespace-nowrap">
                      {emp.joiningDate ? formatDate(emp.joiningDate) : "—"}
                    </td>
                    <td className="py-4 px-4">
                      <Badge variant={emp.status === "ACTIVE" ? "active" : "muted"}>
                        {emp.status}
                      </Badge>
                    </td>
                    <td className="py-4 px-4 text-right space-x-2 whitespace-nowrap">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openEdit(emp)}
                        leftIcon={<Pencil className="w-3 h-3" />}
                      >
                        Edit
                      </Button>
                      <button
                        onClick={() => handleDelete(emp._id)}
                        className="p-1.5 text-zinc-500 hover:text-white"
                        title="Delete Employee"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        subtitle="Team Directory"
        title={editingId ? "Edit Employee" : "Add New Employee"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 rounded bg-red-950/50 border border-red-900 text-xs font-mono text-red-200">
              {error}
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Employee ID (auto if blank)"
              placeholder="JAC-007"
              value={form.employeeId}
              onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
            />
            <Input
              label="Full Name"
              required
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Email"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <Input
              label="Phone"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                Designation / Role
              </label>
              <select
                required
                value={form.designation}
                onChange={(e) => setForm({ ...form, designation: e.target.value })}
                className="w-full h-10 px-3 rounded bg-black border border-zinc-800 text-xs text-white focus:outline-none focus:border-white"
              >
                {!DESIGNATIONS.includes(form.designation) && form.designation && (
                  <option value={form.designation}>{form.designation}</option>
                )}
                {DESIGNATIONS.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                Department
              </label>
              <select
                required
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
                className="w-full h-10 px-3 rounded bg-black border border-zinc-800 text-xs text-white focus:outline-none focus:border-white"
              >
                {!DEPARTMENTS.includes(form.department) && form.department && (
                  <option value={form.department}>{form.department}</option>
                )}
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                Employment Type
              </label>
              <select
                value={form.employmentType}
                onChange={(e) =>
                  setForm({
                    ...form,
                    employmentType: e.target.value as EmployeeItem["employmentType"],
                  })
                }
                className="w-full h-10 px-3 rounded bg-black border border-zinc-800 text-xs text-white"
              >
                <option value="FULL_TIME">FULL_TIME</option>
                <option value="PART_TIME">PART_TIME</option>
                <option value="INTERN">INTERN</option>
                <option value="CONTRACT">CONTRACT</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                Status
              </label>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({ ...form, status: e.target.value as EmployeeItem["status"] })
                }
                className="w-full h-10 px-3 rounded bg-black border border-zinc-800 text-xs text-white"
              >
                <option value="ACTIVE">ACTIVE</option>
                <option value="ON_LEAVE">ON_LEAVE</option>
                <option value="INACTIVE">INACTIVE</option>
              </select>
            </div>
          </div>
          <Input
            label="Photo URL (or upload file below)"
            placeholder="https://... or /assets/team/photo.png"
            value={form.photoUrl}
            onChange={(e) => setForm({ ...form, photoUrl: e.target.value })}
          />
          <div className="space-y-1.5">
            <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400">
              Upload Portrait Photo (Cloudinary)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="text-xs text-zinc-400 file:mr-3 file:py-1.5 file:px-3 file:rounded file:border file:border-zinc-700 file:bg-zinc-900 file:text-white file:text-xs file:font-mono"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Joining Date"
              type="date"
              value={form.joiningDate}
              onChange={(e) => setForm({ ...form, joiningDate: e.target.value })}
            />
            <Input
              label="Compensation / Salary (optional)"
              value={form.salary}
              onChange={(e) => setForm({ ...form, salary: e.target.value })}
            />
          </div>
          <label className="flex items-center gap-2 text-xs font-mono text-zinc-300">
            <input
              type="checkbox"
              checked={form.showOnTeam}
              onChange={(e) => setForm({ ...form, showOnTeam: e.target.checked })}
            />
            <span>Show on &quot;Our Team&quot; (About Us page)</span>
          </label>
          <Textarea
            label="Internal Notes (optional)"
            rows={2}
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
          />
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" isLoading={saving}>
              {editingId ? "Update Employee" : "Create Employee"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

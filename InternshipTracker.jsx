import { useState, useMemo } from "react";

const STATUS_META = {
  wishlist:  { label: "Wishlist",   color: "#EEEDFE", text: "#3C3489" },
  applied:   { label: "Applied",    color: "#E6F1FB", text: "#0C447C" },
  interview: { label: "Interview",  color: "#FAEEDA", text: "#633806" },
  offer:     { label: "Offer",      color: "#EAF3DE", text: "#27500A" },
  rejected:  { label: "Rejected",   color: "#FCEBEB", text: "#791F1F" },
  ghosted:   { label: "Ghosted",    color: "#F1EFE8", text: "#444441" },
};

const STATUSES = Object.keys(STATUS_META);
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

const SAMPLE_APPS = [
  { id:1, company:"Google",    role:"SWE Intern",      status:"interview", deadline:"2026-06-20", location:"Mountain View, CA", notes:"Phone screen done, onsite scheduled" },
  { id:2, company:"Stripe",    role:"Product Intern",  status:"applied",   deadline:"2026-06-10", location:"Remote",            notes:"Applied via referral" },
  { id:3, company:"Notion",    role:"Design Intern",   status:"offer",     deadline:"2026-05-30", location:"San Francisco, CA", notes:"Offer: $45/hr" },
  { id:4, company:"Anthropic", role:"Research Intern", status:"applied",   deadline:"2026-07-01", location:"San Francisco, CA", notes:"" },
  { id:5, company:"Figma",     role:"Engineering Intern", status:"rejected", deadline:"2026-05-15", location:"Remote",          notes:"Got rejection email" },
  { id:6, company:"Linear",    role:"Growth Intern",   status:"wishlist",  deadline:"2026-07-15", location:"Remote",            notes:"Need to find referral" },
];

function fmtDate(d) {
  if (!d) return "—";
  const [, m, day] = d.split("-");
  return `${MONTHS[parseInt(m) - 1]} ${parseInt(day)}`;
}

function deadlineStyle(d) {
  if (!d) return {};
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const dl = new Date(d);
  const diff = (dl - today) / 86400000;
  if (diff < 0) return { color: "#A32D2D", fontWeight: 500 };
  if (diff <= 7) return { color: "#BA7517", fontWeight: 500 };
  return {};
}

function Badge({ status }) {
  const meta = STATUS_META[status] || STATUS_META.applied;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", fontSize: 12, fontWeight: 500,
      padding: "3px 9px", borderRadius: 999,
      background: meta.color, color: meta.text,
    }}>
      {meta.label}
    </span>
  );
}

function StatCard({ label, value }) {
  return (
    <div style={{ background: "#f5f5f3", borderRadius: 8, padding: "14px 16px" }}>
      <div style={{ fontSize: 12, color: "#888", marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 500 }}>{value}</div>
    </div>
  );
}

const EMPTY_FORM = { company: "", role: "", status: "applied", deadline: "", location: "", notes: "" };

function Modal({ initial, onSave, onClose }) {
  const [form, setForm] = useState(initial || EMPTY_FORM);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  function handleSave() {
    if (!form.company.trim() || !form.role.trim()) {
      alert("Company and role are required.");
      return;
    }
    onSave(form);
  }

  const inputStyle = {
    width: "100%", fontSize: 14, padding: "8px 10px",
    border: "0.5px solid #ccc", borderRadius: 8,
    background: "#fff", color: "#111", outline: "none",
    fontFamily: "inherit",
  };
  const labelStyle = { display: "block", fontSize: 12, color: "#888", marginBottom: 5 };
  const fieldStyle = { marginBottom: 14 };

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, background: "rgba(0,0,0,0.35)",
        display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#fff", borderRadius: 12, border: "0.5px solid #ddd",
          padding: 24, width: "100%", maxWidth: 420, margin: "0 16px",
        }}
      >
        <h2 style={{ fontSize: 16, fontWeight: 500, marginBottom: 20 }}>
          {initial ? "Edit application" : "Add application"}
        </h2>

        <div style={fieldStyle}><label style={labelStyle}>Company</label>
          <input style={inputStyle} value={form.company} onChange={set("company")} placeholder="e.g. Google" />
        </div>
        <div style={fieldStyle}><label style={labelStyle}>Role</label>
          <input style={inputStyle} value={form.role} onChange={set("role")} placeholder="e.g. SWE Intern" />
        </div>
        <div style={fieldStyle}><label style={labelStyle}>Status</label>
          <select style={inputStyle} value={form.status} onChange={set("status")}>
            {STATUSES.map((s) => <option key={s} value={s}>{STATUS_META[s].label}</option>)}
          </select>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <div style={fieldStyle}><label style={labelStyle}>Deadline</label>
            <input style={inputStyle} type="date" value={form.deadline} onChange={set("deadline")} />
          </div>
          <div style={fieldStyle}><label style={labelStyle}>Location</label>
            <input style={inputStyle} value={form.location} onChange={set("location")} placeholder="Remote" />
          </div>
        </div>
        <div style={fieldStyle}><label style={labelStyle}>Notes</label>
          <textarea
            style={{ ...inputStyle, height: 70, resize: "vertical" }}
            value={form.notes} onChange={set("notes")} placeholder="Add any notes…"
          />
        </div>

        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 8 }}>
          <button
            onClick={onClose}
            style={{ background: "none", border: "0.5px solid #ccc", borderRadius: 8, padding: "8px 14px", fontSize: 14, cursor: "pointer", fontFamily: "inherit" }}
          >Cancel</button>
          <button
            onClick={handleSave}
            style={{ background: "#111", color: "#fff", border: "none", borderRadius: 8, padding: "8px 16px", fontSize: 14, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}
          >Save</button>
        </div>
      </div>
    </div>
  );
}

export default function InternshipTracker() {
  const [apps, setApps] = useState(SAMPLE_APPS);
  const [nextId, setNextId] = useState(7);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [sortField, setSortField] = useState("deadline");
  const [sortDir, setSortDir] = useState(1);
  const [modal, setModal] = useState(null); // null | { app?: object }

  function handleSort(field) {
    if (sortField === field) setSortDir((d) => d * -1);
    else { setSortField(field); setSortDir(1); }
  }

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return apps
      .filter((a) => {
        const matchSearch = a.company.toLowerCase().includes(q) || a.role.toLowerCase().includes(q);
        const matchStatus = !filterStatus || a.status === filterStatus;
        return matchSearch && matchStatus;
      })
      .sort((a, b) => {
        const va = a[sortField] || "", vb = b[sortField] || "";
        return va < vb ? -sortDir : va > vb ? sortDir : 0;
      });
  }, [apps, search, filterStatus, sortField, sortDir]);

  const counts = useMemo(() => {
    const c = { total: apps.length };
    STATUSES.forEach((s) => { c[s] = apps.filter((a) => a.status === s).length; });
    return c;
  }, [apps]);

  function openAdd() { setModal({ app: null }); }
  function openEdit(app) { setModal({ app }); }
  function closeModal() { setModal(null); }

  function saveApp(form) {
    if (modal.app) {
      setApps((prev) => prev.map((a) => a.id === modal.app.id ? { ...a, ...form } : a));
    } else {
      setApps((prev) => [...prev, { id: nextId, ...form }]);
      setNextId((n) => n + 1);
    }
    setModal(null);
  }

  function deleteApp(id) {
    if (!window.confirm("Delete this application?")) return;
    setApps((prev) => prev.filter((a) => a.id !== id));
  }

  function sortIcon(field) {
    if (sortField !== field) return " ↕";
    return sortDir === 1 ? " ↑" : " ↓";
  }

  const thStyle = {
    fontSize: 11, fontWeight: 500, color: "#888", textTransform: "uppercase",
    letterSpacing: "0.06em", padding: "10px 14px", background: "#f5f5f3",
    borderBottom: "0.5px solid #e0e0e0", textAlign: "left", cursor: "pointer",
    userSelect: "none", whiteSpace: "nowrap",
  };
  const tdStyle = { padding: "11px 14px", borderBottom: "0.5px solid #ebebeb", verticalAlign: "middle" };
  const inputStyle = {
    fontSize: 14, padding: "8px 10px", border: "0.5px solid #ddd",
    borderRadius: 8, background: "#fff", color: "#111", outline: "none",
    fontFamily: "inherit",
  };

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", color: "#111", maxWidth: 900, margin: "0 auto", padding: "0 16px 40px" }}>
      {modal !== null && (
        <Modal
          initial={modal.app ? { ...modal.app } : null}
          onSave={saveApp}
          onClose={closeModal}
        />
      )}

      <div style={{ padding: "24px 0 16px", borderBottom: "0.5px solid #e0e0e0", marginBottom: 24 }}>
        <h1 style={{ fontSize: 20, fontWeight: 500 }}>Internship tracker</h1>
        <p style={{ fontSize: 13, color: "#888", marginTop: 4 }}>Track your applications, interviews, and offers in one place</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))", gap: 10, marginBottom: 24 }}>
        <StatCard label="Total"      value={counts.total} />
        <StatCard label="Applied"    value={counts.applied} />
        <StatCard label="Interviews" value={counts.interview} />
        <StatCard label="Offers"     value={counts.offer} />
        <StatCard label="Rejected"   value={counts.rejected} />
      </div>

      <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
        <input
          style={{ ...inputStyle, flex: 1, minWidth: 160 }}
          placeholder="Search by company or role…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select style={inputStyle} value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
          <option value="">All statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{STATUS_META[s].label}</option>)}
        </select>
        <button
          onClick={openAdd}
          style={{
            background: "#111", color: "#fff", border: "none", borderRadius: 8,
            padding: "8px 14px", fontSize: 14, fontWeight: 500, cursor: "pointer",
            display: "flex", alignItems: "center", gap: 6, whiteSpace: "nowrap", fontFamily: "inherit",
          }}
        >+ Add application</button>
      </div>

      <div style={{ border: "0.5px solid #e0e0e0", borderRadius: 12, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed", fontSize: 14 }}>
          <colgroup>
            <col style={{ width: "22%" }} />
            <col style={{ width: "22%" }} />
            <col style={{ width: "14%" }} />
            <col style={{ width: "14%" }} />
            <col style={{ width: "16%" }} />
            <col style={{ width: "12%" }} />
          </colgroup>
          <thead>
            <tr>
              {[["company","Company"],["role","Role"],["status","Status"],["deadline","Deadline"]].map(([f,l]) => (
                <th key={f} style={thStyle} onClick={() => handleSort(f)}>{l}{sortIcon(f)}</th>
              ))}
              <th style={thStyle}>Location</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={6} style={{ textAlign: "center", padding: "3rem", color: "#888", fontSize: 14 }}>No applications found</td></tr>
            ) : filtered.map((app) => (
              <tr key={app.id} style={{ cursor: "default" }}
                onMouseEnter={(e) => { Array.from(e.currentTarget.cells).forEach(c => c.style.background = "#fafafa"); }}
                onMouseLeave={(e) => { Array.from(e.currentTarget.cells).forEach(c => c.style.background = ""); }}
              >
                <td style={{ ...tdStyle, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{app.company}</td>
                <td style={{ ...tdStyle, color: "#666", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{app.role}</td>
                <td style={tdStyle}><Badge status={app.status} /></td>
                <td style={{ ...tdStyle, ...deadlineStyle(app.deadline) }}>{fmtDate(app.deadline)}</td>
                <td style={{ ...tdStyle, color: "#666", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{app.location || "—"}</td>
                <td style={tdStyle}>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button
                      title="Edit"
                      onClick={() => openEdit(app)}
                      style={{ background: "none", border: "none", cursor: "pointer", color: "#888", padding: 4, borderRadius: 6, fontSize: 16, display: "flex", alignItems: "center" }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = "#eee"; e.currentTarget.style.color = "#111"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = "none"; e.currentTarget.style.color = "#888"; }}
                    >✏️</button>
                    <button
                      title="Delete"
                      onClick={() => deleteApp(app.id)}
                      style={{ background: "none", border: "none", cursor: "pointer", color: "#888", padding: 4, borderRadius: 6, fontSize: 16, display: "flex", alignItems: "center" }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = "#eee"; e.currentTarget.style.color = "#111"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = "none"; e.currentTarget.style.color = "#888"; }}
                    >🗑️</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

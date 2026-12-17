

import React, { useEffect, useState } from "react";
import "./Admin.css";

const API = "https://flywebcreations-backend.onrender.com";

export default function Admin() {
  const [active, setActive] = useState("Overview");
  const [contacts, setContacts] = useState([]);
  const [careers, setCareers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  const token = localStorage.getItem("adminToken");

  const authFetch = async (url) => {
    const res = await fetch(`${API}${url}`, {
      method: "GET",
      cache: "no-store",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
      }
    });

    if (res.status === 401 || res.status === 403) {
      localStorage.removeItem("adminToken");
      window.location.href = "/admin-login";
      throw new Error("Session expired. Please login again.");
    }

    if (!res.ok) {
      throw new Error(`Unable to load ${url}. Status: ${res.status}`);
    }

    return res.json();
  };

  useEffect(() => {
    if (!token) {
      window.location.href = "/admin-login";
      return;
    }

    const loadData = async () => {
      try {
        const [contactData, careerData] = await Promise.all([
          authFetch("/api/contact"),
          authFetch("/api/career")
        ]);

        setContacts(Array.isArray(contactData) ? contactData : []);
        setCareers(Array.isArray(careerData) ? careerData : []);
      } catch (err) {
        setError(err.message || "Failed to load dashboard.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const logout = () => {
    localStorage.removeItem("adminToken");
    window.location.href = "/admin-login";
  };

  const menu = [
    { name: "Overview", icon: "⌂" },
    { name: "Contacts", icon: "✉" },
    { name: "Careers", icon: "♙" }
  ];

  const filtered = (items) =>
    items.filter(item =>
      Object.values(item).some(value =>
        String(value ?? "").toLowerCase().includes(search.toLowerCase())
      )
    );

  if (loading) {
    return <div className="admin-loading">Loading dashboard...</div>;
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <div className="brand-symbol">F</div>
          <div>
            <h3>FlyWebCreations</h3>
            <span>ADMIN PANEL</span>
          </div>
        </div>

        <p className="sidebar-label">MAIN MENU</p>

        <nav>
          {menu.map(item => (
            <button
              key={item.name}
              className={
                active === item.name
                  ? "nav-item active"
                  : "nav-item"
              }
              onClick={() => {
                setActive(item.name);
                setSearch("");
              }}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="admin-profile">
            <div className="profile-avatar">A</div>
            <div>
              <strong>Administrator</strong>
              <small>Super Admin</small>
            </div>
          </div>

          <button className="logout-btn" onClick={logout}>
            ↪ Logout
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <div>
            <span className="header-small">
              FLYWEBCREATIONS / ADMIN
            </span>
            <h2>{active}</h2>
          </div>

          <div className="admin-status">
            <span className="online-dot"></span>
            System Online
          </div>
        </header>

        {error && (
          <div className="admin-error">{error}</div>
        )}

        <div className="admin-content">

          {/* OVERVIEW */}
          {active === "Overview" && (
            <>
              <div className="welcome-card">
                <div>
                  <span>WELCOME BACK</span>
                  <h2>Manage your business.</h2>
                  <p>
                    Here's what's happening with your website today.
                  </p>
                </div>
                <div className="welcome-icon">✦</div>
              </div>

              <div className="stats-grid">
                {[
                  ["Total Contacts", contacts.length, "✉"],
                  ["Career Applications", careers.length, "♙"]
                ].map(([label, value, icon]) => (
                  <div className="stat-card" key={label}>
                    <div className="stat-icon">{icon}</div>
                    <p>{label}</p>
                    <h2>{value}</h2>
                    <span>Available records</span>
                  </div>
                ))}
              </div>

              <section className="panel">
                <div className="panel-heading">
                  <div>
                    <h3>Recent Contact Enquiries</h3>
                    <p>Latest customer submissions</p>
                  </div>

                  <button
                    className="text-btn"
                    onClick={() => setActive("Contacts")}
                  >
                    View All →
                  </button>
                </div>

                {contacts.slice(0, 5).map(c => (
                  <div className="recent-row" key={c._id}>
                    <div className="record-avatar">
                      {c.name?.[0] || "C"}
                    </div>
                    <div className="record-info">
                      <strong>{c.name}</strong>
                      <small>{c.email}</small>
                    </div>
                    <span className="record-tag">
                      {c.service || "Enquiry"}
                    </span>
                  </div>
                ))}

                {contacts.length === 0 && (
                  <p className="empty-state">
                    No enquiries yet.
                  </p>
                )}
              </section>
            </>
          )}

          {/* CONTACTS */}
          {active === "Contacts" && (
            <section className="panel">
              <div className="panel-heading">
                <div>
                  <h3>Contact Submissions</h3>
                  <p>Manage customer enquiries</p>
                </div>
                <span className="count-pill">
                  {contacts.length} Records
                </span>
              </div>

              <input
                className="admin-search"
                placeholder="Search contacts..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />

              {filtered(contacts).map(c => (
                <div className="data-card" key={c._id}>
                  <h4>{c.name}</h4>
                  <p>{c.email} · {c.phone}</p>
                  <p>Company: {c.company || "—"}</p>
                  <p>Service: {c.service || "—"}</p>
                  <p>Message: {c.note || "—"}</p>
                </div>
              ))}

              {filtered(contacts).length === 0 && (
                <p className="empty-state">
                  No contacts found.
                </p>
              )}
            </section>
          )}

          {/* CAREERS */}
          {active === "Careers" && (
            <section className="panel">
              <div className="panel-heading">
                <div>
                  <h3>Career Applications</h3>
                  <p>Review job applications and resumes</p>
                </div>
                <span className="count-pill">
                  {careers.length} Records
                </span>
              </div>

              <input
                className="admin-search"
                placeholder="Search applications..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />

              {filtered(careers).map(c => (
                <div className="data-card" key={c._id}>
                  <h4>{c.name}</h4>
                  <p>{c.email} · {c.phone}</p>
                  <p>Experience: {c.experience || "—"}</p>
                  <p>Company: {c.company || "—"}</p>
                  <p>Designation: {c.designation || "—"}</p>
                  <p>Skills: {c.skills || "—"}</p>
                  <p>Notice Period: {c.noticePeriod || "—"}</p>

                  {c.resume ? (
                    <a
                      className="download-btn"
                      href={`${API}/uploads/${encodeURIComponent(c.resume)}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      ↓ Download Resume
                    </a>
                  ) : (
                    <p>No resume uploaded.</p>
                  )}
                </div>
              ))}

              {filtered(careers).length === 0 && (
                <p className="empty-state">
                  No applications found.
                </p>
              )}
            </section>
          )}

        </div>

        <footer className="admin-footer">
          © {new Date().getFullYear()} FlyWebCreations.
          All rights reserved.
        </footer>
      </main>
    </div>
  );
}


// import React, { useEffect, useState } from "react";

// export default function Admin() {
//   const [contacts, setContacts] = useState([]);
//   const [careers, setCareers] = useState([]);
//   const [landing, setLanding] = useState({ heading: "", subHeading: "" });
//   const [services, setServices] = useState([]);
//   const [reviews, setReviews] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const token = localStorage.getItem("adminToken");

//   // Redirect if token missing
//   useEffect(() => {
//     if (!token) window.location.href = "/admin-login";
//   }, [token]);

//   // Helper fetch with token
//   const authFetch = async (url, options = {}) => {
//     return fetch(url, {
//       ...options,
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`,
//         ...(options.headers || {})
//       }
//     });
//   };

//   // Load all admin data
//   useEffect(() => {
//     const loadData = async () => {
//       try {
//         const [contactsRes, careersRes, landingRes, servicesRes, reviewsRes] =
//           await Promise.all([
//             authFetch("https://flywebcreations-backend.onrender.com/api/contact"),
//             authFetch("https://flywebcreations-backend.onrender.com/api/career"),
//             authFetch("https://flywebcreations-backend.onrender.com/api/admin/content/landing"),
//             authFetch("https://flywebcreations-backend.onrender.com/api/admin/content/services"),
//             authFetch("https://flywebcreations-backend.onrender.com/api/admin/content/reviews")
//           ]);

//         setContacts(await contactsRes.json());
//         setCareers(await careersRes.json());
//         setLanding(await landingRes.json());
//         setServices(await servicesRes.json());
//         setReviews(await reviewsRes.json());
//       } catch (err) {
//         console.error("Error loading admin data:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadData();
//   }, []);

//   // Logout
//   const handleLogout = () => {
//     localStorage.removeItem("adminToken");
//     window.location.href = "/admin-login";
//   };

//   // Update Landing
//   const updateLandingContent = async () => {
//     await authFetch("https://flywebcreations-backend.onrender.com/api/admin/content/landing", {
//       method: "PUT",
//       body: JSON.stringify(landing)
//     });
//     alert("Landing updated!");
//   };

//   // Save Service
//   const saveService = async (i) => {
//     const s = services[i];

//     await authFetch(
//       `https://flywebcreations-backend.onrender.com/api/admin/content/services/${s._id}`,
//       {
//         method: "PUT",
//         body: JSON.stringify(s)
//       }
//     );
//     alert("Service updated!");
//   };

//   const deleteService = async (id) => {
//     await authFetch(
//       `https://flywebcreations-backend.onrender.com/api/admin/content/services/${id}`,
//       { method: "DELETE" }
//     );
//     setServices(services.filter((s) => s._id !== id));
//   };

//   // Save Review
//   const saveReview = async (i) => {
//     const r = reviews[i];

//     await authFetch(
//       `https://flywebcreations-backend.onrender.com/api/admin/content/reviews/${r._id}`,
//       {
//         method: "PUT",
//         body: JSON.stringify(r)
//       }
//     );

//     alert("Review updated!");
//   };

//   const deleteReview = async (id) => {
//     await authFetch(
//       `https://flywebcreations-backend.onrender.com/api/admin/content/reviews/${id}`,
//       { method: "DELETE" }
//     );
//     setReviews(reviews.filter((r) => r._id !== id));
//   };

//   if (loading) return <p className="text-center">Loading...</p>;

//   return (
//     <div className="container py-4">
//       <h2 className="text-center mb-4">Admin Dashboard</h2>

//       <button className="btn btn-danger mb-4" onClick={handleLogout}>
//         Logout
//       </button>

//       {/* CONTACT SUBMISSIONS */}
//       <h3>Contact Submissions</h3>
//       {contacts.length === 0 ? <p>No contacts found.</p> : null}

//       {contacts.map((c) => (
//         <div key={c._id} className="card p-3 mb-2">
//           <p><b>{c.name}</b> • {c.email} • {c.phone}</p>
//           <p>Company: {c.company}</p>
//           <p>Service: {c.service}</p>
//           <p>Note: {c.note}</p>
//         </div>
//       ))}

//       {/* CAREER SUBMISSIONS */}
//       <h3 className="mt-4">Career Submissions</h3>
//       {careers.length === 0 ? <p>No submissions yet.</p> : null}

//       {careers.map((c) => (
//         <div key={c._id} className="card p-3 mb-2">
//           <p><b>{c.name}</b> • {c.email} • {c.phone}</p>
//           <p>Experience: {c.experience}</p>
//           <p>Skills: {c.skills}</p>
//           <p>
//             Resume:{" "}
//             {c.resume ? (
//               <a
//                 href={`https://flywebcreations-backend.onrender.com/uploads/${c.resume}`}
//                 target="_blank"
//                 rel="noreferrer"
//               >
//                 Download
//               </a>
//             ) : (
//               "No file"
//             )}
//           </p>
//         </div>
//       ))}

//       {/* LANDING EDIT */}
//       <h3 className="mt-4">Edit Landing Page</h3>
//       <input
//         className="form-control mb-2"
//         value={landing.heading}
//         onChange={(e) =>
//           setLanding({ ...landing, heading: e.target.value })
//         }
//         placeholder="Main heading"
//       />
//       <input
//         className="form-control mb-2"
//         value={landing.subHeading}
//         onChange={(e) =>
//           setLanding({ ...landing, subHeading: e.target.value })
//         }
//         placeholder="Sub heading"
//       />
//       <button className="btn btn-primary" onClick={updateLandingContent}>
//         Save Landing
//       </button>

//       {/* SERVICES */}
//       <h3 className="mt-4">Services</h3>

//       {services.map((s, i) => (
//         <div key={i} className="card p-3 mb-2">
//           <input
//             className="form-control mb-1"
//             value={s.title}
//             placeholder="Service title"
//             onChange={(e) => {
//               const arr = [...services];
//               arr[i].title = e.target.value;
//               setServices(arr);
//             }}
//           />

//           <textarea
//             className="form-control mb-1"
//             value={s.desc}
//             placeholder="Description"
//             onChange={(e) => {
//               const arr = [...services];
//               arr[i].desc = e.target.value;
//               setServices(arr);
//             }}
//           />

//           <button className="btn btn-success me-2" onClick={() => saveService(i)}>
//             Save
//           </button>

//           <button className="btn btn-danger" onClick={() => deleteService(s._id)}>
//             Delete
//           </button>
//         </div>
//       ))}

//       <button
//         className="btn btn-primary"
//         onClick={() => setServices([...services, { title: "", desc: "" }])}
//       >
//         Add Service
//       </button>

//       {/* REVIEWS */}
//       <h3 className="mt-4">Client Reviews</h3>

//       {reviews.map((r, i) => (
//         <div key={i} className="card p-3 mb-2">
//           <input
//             className="form-control mb-1"
//             value={r.name}
//             placeholder="Client name"
//             onChange={(e) => {
//               const arr = [...reviews];
//               arr[i].name = e.target.value;
//               setReviews(arr);
//             }}
//           />

//           <textarea
//             className="form-control mb-1"
//             value={r.feedback}
//             placeholder="Feedback"
//             onChange={(e) => {
//               const arr = [...reviews];
//               arr[i].feedback = e.target.value;
//               setReviews(arr);
//             }}
//           />

//           <button className="btn btn-success me-2" onClick={() => saveReview(i)}>
//             Save
//           </button>

//           <button className="btn btn-danger" onClick={() => deleteReview(r._id)}>
//             Delete
//           </button>
//         </div>
//       ))}

//       <button
//         className="btn btn-primary"
//         onClick={() =>
//           setReviews([...reviews, { name: "", feedback: "" }])
//         }
//       >
//         Add Review
//       </button>
//     </div>
//   );
// }

// import React, { useEffect, useState } from "react";
// import "./Admin.css";

// const API = "https://flywebcreations-backend.onrender.com";

// export default function Admin() {
//   const [active, setActive] = useState("Overview");
//   const [contacts, setContacts] = useState([]);
//   const [careers, setCareers] = useState([]);
//   const [landing, setLanding] = useState({ heading: "", subHeading: "" });
//   const [services, setServices] = useState([]);
//   const [reviews, setReviews] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState("");
//   const [error, setError] = useState("");

//   const token = localStorage.getItem("adminToken");

//   const authFetch = async (url, options = {}) => {
//     const res = await fetch(`${API}${url}`, {
//       ...options,
//       headers: {
//         ...(options.body instanceof FormData ? {} : {
//           "Content-Type": "application/json"
//         }),
//         Authorization: `Bearer ${token}`,
//         ...options.headers
//       }
//     });

//     if (res.status === 401 || res.status === 403) {
//       localStorage.removeItem("adminToken");
//       window.location.href = "/admin-login";
//       throw new Error("Session expired. Please login again.");
//     }

//     return res;
//   };

//   useEffect(() => {
//     if (!token) {
//       window.location.href = "/admin-login";
//       return;
//     }

//     const loadData = async () => {
//       try {
//         const urls = [
//           "/api/contact",
//           "/api/career",
//           "/api/admin/content/landing",
//           "/api/admin/content/services",
//           "/api/admin/content/reviews"
//         ];

//         const responses = await Promise.all(
//           urls.map(url => authFetch(url))
//         );

//         const data = await Promise.all(
//           responses.map(async res => {
//             if (!res.ok) throw new Error("Unable to load dashboard data.");
//             return res.json();
//           })
//         );

//         setContacts(Array.isArray(data[0]) ? data[0] : []);
//         setCareers(Array.isArray(data[1]) ? data[1] : []);
//         setLanding(data[2] || { heading: "", subHeading: "" });
//         setServices(Array.isArray(data[3]) ? data[3] : []);
//         setReviews(Array.isArray(data[4]) ? data[4] : []);
//       } catch (err) {
//         setError(err.message || "Failed to load dashboard.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadData();
//   }, []);

//   const logout = () => {
//     localStorage.removeItem("adminToken");
//     window.location.href = "/admin-login";
//   };

//   const saveLanding = async () => {
//     try {
//       const res = await authFetch("/api/admin/content/landing", {
//         method: "PUT",
//         body: JSON.stringify(landing)
//       });
//       if (!res.ok) throw new Error("Landing page update failed.");
//       alert("Landing page updated!");
//     } catch (err) {
//       alert(err.message);
//     }
//   };

//   const saveItem = async (type, item, index) => {
//     const isService = type === "services";
//     const list = isService ? services : reviews;
//     const setList = isService ? setServices : setReviews;
//     const base = `/api/admin/content/${type}`;
//     const isNew = !item._id;

//     try {
//       const res = await authFetch(
//         isNew ? base : `${base}/${item._id}`,
//         {
//           method: isNew ? "POST" : "PUT",
//           body: JSON.stringify(item)
//         }
//       );

//       if (!res.ok) throw new Error("Unable to save item.");

//       const saved = await res.json();

//       if (isNew && saved._id) {
//         setList(list.map((entry, i) => i === index ? saved : entry));
//       }

//       alert("Saved successfully!");
//     } catch (err) {
//       alert(err.message);
//     }
//   };

//   const deleteItem = async (type, id) => {
//     if (!id) {
//       const setList = type === "services" ? setServices : setReviews;
//       const list = type === "services" ? services : reviews;
//       setList(list.filter(item => item._id));
//       return;
//     }

//     if (!window.confirm("Are you sure you want to delete this item?")) return;

//     try {
//       const res = await authFetch(
//         `/api/admin/content/${type}/${id}`,
//         { method: "DELETE" }
//       );

//       if (!res.ok) throw new Error("Delete failed.");

//       if (type === "services") {
//         setServices(services.filter(item => item._id !== id));
//       } else {
//         setReviews(reviews.filter(item => item._id !== id));
//       }
//     } catch (err) {
//       alert(err.message);
//     }
//   };

//   const updateItem = (type, index, field, value) => {
//     const list = type === "services" ? [...services] : [...reviews];
//     const setter = type === "services" ? setServices : setReviews;
//     list[index] = { ...list[index], [field]: value };
//     setter(list);
//   };

//   const menu = [
//     { name: "Overview", icon: "⌂" },
//     { name: "Contacts", icon: "✉" },
//     { name: "Careers", icon: "♙" },
//     { name: "Landing Page", icon: "▣" },
//     { name: "Services", icon: "⚙" },
//     { name: "Reviews", icon: "★" }
//   ];

//   const filtered = (items) => items.filter(item =>
//     Object.values(item).some(value =>
//       String(value ?? "").toLowerCase().includes(search.toLowerCase())
//     )
//   );

//   if (loading) {
//     return <div className="admin-loading">Loading dashboard...</div>;
//   }

//   return (
//     <div className="admin-layout">
//       <aside className="admin-sidebar">
//         <div className="admin-brand">
//           <div className="brand-symbol">F</div>
//           <div>
//             <h3>FlyWebCreations</h3>
//             <span>ADMIN PANEL</span>
//           </div>
//         </div>

//         <p className="sidebar-label">MAIN MENU</p>

//         <nav>
//           {menu.map(item => (
//             <button
//               key={item.name}
//               className={active === item.name ? "nav-item active" : "nav-item"}
//               onClick={() => {
//                 setActive(item.name);
//                 setSearch("");
//               }}
//             >
//               <span>{item.icon}</span>
//               {item.name}
//             </button>
//           ))}
//         </nav>

//         <div className="sidebar-bottom">
//           <div className="admin-profile">
//             <div className="profile-avatar">A</div>
//             <div>
//               <strong>Administrator</strong>
//               <small>Super Admin</small>
//             </div>
//           </div>
//           <button className="logout-btn" onClick={logout}>
//             ↪ Logout
//           </button>
//         </div>
//       </aside>

//       <main className="admin-main">
//         <header className="admin-header">
//           <div>
//             <span className="header-small">FLYWEBCREATIONS / ADMIN</span>
//             <h2>{active}</h2>
//           </div>
//           <div className="admin-status">
//             <span className="online-dot"></span> System Online
//           </div>
//         </header>

//         {error && <div className="admin-error">{error}</div>}

//         <div className="admin-content">
//           {active === "Overview" && (
//             <>
//               <div className="welcome-card">
//                 <div>
//                   <span>WELCOME BACK</span>
//                   <h2>Manage your business.</h2>
//                   <p>Here's what's happening with your website today.</p>
//                 </div>
//                 <div className="welcome-icon">✦</div>
//               </div>

//               <div className="stats-grid">
//                 {[
//                   ["Total Contacts", contacts.length, "✉"],
//                   ["Career Applications", careers.length, "♙"],
//                   ["Our Services", services.length, "⚙"],
//                   ["Client Reviews", reviews.length, "★"]
//                 ].map(([label, value, icon]) => (
//                   <div className="stat-card" key={label}>
//                     <div className="stat-icon">{icon}</div>
//                     <p>{label}</p>
//                     <h2>{value}</h2>
//                     <span>Available records</span>
//                   </div>
//                 ))}
//               </div>

//               <section className="panel">
//                 <div className="panel-heading">
//                   <div>
//                     <h3>Recent Contact Enquiries</h3>
//                     <p>Latest customer submissions</p>
//                   </div>
//                   <button className="text-btn" onClick={() => setActive("Contacts")}>
//                     View All →
//                   </button>
//                 </div>
//                 {contacts.slice(0, 5).map(c => (
//                   <div className="recent-row" key={c._id}>
//                     <div className="record-avatar">{c.name?.[0] || "C"}</div>
//                     <div className="record-info">
//                       <strong>{c.name}</strong>
//                       <small>{c.email}</small>
//                     </div>
//                     <span className="record-tag">{c.service || "Enquiry"}</span>
//                   </div>
//                 ))}
//                 {contacts.length === 0 && <p className="empty-state">No enquiries yet.</p>}
//               </section>
//             </>
//           )}

//           {active === "Contacts" && (
//             <section className="panel">
//               <div className="panel-heading">
//                 <div>
//                   <h3>Contact Submissions</h3>
//                   <p>Manage customer enquiries</p>
//                 </div>
//                 <span className="count-pill">{contacts.length} Records</span>
//               </div>
//               <input className="admin-search" placeholder="Search contacts..." value={search} onChange={e => setSearch(e.target.value)} />
//               {filtered(contacts).map(c => (
//                 <div className="data-card" key={c._id}>
//                   <h4>{c.name}</h4>
//                   <p>{c.email} · {c.phone}</p>
//                   <p>Company: {c.company || "—"}</p>
//                   <p>Service: {c.service || "—"}</p>
//                   <p>Message: {c.note || "—"}</p>
//                 </div>
//               ))}
//               {filtered(contacts).length === 0 && <p className="empty-state">No contacts found.</p>}
//             </section>
//           )}

//           {active === "Careers" && (
//             <section className="panel">
//               <div className="panel-heading">
//                 <div>
//                   <h3>Career Applications</h3>
//                   <p>Review job applications and resumes</p>
//                 </div>
//                 <span className="count-pill">{careers.length} Records</span>
//               </div>
//               <input className="admin-search" placeholder="Search applications..." value={search} onChange={e => setSearch(e.target.value)} />
//               {filtered(careers).map(c => (
//                 <div className="data-card" key={c._id}>
//                   <h4>{c.name}</h4>
//                   <p>{c.email} · {c.phone}</p>
//                   <p>Experience: {c.experience || "—"}</p>
//                   <p>Skills: {c.skills || "—"}</p>
//                   {c.resume ? (
//                     <a className="download-btn" href={`${API}/uploads/${encodeURIComponent(c.resume)}`} target="_blank" rel="noreferrer">
//                       ↓ Download Resume
//                     </a>
//                   ) : <p>No resume uploaded.</p>}
//                 </div>
//               ))}
//               {filtered(careers).length === 0 && <p className="empty-state">No applications found.</p>}
//             </section>
//           )}

//           {active === "Landing Page" && (
//             <section className="panel">
//               <h3>Landing Page Content</h3>
//               <p>Update your website's main introduction.</p>
//               <label>Main Heading</label>
//               <input className="admin-input" value={landing.heading || ""} onChange={e => setLanding({ ...landing, heading: e.target.value })} />
//               <label>Sub Heading</label>
//               <textarea className="admin-input" rows="5" value={landing.subHeading || ""} onChange={e => setLanding({ ...landing, subHeading: e.target.value })} />
//               <button className="primary-btn" onClick={saveLanding}>Save Changes</button>
//             </section>
//           )}

//           {(active === "Services" || active === "Reviews") && (() => {
//             const isService = active === "Services";
//             const list = isService ? services : reviews;
//             const type = isService ? "services" : "reviews";

//             return (
//               <section className="panel">
//                 <div className="panel-heading">
//                   <div>
//                     <h3>{active} Management</h3>
//                     <p>Add, edit and manage website {active.toLowerCase()}.</p>
//                   </div>
//                   <button className="primary-btn" onClick={() =>
//                     isService
//                       ? setServices([...services, { title: "", desc: "" }])
//                       : setReviews([...reviews, { name: "", feedback: "" }])
//                   }>+ Add New</button>
//                 </div>

//                 {list.map((item, i) => (
//                   <div className="editor-card" key={item._id || `new-${i}`}>
//                     <label>{isService ? "Service Title" : "Client Name"}</label>
//                     <input className="admin-input"
//                       value={isService ? item.title || "" : item.name || ""}
//                       onChange={e => updateItem(type, i, isService ? "title" : "name", e.target.value)}
//                     />
//                     <label>{isService ? "Description" : "Client Feedback"}</label>
//                     <textarea className="admin-input" rows="3"
//                       value={isService ? item.desc || "" : item.feedback || ""}
//                       onChange={e => updateItem(type, i, isService ? "desc" : "feedback", e.target.value)}
//                     />
//                     <div className="editor-actions">
//                       <button className="primary-btn" onClick={() => saveItem(type, item, i)}>Save</button>
//                       <button className="delete-btn" onClick={() => deleteItem(type, item._id)}>Delete</button>
//                     </div>
//                   </div>
//                 ))}
//                 {list.length === 0 && <p className="empty-state">No {active.toLowerCase()} added yet.</p>}
//               </section>
//             );
//           })()}
//         </div>

//         <footer className="admin-footer">
//           © {new Date().getFullYear()} FlyWebCreations. All rights reserved.
//         </footer>
//       </main>
//     </div>
//   );
// }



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


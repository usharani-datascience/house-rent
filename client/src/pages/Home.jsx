import React, { useState } from "react";

function Home() {
  // Navigation & Mock State
  const [currentSlide, setCurrentSlide] = useState("1-landing");

  // Filter States for Renter Dashboard
  const [searchAddress, setSearchAddress] = useState("");
  const [filterAdType, setFilterAdType] = useState("All");
  const [filterPropType, setFilterPropType] = useState("All");

  // Selected Property for the Detail View (Slide 12)
  const [selectedProperty, setSelectedProperty] = useState({
    id: "688b5b2d05978e69d8499d5d",
    ownerId: "688b463d063716ceb023e78f",
    type: "residential",
    ad: "rent",
    address: "17, 4th Cross, Indiranagar 2nd Stage, Bengaluru, Karnataka - 560038",
    owner: "+91 98765 43210",
    price: "35000",
    availability: "Available",
    details: "Beautiful 3 BHK fully furnished house near Metro Station. Open parking and 24/7 security included.",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80"
  });

  // State for adding a property (Owner Portal)
  const [newProperty, setNewProperty] = useState({
    type: "Residential",
    ad: "Rent",
    address: "",
    contact: "",
    price: "",
    image: null,
    details: "",
  });

  // Database of Properties
  const [properties, setProperties] = useState([
    {
      id: "688b5b2d05978e69d8499d5d",
      ownerId: "688b463d063716ceb023e78f",
      type: "residential",
      ad: "rent",
      address: "17, 4th Cross, Indiranagar 2nd Stage, Bengaluru, Karnataka - 560038",
      owner: "+91 98765 43210",
      price: "35000",
      availability: "Available",
      details: "Beautiful 3 BHK fully furnished house near Metro Station. Open parking and 24/7 security included.",
      image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: "688b5c2205978e69d8499d66",
      ownerId: "688b463d063716ceb023e78f",
      type: "commercial",
      ad: "sale",
      address: "102, Hosur Road, Near Forum Mall, Koramangala, Bengaluru - 560095",
      owner: "+91 90123 45678",
      price: "18000000",
      availability: "Unavailable",
      details: "Commercial office space with built-in cabins, cafeteria, and central AC.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: "688b5c4705978e69d8499d6b",
      ownerId: "688b463d063716ceb023e78f",
      type: "residential",
      ad: "rent",
      address: "235, 6th Main, JP Nagar Phase 7, Bengaluru, Karnataka - 560078",
      owner: "+91 99876 54321",
      price: "850000",
      availability: "Available",
      details: "Luxurious villa with private pool, garden, modern modular kitchen, and smart home automation.",
      image: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: "688b5c8705978e69d8499d70",
      ownerId: "688b463d063716ceb023e78f",
      type: "commercial",
      ad: "rent",
      address: "56, 2nd Floor, Brigade Road, MG Road, Bengaluru - 560001",
      owner: "+91 91234 56789",
      price: "120000",
      availability: "Available",
      details: "Prime commercial shop area with excellent footfall, perfect for retail brands.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=400&q=80"
    }
  ]);

  // Bookings State (Tenant Details matched to DB screenshots)
  const [bookings, setBookings] = useState([
    {
      bookingId: "688b5e725c396ccf12e2b4ad",
      ownerId: "688b463d063716ceb023e78f",
      propertyId: "688b5c2205978e69d8499d66",
      tenantId: "688b5e0a05978e69d8499d7f",
      tenantName: "Ram Agrawal",
      phone: "913847384567",
      status: "booked",
    },
    {
      bookingId: "688b5f415c396ccf12e2b4ba",
      ownerId: "688b463d063716ceb023e78f",
      propertyId: "688b5c4705978e69d8499d6b",
      tenantId: "688b5e0a05978e69d8499d7f",
      tenantName: "Ram Agrawal",
      phone: "91456473247",
      status: "pending",
    }
  ]);

  // Admin Users State
  const [users, setUsers] = useState([
    {
      userId: "688b463d063716ceb023e78f",
      name: "Pravanshu",
      email: "pravanshu@gmail.com",
      type: "Owner",
      granted: "granted"
    },
    {
      userId: "688b4dbfca9074cab4d275a1",
      name: "Abhi",
      email: "abhi@gmail.com",
      type: "Admin",
      granted: "N/A"
    },
    {
      userId: "688b5e0a05978e69d8499d7f",
      name: "Ram",
      email: "ram@gmail.com",
      type: "Renter",
      granted: "N/A"
    }
  ]);

  const toggleBookingStatus = (bookingId) => {
    setBookings(prev =>
      prev.map(b => b.bookingId === bookingId ? { ...b, status: b.status === "booked" ? "pending" : "booked" } : b)
    );
  };

  const toggleUserGrant = (userId) => {
    setUsers(prev =>
      prev.map(u => (u.userId === userId && u.type === "Owner") ? { ...u, granted: u.granted === "granted" ? "not granted" : "granted" } : u)
    );
  };

  // Filter properties logic for Renter Explorer
  const filteredProperties = properties.filter(p => {
    const matchesSearch = p.address.toLowerCase().includes(searchAddress.toLowerCase());
    const matchesAd = filterAdType === "All" ? true : p.ad.toLowerCase() === filterAdType.toLowerCase();
    const matchesProp = filterPropType === "All" ? true : p.type.toLowerCase() === filterPropType.toLowerCase();
    return matchesSearch && matchesAd && matchesProp;
  });

  // Explicit array of all 12 unique slides
  const slides = [
    { id: "1-landing", name: "1. Landing" },
    { id: "2-register", name: "2. Register" },
    { id: "3-login", name: "3. Login" },
    { id: "4-owner-add", name: "4. Owner: Add Prop" },
    { id: "5-owner-properties", name: "5. Owner: All Props" },
    { id: "6-owner-bookings", name: "6. Owner: Bookings" },
    { id: "7-admin-users", name: "7. Admin: Users" },
    { id: "8-admin-properties", name: "8. Admin: Props" },
    { id: "9-admin-bookings", name: "9. Admin: Bookings" },
    { id: "10-renter-explore", name: "10. Renter: Explore" },
    { id: "11-renter-history", name: "11. Renter: History" },
    { id: "12-property-detail", name: "12. Property Detail" },
  ];

  return (
    <div style={{ backgroundColor: "#020713", color: "#ffffff", minHeight: "100vh", fontFamily: "sans-serif" }}>
      
      {/* 🛠️ PREVIEW SWITCHER (EXPLICITLY 12 SLIDES) */}
      <div style={{ 
        backgroundColor: "#0d1527", 
        padding: "15px 20px", 
        borderBottom: "2px solid #2563eb",
        position: "sticky",
        top: 0,
        zIndex: 1000
      }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <strong style={{ color: "#3b82f6", fontSize: "0.9rem" }}>🛠️ PREVIEW SELECTOR (EXPLICIT 12 SLIDES):</strong>
            <span style={{ fontSize: "0.8rem", color: "#94a3b8" }}>Select a state below to jump instantly:</span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {slides.map(slide => (
              <button 
                key={slide.id}
                onClick={() => setCurrentSlide(slide.id)}
                style={{
                  backgroundColor: currentSlide === slide.id ? "#2563eb" : "#1e293b",
                  color: "#ffffff",
                  border: "none",
                  padding: "8px 14px",
                  borderRadius: "4px",
                  fontSize: "0.8rem",
                  cursor: "pointer",
                  fontWeight: "bold",
                  transition: "background-color 0.2s"
                }}
              >
                {slide.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* RENTEASE NAVIGATION */}
      <nav style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center", 
        padding: "15px 40px", 
        backgroundColor: "#050b18", 
        borderBottom: "1px solid #111e35" 
      }}>
        <h1 style={{ color: "#ffffff", fontSize: "1.4rem", margin: 0, fontWeight: "bold", letterSpacing: "1px" }}>RentEase</h1>
        <div style={{ display: "flex", alignItems: "center", gap: "25px" }}>
          <span style={{ cursor: "pointer", fontSize: "0.9rem", color: "#cbd5e1" }} onClick={() => setCurrentSlide("1-landing")}>Home</span>
          <span style={{ cursor: "pointer", fontSize: "0.9rem", color: "#cbd5e1" }} onClick={() => setCurrentSlide("3-login")}>Login</span>
          <button 
            onClick={() => setCurrentSlide("2-register")}
            style={{ 
              backgroundColor: "#2563eb", 
              color: "#fff", 
              border: "none", 
              padding: "6px 14px", 
              borderRadius: "4px", 
              fontSize: "0.85rem", 
              cursor: "pointer",
              fontWeight: "600"
            }}
          >
            Register
          </button>
        </div>
      </nav>

      {/* CORE CANVAS */}
      <div style={{ padding: "30px 40px", maxWidth: "1200px", margin: "0 auto" }}>
        
        {/* SLIDE 1: LANDING PAGE */}
        {currentSlide === "1-landing" && (
          <div>
            <div style={{
              backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url("https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80")',
              backgroundSize: "cover", backgroundPosition: "center", height: "400px",
              display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", borderRadius: "8px"
            }}>
              <h1 style={{ fontSize: "3rem", margin: "0 0 10px 0", fontWeight: "800" }}>Find Your Dream Rental Property</h1>
              <p style={{ fontSize: "1.2rem", color: "#94a3b8", margin: "0 0 25px 0" }}>Comfort, Convenience & Class — All in One Place</p>
              <button 
                onClick={() => setCurrentSlide("10-renter-explore")}
                style={{ backgroundColor: "#2563eb", color: "#fff", padding: "12px 28px", border: "none", borderRadius: "4px", fontSize: "0.95rem", fontWeight: "bold", cursor: "pointer" }}
              >
                Explore Properties
              </button>
            </div>
          </div>
        )}

        {/* SLIDE 2: REGISTER */}
        {currentSlide === "2-register" && (
          <div style={{ display: "flex", justifyContent: "center", padding: "40px 0" }}>
            <div style={{ width: "100%", maxWidth: "440px", backgroundColor: "#0b1329", padding: "40px 30px", borderRadius: "10px", border: "1px solid #1e2d4a", textAlign: "center" }}>
              <div style={{ fontSize: "2rem", marginBottom: "10px" }}>📄</div>
              <h2 style={{ fontSize: "1.5rem", fontWeight: "bold", margin: "0 0 20px 0" }}>Sign Up</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "15px", textAlign: "left" }}>
                <input type="text" placeholder="Full Name" style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #1e2d4a", backgroundColor: "#080e1e", color: "#fff" }} />
                <input type="email" placeholder="Email Address" style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #1e2d4a", backgroundColor: "#080e1e", color: "#fff" }} />
                <input type="password" placeholder="Password" style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #1e2d4a", backgroundColor: "#080e1e", color: "#fff" }} />
                <select style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #1e2d4a", backgroundColor: "#080e1e", color: "#94a3b8" }}>
                  <option value="">Select User Type</option>
                  <option value="renter">Renter</option>
                  <option value="owner">Owner</option>
                </select>
                <button onClick={() => setCurrentSlide("3-login")} style={{ width: "100%", backgroundColor: "#4f46e5", color: "white", border: "none", padding: "12px", borderRadius: "6px", fontWeight: "bold", cursor: "pointer" }}>
                  Sign Up
                </button>
              </div>
              <p style={{ color: "#2563eb", fontSize: "0.85rem", marginTop: "20px", cursor: "pointer" }} onClick={() => setCurrentSlide("3-login")}>Have an account? Sign In</p>
            </div>
          </div>
        )}

        {/* SLIDE 3: LOGIN */}
        {currentSlide === "3-login" && (
          <div style={{ display: "flex", justifyContent: "center", padding: "40px 0" }}>
            <div style={{ width: "100%", maxWidth: "440px", backgroundColor: "#0b1329", padding: "40px 30px", borderRadius: "10px", border: "1px solid #1e2d4a", textAlign: "center" }}>
              <div style={{ fontSize: "2rem", marginBottom: "10px", color: "#f59e0b" }}>🔒</div>
              <h2 style={{ fontSize: "1.5rem", fontWeight: "bold", margin: "0 0 20px 0" }}>Sign In</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "15px", textAlign: "left" }}>
                <input type="email" placeholder="Email Address" style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #1e2d4a", backgroundColor: "#080e1e", color: "#fff" }} />
                <input type="password" placeholder="Password" style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #1e2d4a", backgroundColor: "#080e1e", color: "#fff" }} />
                <button onClick={() => setCurrentSlide("10-renter-explore")} style={{ width: "100%", backgroundColor: "#4f46e5", color: "white", border: "none", padding: "12px", borderRadius: "6px", fontWeight: "bold", cursor: "pointer" }}>
                  Sign In
                </button>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px", fontSize: "0.8rem" }}>
                <span style={{ color: "#ef4444", cursor: "pointer" }}>Forgot Password?</span>
                <span style={{ color: "#2563eb", cursor: "pointer" }} onClick={() => setCurrentSlide("2-register")}>Create Account</span>
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 4: OWNER - ADD PROPERTY */}
        {currentSlide === "4-owner-add" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px", paddingBottom: "15px", borderBottom: "1px solid #111e35" }}>
              <h2 style={{ fontSize: "1.2rem", margin: 0, color: "#cbd5e1" }}>Hi Pravanshu</h2>
              <button onClick={() => setCurrentSlide("3-login")} style={{ backgroundColor: "#ef4444", color: "white", border: "none", padding: "6px 16px", borderRadius: "4px", cursor: "pointer" }}>Log Out</button>
            </div>
            <div style={{ display: "flex", gap: "10px", marginBottom: "30px" }}>
              <button style={{ backgroundColor: "#2563eb", color: "white", border: "none", padding: "10px 20px", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" }}>Add Property</button>
              <button onClick={() => setCurrentSlide("5-owner-properties")} style={{ backgroundColor: "#1f2937", color: "white", border: "none", padding: "10px 20px", borderRadius: "6px", cursor: "pointer" }}>All Properties</button>
              <button onClick={() => setCurrentSlide("6-owner-bookings")} style={{ backgroundColor: "#1f2937", color: "white", border: "none", padding: "10px 20px", borderRadius: "6px", cursor: "pointer" }}>All Bookings</button>
            </div>
            <div style={{ backgroundColor: "#0b1329", border: "1px solid #1e2d4a", borderRadius: "10px", padding: "30px" }}>
              <h3 style={{ textAlign: "center", fontSize: "1.5rem", fontWeight: "600", marginBottom: "30px", color: "#3b82f6" }}>Add New Property</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "20px", marginBottom: "20px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "0.85rem", color: "#94a3b8", marginBottom: "8px" }}>Property Type</label>
                  <select value={newProperty.type} onChange={(e) => setNewProperty({ ...newProperty, type: e.target.value })} style={{ width: "100%", padding: "12px", borderRadius: "6px", backgroundColor: "#080e1e", border: "1px solid #1e2d4a", color: "#fff" }}>
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.85rem", color: "#94a3b8", marginBottom: "8px" }}>Property Ad Type</label>
                  <select value={newProperty.ad} onChange={(e) => setNewProperty({ ...newProperty, ad: e.target.value })} style={{ width: "100%", padding: "12px", borderRadius: "6px", backgroundColor: "#080e1e", border: "1px solid #1e2d4a", color: "#fff" }}>
                    <option value="Rent">Rent</option>
                    <option value="Sale">Sale</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.85rem", color: "#94a3b8", marginBottom: "8px" }}>Property Full Address</label>
                  <input type="text" placeholder="Address" value={newProperty.address} onChange={(e) => setNewProperty({ ...newProperty, address: e.target.value })} style={{ width: "100%", padding: "12px", borderRadius: "6px", backgroundColor: "#080e1e", border: "1px solid #1e2d4a", color: "#fff" }} />
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "20px", marginBottom: "20px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "0.85rem", color: "#94a3b8", marginBottom: "8px" }}>Property Images</label>
                  <input type="file" style={{ width: "100%", padding: "10px", borderRadius: "6px", backgroundColor: "#080e1e", border: "1px solid #1e2d4a", color: "#94a3b8" }} />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.85rem", color: "#94a3b8", marginBottom: "8px" }}>Owner Contact No.</label>
                  <input type="text" placeholder="Contact number" value={newProperty.contact} onChange={(e) => setNewProperty({ ...newProperty, contact: e.target.value })} style={{ width: "100%", padding: "12px", borderRadius: "6px", backgroundColor: "#080e1e", border: "1px solid #1e2d4a", color: "#fff" }} />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.85rem", color: "#94a3b8", marginBottom: "8px" }}>Property Price (INR)</label>
                  <input type="number" placeholder="Price" value={newProperty.price} onChange={(e) => setNewProperty({ ...newProperty, price: e.target.value })} style={{ width: "100%", padding: "12px", borderRadius: "6px", backgroundColor: "#080e1e", border: "1px solid #1e2d4a", color: "#fff" }} />
                </div>
              </div>
              <div style={{ marginBottom: "30px" }}>
                <label style={{ display: "block", fontSize: "0.85rem", color: "#94a3b8", marginBottom: "8px" }}>Detail View Info</label>
                <textarea rows="3" placeholder="Enter specifications, amenities, and details..." value={newProperty.details} onChange={(e) => setNewProperty({ ...newProperty, details: e.target.value })} style={{ width: "100%", padding: "12px", borderRadius: "6px", backgroundColor: "#080e1e", border: "1px solid #1e2d4a", color: "#fff" }}></textarea>
              </div>
              <button onClick={() => {
                const added = {
                  id: "new-" + Date.now(),
                  ownerId: "688b463d063716ceb023e78f",
                  type: newProperty.type.toLowerCase(),
                  ad: newProperty.ad.toLowerCase(),
                  address: newProperty.address || "New Listed Property, India",
                  owner: newProperty.contact || "+91 99999 88888",
                  price: newProperty.price || "25000",
                  availability: "Available",
                  details: newProperty.details || "No details provided.",
                  image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=400&q=80"
                };
                setProperties([added, ...properties]);
                setCurrentSlide("5-owner-properties");
              }} style={{ width: "100%", backgroundColor: "#2563eb", border: "none", color: "white", padding: "14px", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" }}>Submit Property</button>
            </div>
          </div>
        )}

        {/* SLIDE 5: OWNER - VIEW ALL PROPERTIES */}
        {currentSlide === "5-owner-properties" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px", paddingBottom: "15px", borderBottom: "1px solid #111e35" }}>
              <h2 style={{ fontSize: "1.2rem", margin: 0, color: "#cbd5e1" }}>Hi Pravanshu</h2>
              <button onClick={() => setCurrentSlide("3-login")} style={{ backgroundColor: "#ef4444", color: "white", border: "none", padding: "6px 16px", borderRadius: "4px", cursor: "pointer" }}>Log Out</button>
            </div>
            <div style={{ display: "flex", gap: "10px", marginBottom: "30px" }}>
              <button onClick={() => setCurrentSlide("4-owner-add")} style={{ backgroundColor: "#1f2937", color: "white", border: "none", padding: "10px 20px", borderRadius: "6px", cursor: "pointer" }}>Add Property</button>
              <button style={{ backgroundColor: "#2563eb", color: "white", border: "none", padding: "10px 20px", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" }}>All Properties</button>
              <button onClick={() => setCurrentSlide("6-owner-bookings")} style={{ backgroundColor: "#1f2937", color: "white", border: "none", padding: "10px 20px", borderRadius: "6px", cursor: "pointer" }}>All Bookings</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "25px" }}>
              {properties.map(p => (
                <div key={p.id} style={{ backgroundColor: "#0b1329", border: "1px solid #1e2d4a", borderRadius: "8px", overflow: "hidden", display: "flex" }}>
                  <img src={p.image} alt="property" style={{ width: "180px", objectFit: "cover" }} />
                  <div style={{ padding: "20px", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                        <span style={{ backgroundColor: "#1e2d4a", color: "#3b82f6", padding: "2px 8px", borderRadius: "12px", fontSize: "0.75rem", textTransform: "capitalize" }}>{p.type} - {p.ad}</span>
                        <span style={{ color: p.availability === "Available" ? "#10b981" : "#ef4444", fontSize: "0.8rem", fontWeight: "bold" }}>{p.availability}</span>
                      </div>
                      <p style={{ fontSize: "0.85rem", margin: "0 0 10px 0", color: "#cbd5e1" }}>{p.address}</p>
                      <p style={{ fontSize: "0.8rem", margin: "0 0 5px 0", color: "#94a3b8" }}><strong>Owner Contact:</strong> {p.owner}</p>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: "1.1rem", fontWeight: "bold", color: "#f59e0b" }}>₹{p.price}</span>
                      <button 
                        onClick={() => {
                          setProperties(properties.filter(item => item.id !== p.id));
                        }} 
                        style={{ backgroundColor: "#ef4444", color: "#fff", border: "none", padding: "4px 10px", borderRadius: "4px", fontSize: "0.75rem", cursor: "pointer" }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SLIDE 6: OWNER - VIEW ALL BOOKINGS */}
        {currentSlide === "6-owner-bookings" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px", paddingBottom: "15px", borderBottom: "1px solid #111e35" }}>
              <h2 style={{ fontSize: "1.2rem", margin: 0, color: "#cbd5e1" }}>Hi Pravanshu</h2>
              <button onClick={() => setCurrentSlide("3-login")} style={{ backgroundColor: "#ef4444", color: "white", border: "none", padding: "6px 16px", borderRadius: "4px", cursor: "pointer" }}>Log Out</button>
            </div>
            <div style={{ display: "flex", gap: "10px", marginBottom: "30px" }}>
              <button onClick={() => setCurrentSlide("4-owner-add")} style={{ backgroundColor: "#1f2937", color: "white", border: "none", padding: "10px 20px", borderRadius: "6px", cursor: "pointer" }}>Add Property</button>
              <button onClick={() => setCurrentSlide("5-owner-properties")} style={{ backgroundColor: "#1f2937", color: "white", border: "none", padding: "10px 20px", borderRadius: "6px", cursor: "pointer" }}>All Properties</button>
              <button style={{ backgroundColor: "#2563eb", color: "white", border: "none", padding: "10px 20px", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" }}>All Bookings</button>
            </div>
            <div style={{ backgroundColor: "#0b1329", border: "1px solid #1e2d4a", borderRadius: "8px", overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem" }}>
                <thead>
                  <tr style={{ backgroundColor: "#0f1a36", borderBottom: "1px solid #1e2d4a", color: "#94a3b8" }}>
                    <th style={{ padding: "15px", textAlign: "left" }}>Booking ID</th>
                    <th style={{ padding: "15px", textAlign: "left" }}>Owner ID</th>
                    <th style={{ padding: "15px", textAlign: "left" }}>Property ID</th>
                    <th style={{ padding: "15px", textAlign: "left" }}>Tenant ID</th>
                    <th style={{ padding: "15px", textAlign: "left" }}>Name</th>
                    <th style={{ padding: "15px", textAlign: "left" }}>Phone</th>
                    <th style={{ padding: "15px", textAlign: "left" }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map(b => (
                    <tr key={b.bookingId} style={{ borderBottom: "1px solid #111e35" }}>
                      <td style={{ padding: "15px", color: "#cbd5e1" }}>{b.bookingId}</td>
                      <td style={{ padding: "15px", color: "#cbd5e1" }}>{b.ownerId}</td>
                      <td style={{ padding: "15px", color: "#cbd5e1" }}>{b.propertyId}</td>
                      <td style={{ padding: "15px", color: "#cbd5e1" }}>{b.tenantId}</td>
                      <td style={{ padding: "15px", color: "#ffffff" }}>{b.tenantName}</td>
                      <td style={{ padding: "15px", color: "#94a3b8" }}>{b.phone}</td>
                      <td style={{ padding: "15px" }}>
                        <button 
                          onClick={() => toggleBookingStatus(b.bookingId)}
                          style={{
                            backgroundColor: b.status === "booked" ? "#10b981" : "#f59e0b",
                            color: "white", border: "none", padding: "6px 12px", borderRadius: "4px", fontSize: "0.75rem", cursor: "pointer"
                          }}
                        >
                          {b.status === "booked" ? "Booked" : "Agreement Pending"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SLIDE 7: ADMIN - USER CONTROL */}
        {currentSlide === "7-admin-users" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px", paddingBottom: "15px", borderBottom: "1px solid #111e35" }}>
              <h2 style={{ fontSize: "1.2rem", margin: 0, color: "#cbd5e1" }}>Hi Abhi (Admin)</h2>
              <button onClick={() => setCurrentSlide("3-login")} style={{ backgroundColor: "#ef4444", color: "white", border: "none", padding: "6px 16px", borderRadius: "4px", cursor: "pointer" }}>Log Out</button>
            </div>
            <div style={{ display: "flex", gap: "10px", marginBottom: "30px" }}>
              <button style={{ backgroundColor: "#2563eb", color: "white", border: "none", padding: "10px 20px", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" }}>User Control</button>
              <button onClick={() => setCurrentSlide("8-admin-properties")} style={{ backgroundColor: "#1f2937", color: "white", border: "none", padding: "10px 20px", borderRadius: "6px", cursor: "pointer" }}>Properties Control</button>
              <button onClick={() => setCurrentSlide("9-admin-bookings")} style={{ backgroundColor: "#1f2937", color: "white", border: "none", padding: "10px 20px", borderRadius: "6px", cursor: "pointer" }}>Bookings Control</button>
            </div>
            <div style={{ backgroundColor: "#0b1329", border: "1px solid #1e2d4a", borderRadius: "8px", overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem" }}>
                <thead>
                  <tr style={{ backgroundColor: "#0f1a36", borderBottom: "1px solid #1e2d4a", color: "#94a3b8" }}>
                    <th style={{ padding: "15px", textAlign: "left" }}>User ID</th>
                    <th style={{ padding: "15px", textAlign: "left" }}>Name</th>
                    <th style={{ padding: "15px", textAlign: "left" }}>Email</th>
                    <th style={{ padding: "15px", textAlign: "left" }}>Role</th>
                    <th style={{ padding: "15px", textAlign: "left" }}>Access Control</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.userId} style={{ borderBottom: "1px solid #111e35" }}>
                      <td style={{ padding: "15px", color: "#cbd5e1" }}>{u.userId}</td>
                      <td style={{ padding: "15px", color: "#fff" }}>{u.name}</td>
                      <td style={{ padding: "15px", color: "#cbd5e1" }}>{u.email}</td>
                      <td style={{ padding: "15px", color: "#cbd5e1" }}>{u.type}</td>
                      <td style={{ padding: "15px" }}>
                        {u.type === "Owner" ? (
                          <button 
                            onClick={() => toggleUserGrant(u.userId)}
                            style={{
                              backgroundColor: u.granted === "granted" ? "#10b981" : "#ef4444",
                              color: "white", border: "none", padding: "6px 12px", borderRadius: "4px", fontSize: "0.75rem", cursor: "pointer"
                            }}
                          >
                            {u.granted === "granted" ? "Granted" : "Not Granted"}
                          </button>
                        ) : (
                          <span style={{ color: "#94a3b8", fontStyle: "italic" }}>Authorized</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SLIDE 8: ADMIN - PROPERTIES CONTROL */}
        {currentSlide === "8-admin-properties" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px", paddingBottom: "15px", borderBottom: "1px solid #111e35" }}>
              <h2 style={{ fontSize: "1.2rem", margin: 0, color: "#cbd5e1" }}>Hi Abhi (Admin)</h2>
              <button onClick={() => setCurrentSlide("3-login")} style={{ backgroundColor: "#ef4444", color: "white", border: "none", padding: "6px 16px", borderRadius: "4px", cursor: "pointer" }}>Log Out</button>
            </div>
            <div style={{ display: "flex", gap: "10px", marginBottom: "30px" }}>
              <button onClick={() => setCurrentSlide("7-admin-users")} style={{ backgroundColor: "#1f2937", color: "white", border: "none", padding: "10px 20px", borderRadius: "6px", cursor: "pointer" }}>User Control</button>
              <button style={{ backgroundColor: "#2563eb", color: "white", border: "none", padding: "10px 20px", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" }}>Properties Control</button>
              <button onClick={() => setCurrentSlide("9-admin-bookings")} style={{ backgroundColor: "#1f2937", color: "white", border: "none", padding: "10px 20px", borderRadius: "6px", cursor: "pointer" }}>Bookings Control</button>
            </div>
            <div style={{ backgroundColor: "#0b1329", border: "1px solid #1e2d4a", borderRadius: "8px", overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem" }}>
                <thead>
                  <tr style={{ backgroundColor: "#0f1a36", borderBottom: "1px solid #1e2d4a", color: "#94a3b8" }}>
                    <th style={{ padding: "15px", textAlign: "left" }}>Property ID</th>
                    <th style={{ padding: "15px", textAlign: "left" }}>Owner ID</th>
                    <th style={{ padding: "15px", textAlign: "left" }}>Type</th>
                    <th style={{ padding: "15px", textAlign: "left" }}>Ad</th>
                    <th style={{ padding: "15px", textAlign: "left" }}>Price</th>
                    <th style={{ padding: "15px", textAlign: "left" }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {properties.map(p => (
                    <tr key={p.id} style={{ borderBottom: "1px solid #111e35" }}>
                      <td style={{ padding: "15px", color: "#cbd5e1" }}>{p.id}</td>
                      <td style={{ padding: "15px", color: "#cbd5e1" }}>{p.ownerId}</td>
                      <td style={{ padding: "15px", color: "#fff", textTransform: "capitalize" }}>{p.type}</td>
                      <td style={{ padding: "15px", color: "#cbd5e1", textTransform: "capitalize" }}>{p.ad}</td>
                      <td style={{ padding: "15px", color: "#f59e0b" }}>₹{p.price}</td>
                      <td style={{ padding: "15px" }}>
                        <button 
                          onClick={() => setProperties(properties.filter(item => item.id !== p.id))}
                          style={{ backgroundColor: "#ef4444", color: "white", border: "none", padding: "6px 12px", borderRadius: "4px", fontSize: "0.75rem", cursor: "pointer" }}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SLIDE 9: ADMIN - BOOKINGS CONTROL */}
        {currentSlide === "9-admin-bookings" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px", paddingBottom: "15px", borderBottom: "1px solid #111e35" }}>
              <h2 style={{ fontSize: "1.2rem", margin: 0, color: "#cbd5e1" }}>Hi Abhi (Admin)</h2>
              <button onClick={() => setCurrentSlide("3-login")} style={{ backgroundColor: "#ef4444", color: "white", border: "none", padding: "6px 16px", borderRadius: "4px", cursor: "pointer" }}>Log Out</button>
            </div>
            <div style={{ display: "flex", gap: "10px", marginBottom: "30px" }}>
              <button onClick={() => setCurrentSlide("7-admin-users")} style={{ backgroundColor: "#1f2937", color: "white", border: "none", padding: "10px 20px", borderRadius: "6px", cursor: "pointer" }}>User Control</button>
              <button onClick={() => setCurrentSlide("8-admin-properties")} style={{ backgroundColor: "#1f2937", color: "white", border: "none", padding: "10px 20px", borderRadius: "6px", cursor: "pointer" }}>Properties Control</button>
              <button style={{ backgroundColor: "#2563eb", color: "white", border: "none", padding: "10px 20px", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" }}>Bookings Control</button>
            </div>
            <div style={{ backgroundColor: "#0b1329", border: "1px solid #1e2d4a", borderRadius: "8px", overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem" }}>
                <thead>
                  <tr style={{ backgroundColor: "#0f1a36", borderBottom: "1px solid #1e2d4a", color: "#94a3b8" }}>
                    <th style={{ padding: "15px", textAlign: "left" }}>Booking ID</th>
                    <th style={{ padding: "15px", textAlign: "left" }}>Owner ID</th>
                    <th style={{ padding: "15px", textAlign: "left" }}>Property ID</th>
                    <th style={{ padding: "15px", textAlign: "left" }}>Tenant ID</th>
                    <th style={{ padding: "15px", textAlign: "left" }}>Status</th>
                    <th style={{ padding: "15px", textAlign: "left" }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map(b => (
                    <tr key={b.bookingId} style={{ borderBottom: "1px solid #111e35" }}>
                      <td style={{ padding: "15px", color: "#cbd5e1" }}>{b.bookingId}</td>
                      <td style={{ padding: "15px", color: "#cbd5e1" }}>{b.ownerId}</td>
                      <td style={{ padding: "15px", color: "#cbd5e1" }}>{b.propertyId}</td>
                      <td style={{ padding: "15px", color: "#cbd5e1" }}>{b.tenantId}</td>
                      <td style={{ padding: "15px" }}>
                        <span style={{ 
                          color: b.status === "booked" ? "#10b981" : "#f59e0b", 
                          fontWeight: "bold",
                          textTransform: "capitalize"
                        }}>
                          {b.status}
                        </span>
                      </td>
                      <td style={{ padding: "15px" }}>
                        <button 
                          onClick={() => setBookings(bookings.filter(item => item.bookingId !== b.bookingId))}
                          style={{ backgroundColor: "#ef4444", color: "white", border: "none", padding: "6px 12px", borderRadius: "4px", fontSize: "0.75rem", cursor: "pointer" }}
                        >
                          Revoke
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SLIDE 10: RENTER - EXPLORE PROPERTIES (MATCHED VISUALS) */}
        {currentSlide === "10-renter-explore" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px", paddingBottom: "15px", borderBottom: "1px solid #111e35" }}>
              <h2 style={{ fontSize: "1.2rem", margin: 0, color: "#cbd5e1" }}>Hi, Ram</h2>
              <button onClick={() => setCurrentSlide("3-login")} style={{ backgroundColor: "#ef4444", color: "white", border: "none", padding: "6px 16px", borderRadius: "4px", cursor: "pointer" }}>Log Out</button>
            </div>
            
            <div style={{ display: "flex", gap: "10px", marginBottom: "30px" }}>
              <button style={{ backgroundColor: "#2563eb", color: "white", border: "none", padding: "10px 20px", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" }}>All Properties</button>
              <button onClick={() => setCurrentSlide("11-renter-history")} style={{ backgroundColor: "#1f2937", color: "white", border: "none", padding: "10px 20px", borderRadius: "6px", cursor: "pointer" }}>Booking History</button>
            </div>

            {/* Filter Bar */}
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "15px", marginBottom: "30px" }}>
              <input 
                type="text" 
                placeholder="Search by Address..." 
                value={searchAddress}
                onChange={(e) => setSearchAddress(e.target.value)}
                style={{ padding: "12px 16px", borderRadius: "6px", border: "1px solid #1e2d4a", backgroundColor: "#0b1329", color: "#fff" }}
              />
              <select 
                value={filterAdType}
                onChange={(e) => setFilterAdType(e.target.value)}
                style={{ padding: "12px", borderRadius: "6px", border: "1px solid #1e2d4a", backgroundColor: "#0b1329", color: "#fff" }}
              >
                <option value="All">All Ad Types</option>
                <option value="Rent">Rent</option>
                <option value="Sale">Sale</option>
              </select>
              <select 
                value={filterPropType}
                onChange={(e) => setFilterPropType(e.target.value)}
                style={{ padding: "12px", borderRadius: "6px", border: "1px solid #1e2d4a", backgroundColor: "#0b1329", color: "#fff" }}
              >
                <option value="All">All Types</option>
                <option value="Residential">Residential</option>
                <option value="Commercial">Commercial</option>
              </select>
            </div>

            {/* Property Cards Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "25px" }}>
              {filteredProperties.map(p => (
                <div key={p.id} style={{ backgroundColor: "#0b1329", border: "1px solid #1e2d4a", borderRadius: "8px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
                  <img src={p.image} alt="rental preview" style={{ height: "200px", objectFit: "cover", width: "100%" }} />
                  <div style={{ padding: "20px", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <div>
                      <div style={{ display: "flex", gap: "8px", marginBottom: "12px" }}>
                        <span style={{ backgroundColor: "#1e2d4a", color: "#3b82f6", padding: "2px 8px", borderRadius: "12px", fontSize: "0.75rem", textTransform: "capitalize" }}>{p.type} - {p.ad}</span>
                      </div>
                      <p style={{ fontSize: "0.9rem", color: "#e2e8f0", margin: "0 0 10px 0", height: "45px", overflow: "hidden", lineHeight: "1.4" }}>{p.address}</p>
                      <p style={{ fontSize: "0.8rem", color: "#94a3b8", margin: "0 0 6px 0" }}><strong>Owner:</strong> {p.owner}</p>
                      <p style={{ fontSize: "0.8rem", color: "#94a3b8", margin: "0 0 15px 0" }}>
                        <strong>Availability:</strong> <span style={{ color: p.availability === "Available" ? "#10b981" : "#ef4444" }}>{p.availability}</span>
                      </p>
                    </div>
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "10px" }}>
                        <span style={{ fontSize: "1.2rem", fontWeight: "bold", color: "#f59e0b" }}>₹{p.price}</span>
                        <button 
                          onClick={() => {
                            setSelectedProperty(p);
                            setCurrentSlide("12-property-detail");
                          }}
                          style={{ backgroundColor: "#2563eb", color: "#fff", border: "none", padding: "8px 16px", borderRadius: "4px", fontSize: "0.8rem", cursor: "pointer", fontWeight: "600" }}
                        >
                          Get Info / Book
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SLIDE 11: RENTER - BOOKING HISTORY */}
        {currentSlide === "11-renter-history" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px", paddingBottom: "15px", borderBottom: "1px solid #111e35" }}>
              <h2 style={{ fontSize: "1.2rem", margin: 0, color: "#cbd5e1" }}>Hi, Ram</h2>
              <button onClick={() => setCurrentSlide("3-login")} style={{ backgroundColor: "#ef4444", color: "white", border: "none", padding: "6px 16px", borderRadius: "4px", cursor: "pointer" }}>Log Out</button>
            </div>
            
            <div style={{ display: "flex", gap: "10px", marginBottom: "30px" }}>
              <button onClick={() => setCurrentSlide("10-renter-explore")} style={{ backgroundColor: "#1f2937", color: "white", border: "none", padding: "10px 20px", borderRadius: "6px", cursor: "pointer" }}>All Properties</button>
              <button style={{ backgroundColor: "#2563eb", color: "white", border: "none", padding: "10px 20px", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" }}>Booking History</button>
            </div>

            <div style={{ backgroundColor: "#0b1329", border: "1px solid #1e2d4a", borderRadius: "8px", overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem" }}>
                <thead>
                  <tr style={{ backgroundColor: "#0f1a36", borderBottom: "1px solid #1e2d4a", color: "#94a3b8" }}>
                    <th style={{ padding: "15px", textAlign: "left" }}>Booking ID</th>
                    <th style={{ padding: "15px", textAlign: "left" }}>Owner ID</th>
                    <th style={{ padding: "15px", textAlign: "left" }}>Property ID</th>
                    <th style={{ padding: "15px", textAlign: "left" }}>Tenant ID</th>
                    <th style={{ padding: "15px", textAlign: "left" }}>Tenant Name</th>
                    <th style={{ padding: "15px", textAlign: "left" }}>Phone</th>
                    <th style={{ padding: "15px", textAlign: "left" }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map(b => (
                    <tr key={b.bookingId} style={{ borderBottom: "1px solid #111e35" }}>
                      <td style={{ padding: "15px", color: "#cbd5e1" }}>{b.bookingId}</td>
                      <td style={{ padding: "15px", color: "#cbd5e1" }}>{b.ownerId}</td>
                      <td style={{ padding: "15px", color: "#cbd5e1" }}>{b.propertyId}</td>
                      <td style={{ padding: "15px", color: "#cbd5e1" }}>{b.tenantId}</td>
                      <td style={{ padding: "15px", color: "#ffffff" }}>{b.tenantName}</td>
                      <td style={{ padding: "15px", color: "#94a3b8" }}>{b.phone}</td>
                      <td style={{ padding: "15px" }}>
                        <span style={{ 
                          backgroundColor: b.status === "booked" ? "#10b981" : "#f59e0b",
                          color: "white", padding: "4px 10px", borderRadius: "12px", fontSize: "0.75rem", fontWeight: "bold"
                        }}>
                          {b.status === "booked" ? "Rent Agreement Sent" : "Agreement Pending"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SLIDE 12: RENTER - DETAILED PROPERTY SPECIFICATION VIEW */}
        {currentSlide === "12-property-detail" && (
          <div>
            <div style={{ marginBottom: "20px" }}>
              <button 
                onClick={() => setCurrentSlide("10-renter-explore")} 
                style={{ backgroundColor: "transparent", color: "#3b82f6", border: "none", cursor: "pointer", fontSize: "0.9rem" }}
              >
                ← Back to Properties List
              </button>
            </div>
            <div style={{ backgroundColor: "#0b1329", border: "1px solid #1e2d4a", borderRadius: "10px", overflow: "hidden", display: "grid", gridTemplateColumns: "1fr 1fr" }}>
              <img src={selectedProperty.image} alt="detailed property" style={{ width: "100%", height: "100%", minHeight: "350px", objectFit: "cover" }} />
              <div style={{ padding: "40px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
                    <span style={{ backgroundColor: "#2563eb", color: "white", padding: "4px 10px", borderRadius: "12px", fontSize: "0.75rem", textTransform: "capitalize", fontWeight: "bold" }}>
                      {selectedProperty.type} - {selectedProperty.ad}
                    </span>
                    <span style={{ color: selectedProperty.availability === "Available" ? "#10b981" : "#ef4444", fontSize: "0.85rem", fontWeight: "bold", alignSelf: "center" }}>
                      ● {selectedProperty.availability}
                    </span>
                  </div>
                  <h2 style={{ fontSize: "1.6rem", margin: "0 0 15px 0", fontWeight: "bold" }}>Property Specification Sheet</h2>
                  <p style={{ color: "#94a3b8", fontSize: "0.9rem", lineHeight: "1.6", margin: "0 0 20px 0" }}>
                    {selectedProperty.details}
                  </p>
                  <div style={{ backgroundColor: "#080e1e", padding: "15px", borderRadius: "6px", border: "1px solid #1e2d4a", marginBottom: "25px" }}>
                    <p style={{ margin: "0 0 8px 0", fontSize: "0.85rem" }}><strong>Location Address:</strong> <span style={{ color: "#cbd5e1" }}>{selectedProperty.address}</span></p>
                    <p style={{ margin: "0 0 8px 0", fontSize: "0.85rem" }}><strong>Owner Contact No:</strong> <span style={{ color: "#cbd5e1" }}>{selectedProperty.owner}</span></p>
                    <p style={{ margin: 0, fontSize: "0.85rem" }}><strong>Property DB Key ID:</strong> <span style={{ color: "#a855f7", fontFamily: "monospace" }}>{selectedProperty.id}</span></p>
                  </div>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <span style={{ fontSize: "0.8rem", color: "#94a3b8", display: "block" }}>Monthly Pricing</span>
                    <span style={{ fontSize: "2rem", fontWeight: "bold", color: "#f59e0b" }}>₹{selectedProperty.price}</span>
                  </div>
                  <button 
                    onClick={() => {
                      alert(`Successfully requested booking agreement for: ${selectedProperty.address}`);
                      const newBooking = {
                        bookingId: "bkg-" + Date.now(),
                        ownerId: selectedProperty.ownerId,
                        propertyId: selectedProperty.id,
                        tenantId: "688b5e0a05978e69d8499d7f",
                        tenantName: "Ram Agrawal",
                        phone: "91456473247",
                        status: "pending",
                      };
                      setBookings([newBooking, ...bookings]);
                      setCurrentSlide("11-renter-history");
                    }}
                    style={{ backgroundColor: "#10b981", color: "white", border: "none", padding: "12px 28px", borderRadius: "6px", fontSize: "0.95rem", fontWeight: "bold", cursor: "pointer" }}
                  >
                    Confirm Booking Request
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default Home;
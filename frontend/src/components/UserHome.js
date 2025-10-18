import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import UserLogin from "./UserLogin";
import UserRegister from "./UserRegister";
import { User } from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";

function UserHome() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [step, setStep] = useState("home"); // Start with home since they're already redirected here

  // Check if user is logged in on component mount
  useEffect(() => {
    const token = localStorage.getItem("userToken");
    const userData = localStorage.getItem("userData");
    
    if (token && userData) {
      try {
        setUser(JSON.parse(userData));
        setStep("home");
      } catch (error) {
        console.error("Error parsing user data:", error);
        setStep("login");
      }
    } else {
      setStep("login");
    }
  }, []); 


  const container = {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #eef2ff 0%, #e0f2fe 100%)",
    display: "flex",
    flexDirection: "column",
  };

  const section = {
    maxWidth: 1200,
    width: "100%",
    margin: "40px auto 80px",
    padding: "0 24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  const heroCard = {
    width: "100%",
    background: "linear-gradient(180deg, #ffffff, #f8fafc)",
    borderRadius: 16,
    padding: 28,
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    textAlign: "center",
  };

  const welcomeTitle = {
    fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
    fontWeight: 800,
    color: "#0f172a",
    margin: 0,
  };

  const welcomeSub = {
    marginTop: 10,
    color: "#475569",
  };

  const logoutBtn = {
    marginTop: 18,
    background: "linear-gradient(135deg, #ef4444, #b91c1c)",
    color: "#fff",
    border: "none",
    padding: "10px 16px",
    borderRadius: 10,
    cursor: "pointer",
    boxShadow: "0 10px 24px rgba(239,68,68,0.25)",
  };

  const renderStep = () => {
    if (step === "register") {
      return <UserRegister onRegistered={() => setStep("login")} />;
    }
    if (step === "login") {
      return (
        <UserLogin
          onLogin={(u) => {
            setUser(u);
            setStep("home");
          }}
        />
      );
    }
    if (step === "home" && user) {
      return (
        <div style={{ width: "100%", display: "grid", gap: 22 }}>
          {/* HERO */}
          <div style={heroCard}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
              <User size={28} color="#006eff" />
              <div style={{ fontWeight: 700, color: "#006eff" }}>Dashboard</div>
            </div>
            <h2 style={welcomeTitle}>Welcome, {user.username} 🎉</h2>
            <p style={welcomeSub}>You are now logged in. Explore the latest drops and manage your profile.</p>
            <button
              style={logoutBtn}
              onClick={() => {
                localStorage.removeItem("userToken");
                localStorage.removeItem("userData");
                setUser(null);
                navigate("/");
              }}
            >
              Logout
            </button>
          </div>

          {/* QUICK ACTIONS */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
            {[{t:'Browse New Arrivals',d:'See the latest releases and trending fits',c:'#006eff'},{t:'View Orders',d:'Track your recent purchases and delivery',c:'#16a34a'},{t:'Saved Items',d:'Jump back to your wishlist',c:'#f59e0b'},{t:'Edit Profile',d:'Update your details and preferences',c:'#06b6d4'}].map((a,i)=> (
              <div key={i} style={{ background:'#ffffff', borderRadius:16, padding:18, boxShadow:'0 8px 22px rgba(2,6,23,0.06)' }}>
                <div style={{ fontSize:16, fontWeight:700, color:'#0f172a' }}>{a.t}</div>
                <div style={{ color:'#64748b', marginTop:6 }}>{a.d}</div>
                <div style={{ height:4, background:a.c, marginTop:12, borderRadius:999 }} />
              </div>
            ))}
          </div>

          {/* FEATURED CATEGORIES */}
          <div style={{ background:'#ffffff', borderRadius:16, padding:18, boxShadow:'0 8px 22px rgba(2,6,23,0.06)' }}>
            <div style={{ fontWeight:800, color:'#0f172a', marginBottom:12 }}>Featured</div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(180px,1fr))', gap:12 }}>
              {[
                {title:'Street Tees', img:'http://placehold.co/600x400/eff6ff/0f172a?text=Street+Tees'},
                {title:'Hoodies', img:'http://placehold.co/600x400/e2e8f0/0f172a?text=Hoodies'},
                {title:'Accessories', img:'http://placehold.co/600x400/f1f5f9/0f172a?text=Accessories'},
                {title:'Denim', img:'http://placehold.co/600x400/fff7ed/0f172a?text=Denim'}
              ].map((c,i)=> (
                <div key={i} style={{ position:'relative', overflow:'hidden', borderRadius:12 }}>
                  <img src={c.img} alt={c.title} loading="lazy" style={{ width:'100%', height:140, objectFit:'cover', display:'block' }} />
                  <div style={{ position:'absolute', inset:0, background:'linear-gradient(180deg, transparent, rgba(0,0,0,0.5))' }} />
                  <div style={{ position:'absolute', left:10, bottom:10, color:'#fff', fontWeight:700 }}>{c.title}</div>
                </div>
              ))}
            </div>
          </div>

          {/* BENEFITS STRIP */}
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(220px, 1fr))', gap:12 }}>
            {[{t:'Free Shipping',d:'On orders over $75'},{t:'Secure Payments',d:'Trusted gateways & SSL'},{t:'24/7 Support',d:'We are here to help'},{t:'Easy Returns',d:'30-day hassle-free'}].map((b,i)=> (
              <div key={i} style={{ background:'#ffffff', borderRadius:16, padding:18, textAlign:'center', boxShadow:'0 8px 22px rgba(2,6,23,0.06)' }}>
                <div style={{ fontWeight:800, color:'#0f172a' }}>{b.t}</div>
                <div style={{ color:'#64748b', marginTop:6 }}>{b.d}</div>
              </div>
            ))}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <>
      <Header />
      <div style={container}>
        <section style={section}>{renderStep()}</section>
      </div>
      <Footer />
    </>
  );
}

export default UserHome;
import { useState } from "react";

export default function IBSportsApp() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("home");
  const [city, setCity] = useState("pune");
  const [screen, setScreen] = useState("home");
  const [selectedFacility, setSelectedFacility] = useState(null);
  const [selectedCourt, setSelectedCourt] = useState(null);
  const [pendingBooking, setPendingBooking] = useState(null);
  const [facilities] = useState([
    { id:"f1", name:"IB Pickleball Arena Pune", city:"pune", sport:"pickleball", address:"Wakad, Pune", distance:"1.2 km", rating:4.9, icon:"🏓", price:400, courts:[{id:"c1",name:"Court A",capacity:4},{id:"c2",name:"Court B",capacity:4}], featured:true },
    { id:"f2", name:"IB Tennis Complex", city:"pune", sport:"tennis", address:"Koregaon Park, Pune", distance:"2.8 km", rating:4.7, icon:"🎾", price:500, courts:[{id:"c3",name:"Court 1",capacity:2},{id:"c4",name:"Court 2",capacity:2}] },
    { id:"f3", name:"IB Cricket Academy", city:"pune", sport:"cricket", address:"Hinjewadi, Pune", distance:"4.1 km", rating:4.8, icon:"🏏", price:1000, courts:[{id:"c6",name:"Pitch 1",capacity:11}] },
    { id:"f4", name:"IB Badminton Center Mumbai", city:"mumbai", sport:"badminton", address:"Bandra, Mumbai", distance:"0.9 km", rating:4.9, icon:"🏸", price:350, courts:[{id:"c8",name:"Court 1",capacity:4},{id:"c9",name:"Court 2",capacity:4}], featured:true },
    { id:"f5", name:"IB Football Turf Mumbai", city:"mumbai", sport:"football", address:"Andheri, Mumbai", distance:"3.2 km", rating:4.6, icon:"⚽", price:800, courts:[{id:"c10",name:"Turf A",capacity:10}] },
    { id:"f6", name:"IB Sports Hub Bangalore", city:"bangalore", sport:"pickleball", address:"HSR Layout, Bangalore", distance:"1.6 km", rating:4.8, icon:"🏓", price:400, courts:[{id:"c11",name:"Court 1",capacity:4}], featured:true },
  ]);
  const [bookings, setBookings] = useState([]);

  const navigate = (tab) => {
    setActiveTab(tab);
    setScreen(tab);
    setSelectedFacility(null);
  };

  if (!user) return <LoginScreen onLogin={setUser} />;

  return (
    <div style={{ minHeight:"100vh", background:"#080a0c", color:"#fff", fontFamily:"Inter,sans-serif", paddingBottom:80 }}>
      {screen === "home" && <HomeScreen user={user} city={city} setCity={setCity} facilities={facilities} navigate={navigate} onFacilityClick={(f) => { setSelectedFacility(f); setScreen("facility"); }} />}
      {screen === "search" && <SearchScreen city={city} setCity={setCity} facilities={facilities} onFacilityClick={(f) => { setSelectedFacility(f); setScreen("facility"); }} />}
      {screen === "facility" && <FacilityScreen facility={selectedFacility} onBack={() => setScreen(activeTab)} onCourtSelect={(c) => { setSelectedCourt(c); setScreen("slots"); }} />}
      {screen === "slots" && <SlotPicker facility={selectedFacility} court={selectedCourt} onBack={() => setScreen("facility")} onPay={(b) => { setPendingBooking(b); setScreen("payment"); }} bookings={bookings} />}
      {screen === "payment" && <PaymentScreen booking={pendingBooking} onBack={() => setScreen("slots")} onSuccess={(b) => { setBookings([...bookings, b]); setScreen("success"); }} />}
      {screen === "success" && <SuccessScreen booking={pendingBooking} onDone={() => navigate("home")} />}
      {screen === "bookings" && <BookingsScreen bookings={bookings} />}
      {screen === "profile" && <ProfileScreen user={user} bookings={bookings} onLogout={() => setUser(null)} />}
      {screen !== "success" && <BottomNav active={activeTab} onNav={navigate} />}
    </div>
  );
}

function LoginScreen({ onLogin }) {
  const [phone, setPhone] = useState("");
  const [step, setStep] = useState(1);

  return (
    <div style={{ minHeight:"100vh", background:"#080a0c", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:20 }}>
      <div style={{ textAlign:"center", marginBottom:40 }}>
        <div style={{ fontSize:56, marginBottom:10 }}>🏆</div>
        <h1 style={{ fontFamily:"Syne,sans-serif", fontSize:48, fontWeight:800, margin:0, background:"linear-gradient(135deg, #CCFF00, #9eef00)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>IB Sports</h1>
        <p style={{ color:"#666", fontSize:12, marginTop:8, letterSpacing:3, textTransform:"uppercase" }}>Infrastructure Made Easy</p>
      </div>

      <div style={{ background:"rgba(255,255,255,0.05)", backdropFilter:"blur(20px)", border:"1px solid rgba(204,255,0,0.2)", borderRadius:20, padding:32, width:"100%", maxWidth:380 }}>
        {step === 1 ? (
          <>
            <h2 style={{ color:"#fff", fontSize:20, fontWeight:700, marginBottom:20, textAlign:"center" }}>Welcome Back</h2>
            <div style={{ display:"flex", gap:10, marginBottom:20 }}>
              <div style={{ padding:12, background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:10, color:"#CCFF00", fontWeight:700 }}>+91</div>
              <input type="tel" placeholder="98765 43210" value={phone} onChange={e=>setPhone(e.target.value.slice(0,10))} style={{ flex:1, background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:10, padding:12, color:"#fff", outline:"none" }} />
            </div>
            <button onClick={() => phone.length === 10 && setStep(2)} disabled={phone.length < 10} style={{ width:"100%", background:"linear-gradient(135deg, #CCFF00, #9eef00)", color:"#080a0c", border:"none", borderRadius:12, padding:14, fontWeight:700, fontSize:14, cursor: phone.length < 10 ? "not-allowed" : "pointer", opacity: phone.length < 10 ? 0.5 : 1 }}>Send OTP</button>
          </>
        ) : (
          <>
            <h2 style={{ color:"#fff", fontSize:20, fontWeight:700, marginBottom:10, textAlign:"center" }}>Verify OTP</h2>
            <p style={{ color:"#666", fontSize:13, textAlign:"center", marginBottom:20 }}>Sent to +91 {phone}</p>
            <button onClick={() => onLogin({name:"Rahul K.", phone:`+91${phone}`, isGuest:false, isAdmin:true})} style={{ width:"100%", background:"linear-gradient(135deg, #CCFF00, #9eef00)", color:"#080a0c", border:"none", borderRadius:12, padding:14, fontWeight:700, fontSize:14, cursor:"pointer" }}>Verify & Continue</button>
          </>
        )}
      </div>

      <div style={{ display:"flex", alignItems:"center", gap:12, margin:"24px 0", width:"100%", maxWidth:380 }}>
        <div style={{ flex:1, height:1, background:"rgba(255,255,255,0.1)" }} />
        <span style={{ color:"#666", fontSize:12 }}>OR</span>
        <div style={{ flex:1, height:1, background:"rgba(255,255,255,0.1)" }} />
      </div>

      <div onClick={() => onLogin({name:"Guest", phone:null, isGuest:true, isAdmin:false})} style={{ background:"rgba(255,255,255,0.03)", border:"1px dashed rgba(255,255,255,0.2)", borderRadius:16, padding:20, width:"100%", maxWidth:380, cursor:"pointer", transition:"all 0.3s" }}>
        <div style={{ display:"flex", alignItems:"center", gap:16 }}>
          <div style={{ width:50, height:50, borderRadius:12, background:"rgba(255,255,255,0.05)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:24 }}>👻</div>
          <div style={{ flex:1 }}>
            <p style={{ color:"#fff", fontSize:15, fontWeight:600, margin:0 }}>Continue as Guest</p>
            <p style={{ color:"#666", fontSize:12, margin:"4px 0 0" }}>Browse without signing up</p>
          </div>
          <span style={{ color:"#CCFF00", fontSize:20 }}>→</span>
        </div>
      </div>
    </div>
  );
}

function HomeScreen({ user, city, setCity, facilities, navigate, onFacilityClick }) {
  const cities = [{id:"pune",name:"Pune",icon:"🏙️"},{id:"mumbai",name:"Mumbai",icon:"🌆"},{id:"bangalore",name:"Bangalore",icon:"🌃"}];
  const sports = [{id:"pickleball",name:"Pickleball",icon:"🏓"},{id:"badminton",name:"Badminton",icon:"🏸"},{id:"cricket",name:"Cricket",icon:"🏏"},{id:"football",name:"Football",icon:"⚽"},{id:"basketball",name:"Basketball",icon:"🏀"},{id:"tennis",name:"Tennis",icon:"🎾"}];
  const featured = facilities.filter(f => f.city === city && f.featured);

  return (
    <div style={{ padding:20 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <div>
          <p style={{ color:"#666", fontSize:12, textTransform:"uppercase", letterSpacing:1 }}>Welcome{user.isGuest ? "" : " back"}</p>
          <h1 style={{ fontSize:24, fontWeight:800, margin:"4px 0 0" }}>Hi, {user.isGuest ? "Guest" : user.name.split(" ")[0]} 👋</h1>
        </div>
        <div style={{ width:48, height:48, borderRadius:"50%", background:"linear-gradient(135deg, rgba(204,255,0,0.2), rgba(204,255,0,0.05))", border:"2px solid rgba(204,255,0,0.3)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, cursor:"pointer" }} onClick={() => navigate("profile")}>{user.isGuest ? "👻" : "👤"}</div>
      </div>

      <div style={{ display:"flex", gap:8, overflowX:"auto", marginBottom:24 }}>
        {cities.map(c => (
          <button key={c.id} onClick={() => setCity(c.id)} style={{ display:"flex", alignItems:"center", gap:8, padding:"10px 16px", borderRadius:20, whiteSpace:"nowrap", border: city===c.id ? "2px solid rgba(204,255,0,0.4)" : "2px solid transparent", background: city===c.id ? "rgba(204,255,0,0.15)" : "rgba(255,255,255,0.05)", color:"#fff", fontWeight:700, fontSize:14, cursor:"pointer", transition:"all 0.3s", transform: city===c.id ? "scale(1.05)" : "scale(1)" }}>
            <span style={{ fontSize:20 }}>{c.icon}</span> {c.name}
          </button>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:28 }}>
        {sports.map(s => {
          const count = facilities.filter(f => f.city === city && f.sport === s.id).length;
          return (
            <div key={s.id} onClick={() => navigate("search")} style={{ background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:16, padding:16, textAlign:"center", cursor:"pointer", transition:"all 0.3s" }}>
              <div style={{ fontSize:32, marginBottom:8 }}>{s.icon}</div>
              <p style={{ fontSize:13, fontWeight:700, margin:0 }}>{s.name}</p>
              <p style={{ fontSize:11, color: count ? "#CCFF00" : "#666", marginTop:4 }}>{count} venue{count !== 1 ? "s" : ""}</p>
            </div>
          );
        })}
      </div>

      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
        <h2 style={{ fontSize:18, fontWeight:800, margin:0 }}>⭐ Featured Venues</h2>
        <button onClick={() => navigate("search")} style={{ color:"#CCFF00", fontSize:13, fontWeight:600, background:"rgba(204,255,0,0.1)", border:"1px solid rgba(204,255,0,0.2)", padding:"6px 12px", borderRadius:16, cursor:"pointer" }}>View all →</button>
      </div>

      <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
        {featured.map(f => (
          <div key={f.id} onClick={() => onFacilityClick(f)} style={{ background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:16, padding:16, cursor:"pointer", transition:"all 0.3s", position:"relative" }}>
            <div style={{ position:"absolute", left:0, top:0, bottom:0, width:4, background:"#CCFF00" }} />
            <div style={{ display:"flex", alignItems:"center", gap:14 }}>
              <div style={{ width:60, height:60, borderRadius:14, background:"rgba(204,255,0,0.1)", border:"1px solid rgba(204,255,0,0.2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:28 }}>{f.icon}</div>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:4 }}>
                  <h3 style={{ fontSize:15, fontWeight:700, margin:0 }}>{f.name}</h3>
                  <span style={{ background:"#CCFF00", color:"#080a0c", fontSize:9, fontWeight:700, padding:"2px 8px", borderRadius:12 }}>FEATURED</span>
                </div>
                <p style={{ color:"#999", fontSize:12, margin:"4px 0" }}>📍 {f.address}</p>
                <div style={{ display:"flex", alignItems:"center", gap:10, marginTop:6 }}>
                  <span style={{ color:"#CCFF00", fontSize:12, fontWeight:700 }}>⭐ {f.rating}</span>
                  <span style={{ color:"#666" }}>•</span>
                  <span style={{ color:"#999", fontSize:12 }}>{f.courts.length} courts</span>
                  <span style={{ color:"#666" }}>•</span>
                  <span style={{ color:"#999", fontSize:12 }}>{f.distance}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SearchScreen({ city, setCity, facilities, onFacilityClick }) {
  const cities = [{id:"pune",name:"Pune",icon:"🏙️"},{id:"mumbai",name:"Mumbai",icon:"🌆"},{id:"bangalore",name:"Bangalore",icon:"🌃"}];
  const filtered = facilities.filter(f => f.city === city);

  return (
    <div style={{ padding:20 }}>
      <h1 style={{ fontSize:24, fontWeight:800, marginBottom:20 }}>🔍 Search Venues</h1>
      
      <div style={{ display:"flex", gap:8, overflowX:"auto", marginBottom:20 }}>
        {cities.map(c => (
          <button key={c.id} onClick={() => setCity(c.id)} style={{ display:"flex", alignItems:"center", gap:8, padding:"10px 16px", borderRadius:20, whiteSpace:"nowrap", border: city===c.id ? "1px solid rgba(204,255,0,0.4)" : "1px solid rgba(255,255,255,0.1)", background: city===c.id ? "rgba(204,255,0,0.15)" : "rgba(255,255,255,0.05)", color: city===c.id ? "#CCFF00" : "#aaa", fontWeight:600, fontSize:13, cursor:"pointer" }}>
            {c.icon} {c.name}
          </button>
        ))}
      </div>

      <p style={{ color:"#999", fontSize:13, marginBottom:16 }}>{filtered.length} venue{filtered.length !== 1 ? "s" : ""} found</p>

      <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
        {filtered.map(f => (
          <div key={f.id} onClick={() => onFacilityClick(f)} style={{ background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:16, padding:16, cursor:"pointer" }}>
            <div style={{ display:"flex", alignItems:"center", gap:14 }}>
              <div style={{ width:56, height:56, borderRadius:12, background:"rgba(204,255,0,0.1)", border:"1px solid rgba(204,255,0,0.2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:24 }}>{f.icon}</div>
              <div style={{ flex:1 }}>
                <h3 style={{ fontSize:14, fontWeight:700, margin:"0 0 4px" }}>{f.name}</h3>
                <p style={{ color:"#999", fontSize:12, margin:"4px 0" }}>📍 {f.address}</p>
                <div style={{ display:"flex", alignItems:"center", gap:10, marginTop:6 }}>
                  <span style={{ color:"#CCFF00", fontSize:11, fontWeight:700 }}>⭐ {f.rating}</span>
                  <span style={{ color:"#666" }}>•</span>
                  <span style={{ color:"#999", fontSize:11 }}>{f.courts.length} courts</span>
                </div>
              </div>
              <div style={{ textAlign:"right" }}>
                <p style={{ fontSize:14, fontWeight:800, margin:0 }}>₹{f.price}</p>
                <p style={{ color:"#666", fontSize:11, marginTop:2 }}>/hour</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FacilityScreen({ facility, onBack, onCourtSelect }) {
  return (
    <div style={{ padding:20 }}>
      <button onClick={onBack} style={{ color:"#999", fontSize:14, background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", cursor:"pointer", padding:"8px 16px", borderRadius:12, display:"flex", alignItems:"center", gap:6, marginBottom:20, fontWeight:600 }}>← Back</button>

      <div style={{ borderRadius:24, padding:32, marginBottom:28, background:"linear-gradient(135deg, rgba(204,255,0,0.15), rgba(8,10,12,0.95))", border:"1px solid rgba(204,255,0,0.3)", minHeight:220 }}>
        <div style={{ fontSize:64, marginBottom:12 }}>{facility.icon}</div>
        <h1 style={{ fontSize:26, fontWeight:800, margin:"0 0 6px" }}>{facility.name}</h1>
        <p style={{ color:"#999", fontSize:13, margin:"0 0 16px" }}>📍{facility.address} • {facility.distance}</p>
        <div style={{ display:"flex", flexWrap:"wrap", gap:10 }}>
          <span style={{ background:"#CCFF00", color:"#080a0c", fontSize:11, fontWeight:700, padding:"4px 12px", borderRadius:16 }}>⭐ {facility.rating}</span>
          <span style={{ background:"rgba(255,255,255,0.1)", color:"#fff", fontSize:11, fontWeight:700, padding:"4px 12px", borderRadius:16 }}>{facility.courts.length} Courts</span>
        </div>
      </div>

      <h2 style={{ fontSize:18, fontWeight:800, margin:"0 0 16px" }}>🏟️ Select a Court</h2>

      <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
        {facility.courts.map(court => (
          <div key={court.id} onClick={() => onCourtSelect(court)} style={{ background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:18, padding:20, cursor:"pointer" }}>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
              <div>
                <h3 style={{ fontSize:16, fontWeight:700, margin:"0 0 6px" }}>{court.name}</h3>
                <p style={{ color:"#999", fontSize:13, margin:"0 0 8px" }}>👥 Up to {court.capacity} players</p>
                <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <div style={{ width:8, height:8, borderRadius:"50%", background:"#4ade80" }} />
                  <span style={{ color:"#4ade80", fontSize:12, fontWeight:600 }}>Available now</span>
                </div>
              </div>
              <div style={{ textAlign:"right" }}>
                <p style={{ fontSize:20, fontWeight:800, margin:0 }}>₹{facility.price}</p>
                <p style={{ color:"#666", fontSize:11, marginTop:4 }}>per hour</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SlotPicker({ facility, court, onBack, onPay, bookings }) {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedSlot, setSelectedSlot] = useState(null);
  const slots = [6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22];
  const days = Array.from({length: 7}, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    return date;
  });

  const formatTime = (hour) => {
    const period = hour >= 12 ? "PM" : "AM";
    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
    return `${displayHour}:00 ${period}`;
  };

  const isSlotTaken = (hour) => {
    return bookings.some(b => 
      b.courtId === court.id && 
      b.date === selectedDate.toDateString() && 
      b.hour === hour
    );
  };

  return (
    <div style={{ padding:20 }}>
      <button onClick={onBack} style={{ color:"#999", fontSize:14, background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", cursor:"pointer", padding:"8px 16px", borderRadius:12, display:"flex", alignItems:"center", gap:6, marginBottom:20, fontWeight:600 }}>← Back</button>
      
      <h1 style={{ fontSize:22, fontWeight:800, margin:"0 0 4px" }}>{court.name}</h1>
      <p style={{ color:"#666", fontSize:13, marginBottom:20 }}>{facility.name} • ₹{facility.price}/hr</p>

      <div style={{ display:"flex", gap:8, overflowX:"auto", marginBottom:20 }}>
        {days.map((date, i) => {
          const isSelected = date.toDateString() === selectedDate.toDateString();
          return (
            <button key={i} onClick={() => {setSelectedDate(date); setSelectedSlot(null);}} style={{ minWidth:60, padding:"12px 8px", borderRadius:14, background: isSelected ? "linear-gradient(135deg, #CCFF00, #9eef00)" : "rgba(255,255,255,0.05)", border: isSelected ? "none" : "1px solid rgba(255,255,255,0.1)", color: isSelected ? "#080a0c" : "#fff", fontWeight:700, fontSize:13, cursor:"pointer", textAlign:"center" }}>
              <div style={{ fontSize:11, marginBottom:4 }}>{["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][date.getDay()]}</div>
              <div style={{ fontSize:18, fontWeight:800 }}>{date.getDate()}</div>
              {i === 0 && <div style={{ fontSize:9, marginTop:2 }}>Today</div>}
            </button>
          );
        })}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10, marginBottom:100 }}>
        {slots.map(hour => {
          const isTaken = isSlotTaken(hour);
          const isSelected = selectedSlot === hour;
          const isPast = selectedDate.toDateString() === new Date().toDateString() && hour <= new Date().getHours();
          
          return (
            <button key={hour} disabled={isTaken || isPast} onClick={() => setSelectedSlot(hour)} style={{ padding:"16px 8px", borderRadius:14, background: isSelected ? "linear-gradient(135deg, #CCFF00, #9eef00)" : isTaken ? "rgba(239,68,68,0.1)" : isPast ? "rgba(255,255,255,0.03)" : "rgba(204,255,0,0.08)", border: isSelected ? "2px solid #CCFF00" : isTaken ? "1px solid rgba(239,68,68,0.3)" : "1px solid rgba(204,255,0,0.2)", color: isSelected ? "#080a0c" : isTaken ? "#ef4444" : isPast ? "#444" : "#CCFF00", fontWeight:700, fontSize:14, cursor: isTaken || isPast ? "not-allowed" : "pointer", opacity: isPast ? 0.3 : 1 }}>
              {formatTime(hour)}
              {isTaken && <div style={{ fontSize:10, marginTop:4, fontWeight:400 }}>Sold out</div>}
              {isPast && <div style={{ fontSize:10, marginTop:4, fontWeight:400 }}>Past</div>}
            </button>
          );
        })}
      </div>

      {selectedSlot !== null && (
        <div style={{ position:"fixed", bottom:80, left:20, right:20, background:"rgba(8,10,12,0.95)", backdropFilter:"blur(20px)", border:"1px solid rgba(204,255,0,0.2)", borderRadius:20, padding:"16px 20px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div>
            <p style={{ fontSize:16, fontWeight:700, margin:0 }}>{formatTime(selectedSlot)} – {formatTime(selectedSlot + 1)}</p>
            <p style={{ color:"#666", fontSize:12, marginTop:4 }}>{court.name} • 60 min</p>
          </div>
          <button onClick={() => onPay({facilityId: facility.id, facilityName: facility.name, courtId: court.id, courtName: court.name, date: selectedDate.toDateString(), hour: selectedSlot, price: facility.price, id: Date.now().toString()})} style={{ background:"linear-gradient(135deg, #CCFF00, #9eef00)", color:"#080a0c", border:"none", borderRadius:12, padding:"12px 24px", fontWeight:700, fontSize:14, cursor:"pointer" }}>Pay ₹{facility.price}</button>
        </div>
      )}
    </div>
  );
}

function PaymentScreen({ booking, onBack, onSuccess }) {
  const [processing, setProcessing] = useState(false);

  const handlePayment = () => {
    setProcessing(true);
    setTimeout(() => {
      onSuccess(booking);
    }, 2000);
  };

  return (
    <div style={{ padding:20 }}>
      <button onClick={onBack} style={{ color:"#999", fontSize:14, background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", cursor:"pointer", padding:"8px 16px", borderRadius:12, display:"flex", alignItems:"center", gap:6, marginBottom:20, fontWeight:600 }}>← Back</button>
      
      <h1 style={{ fontSize:24, fontWeight:800, marginBottom:24 }}>💳 Payment</h1>

      <div style={{ background:"rgba(255,255,255,0.05)", border:"1px solid rgba(204,255,0,0.15)", borderRadius:20, padding:20, marginBottom:24 }}>
        <h2 style={{ fontSize:16, fontWeight:700, margin:"0 0 6px" }}>{booking.facilityName}</h2>
        <p style={{ color:"#999", fontSize:13, margin:"0 0 16px" }}>{booking.courtName} • {booking.date}</p>
        
        <div style={{ borderTop:"1px solid rgba(255,255,255,0.1)", paddingTop:16, marginTop:16 }}>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
            <span style={{ color:"#999", fontSize:13 }}>Court booking</span>
            <span style={{ color:"#fff", fontSize:13, fontWeight:600 }}>₹{booking.price}</span>
          </div>
        </div>

        <div style={{ borderTop:"1px solid rgba(255,255,255,0.1)", paddingTop:16, marginTop:16, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <span style={{ color:"#fff", fontSize:16, fontWeight:700 }}>Total</span>
          <span style={{ fontSize:24, fontWeight:800, color:"#CCFF00" }}>₹{booking.price}</span>
        </div>
      </div>

      <button onClick={handlePayment} disabled={processing} style={{ width:"100%", background: processing ? "rgba(204,255,0,0.3)" : "linear-gradient(135deg, #CCFF00, #9eef00)", color:"#080a0c", border:"none", borderRadius:14, padding:16, fontWeight:700, fontSize:15, cursor: processing ? "not-allowed" : "pointer" }}>
        {processing ? "Processing..." : `Pay ₹${booking.price}`}
      </button>
    </div>
  );
}

function SuccessScreen({ booking, onDone }) {
  return (
    <div style={{ minHeight:"100vh", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:20 }}>
      <div style={{ textAlign:"center" }}>
        <div style={{ width:100, height:100, borderRadius:"50%", background:"rgba(204,255,0,0.1)", border:"3px solid rgba(204,255,0,0.4)", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 24px" }}>
          <span style={{ fontSize:48 }}>✅</span>
        </div>
        
        <h1 style={{ fontSize:28, fontWeight:800, margin:"0 0 8px" }}>Booking Confirmed!</h1>
        <p style={{ color:"#666", fontSize:14, marginBottom:32 }}>WhatsApp confirmation sent</p>

        <div style={{ background:"rgba(255,255,255,0.05)", border:"1px solid rgba(204,255,0,0.15)", borderRadius:20, padding:24, marginBottom:32, textAlign:"left", maxWidth:340 }}>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:16 }}>
            <span style={{ color:"#666", fontSize:11, textTransform:"uppercase" }}>Booking ID</span>
            <span style={{ color:"#CCFF00", fontSize:12, fontWeight:700 }}>#{booking.id.slice(-6)}</span>
          </div>
          
          <div style={{ borderTop:"1px solid rgba(255,255,255,0.1)", paddingTop:16 }}>
            {[["Venue", booking.facilityName], ["Court", booking.courtName], ["Date", booking.date], ["Time", `${booking.hour}:00 - ${booking.hour + 1}:00`]].map(([label, value], i) => (
              <div key={i} style={{ display:"flex", justifyContent:"space-between", marginBottom: i < 3 ? 10 : 0 }}>
                <span style={{ color:"#999", fontSize:13 }}>{label}</span>
                <span style={{ color:"#fff", fontSize:13, fontWeight:600 }}>{value}</span>
              </div>
            ))}
          </div>

          <div style={{ borderTop:"1px solid rgba(255,255,255,0.1)", paddingTop:16, marginTop:16, display:"flex", justifyContent:"space-between" }}>
            <span style={{ color:"#999", fontSize:13 }}>Paid</span>
            <span style={{ fontSize:18, fontWeight:800, color:"#CCFF00" }}>₹{booking.price}</span>
          </div>
        </div>

        <button onClick={onDone} style={{ background:"linear-gradient(135deg, #CCFF00, #9eef00)", color:"#080a0c", border:"none", borderRadius:14, padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer" }}>Back to Home</button>
      </div>
    </div>
  );
}

function BookingsScreen({ bookings }) {
  return (
    <div style={{ padding:20 }}>
      <h1 style={{ fontSize:24, fontWeight:800, marginBottom:24 }}>📋 My Bookings</h1>
      
      {bookings.length === 0 ? (
        <div style={{ textAlign:"center", paddingTop:80 }}>
          <div style={{ fontSize:64, marginBottom:16, opacity:0.4 }}>📋</div>
          <p style={{ color:"#666", fontSize:16, fontWeight:600 }}>No bookings yet</p>
          <p style={{ color:"#444", fontSize:14, marginTop:8 }}>Start exploring venues nearby</p>
        </div>
      ) : (
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {bookings.slice().reverse().map(booking => (
            <div key={booking.id} style={{ background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:18, padding:18 }}>
              <div style={{ display:"flex", alignItems:"center", gap:14 }}>
                <div style={{ width:54, height:54, borderRadius:14, background:"rgba(204,255,0,0.1)", border:"1px solid rgba(204,255,0,0.2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:26 }}>🏓</div>
                <div style={{ flex:1 }}>
                  <h3 style={{ fontSize:15, fontWeight:700, margin:"0 0 4px" }}>{booking.facilityName}</h3>
                  <p style={{ color:"#999", fontSize:12, margin:"4px 0" }}>{booking.courtName} • {booking.date}</p>
                  <p style={{ color:"#999", fontSize:12, margin:"2px 0" }}>{booking.hour}:00 - {booking.hour + 1}:00</p>
                </div>
                <div>
                  <p style={{ fontSize:16, fontWeight:800, margin:0, color:"#CCFF00" }}>₹{booking.price}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ProfileScreen({ user, bookings, onLogout }) {
  const totalSpent = bookings.reduce((sum, b) => sum + b.price, 0);
  
  return (
    <div style={{ padding:20 }}>
      <h1 style={{ fontSize:24, fontWeight:800, marginBottom:24 }}>👤 Profile</h1>
      
      <div style={{ background:"rgba(255,255,255,0.05)", border:"1px solid rgba(204,255,0,0.15)", borderRadius:20, padding:28, textAlign:"center", marginBottom:20 }}>
        <div style={{ width:72, height:72, borderRadius:"50%", background:"linear-gradient(135deg, rgba(204,255,0,0.2), rgba(204,255,0,0.05))", border:"3px solid rgba(204,255,0,0.3)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:32, margin:"0 auto 16px" }}>
          {user.isGuest ? "👻" : "👤"}
        </div>
        <h2 style={{ fontSize:20, fontWeight:800, margin:0 }}>{user.name}</h2>
        <p style={{ color:"#666", fontSize:13, marginTop:6 }}>{user.isGuest ? "Guest account" : user.phone}</p>

        <div style={{ display:"flex", justifyContent:"center", gap:32, marginTop:24, paddingTop:24, borderTop:"1px solid rgba(255,255,255,0.1)" }}>
          <div>
            <p style={{ fontSize:24, fontWeight:800, margin:0 }}>{bookings.length}</p>
            <p style={{ color:"#666", fontSize:12, marginTop:6 }}>Bookings</p>
          </div>
          <div>
            <p style={{ fontSize:24, fontWeight:800, margin:0, color:"#CCFF00" }}>₹{totalSpent}</p>
            <p style={{ color:"#666", fontSize:12, marginTop:6 }}>Spent</p>
          </div>
        </div>
      </div>

      <button onClick={onLogout} style={{ width:"100%", background:"rgba(255,70,70,0.1)", color:"#ff6b6b", border:"1px solid rgba(255,70,70,0.25)", borderRadius:14, padding:16, fontWeight:700, fontSize:14, cursor:"pointer" }}>
        🚪 Log Out
      </button>
    </div>
  );
}

function BottomNav({ active, onNav }) {
  const tabs = [{id:"home",label:"Home",icon:"🏠"},{id:"search",label:"Search",icon:"🔍"},{id:"bookings",label:"Bookings",icon:"📋"},{id:"profile",label:"Profile",icon:"👤"}];
  return (
    <div style={{ position:"fixed", bottom:0, left:0, right:0, display:"flex", justifyContent:"space-around", padding:"12px 8px 16px", background:"rgba(8,10,12,0.95)", backdropFilter:"blur(20px)", borderTop:"1px solid rgba(204,255,0,0.15)" }}>
      {tabs.map(t => (
        <button key={t.id} onClick={() => onNav(t.id)} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:4, background:"none", border:"none", cursor:"pointer", opacity: active===t.id ? 1 : 0.5, padding:"8px 12px", borderRadius:12, backgroundColor: active===t.id ? "rgba(204,255,0,0.1)" : "transparent" }}>
          <span style={{ fontSize:22 }}>{t.icon}</span>
          <span style={{ fontSize:11, fontWeight:700, color: active===t.id ? "#CCFF00" : "#999" }}>{t.label}</span>
        </button>
      ))}
    </div>
  );
}
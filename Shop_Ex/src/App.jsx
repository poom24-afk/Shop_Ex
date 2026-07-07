import { useEffect, useState } from "react";
import "./App.css";
import contactPhoto from "./assets/ChafPoom.png";
import usersData from "./data/users.json";

const restaurants = [
  {
    name: "ฝีมือแม่สุขโยธิน",
    description:
      "ร้านอาหารไทยพื้นบ้านรสชาติเข้มข้นที่เน้นเมนูหม้อไฟ แกงส้ม และอาหารจานเดียวแบบดั้งเดิม",
    location: "ที่อยู่: GVQM+H3P, ซอย, ตำบล นาโฉง อำเภอเมืองสระบุรี 18000",
    image:
      "https://img.wongnai.com/p/1920x0/2019/09/13/1f4e8931fb0244829e917d8df2f41ace.jpg",
    mapLink: "https://www.google.com/maps/place/Mother's+Home+Cooking/@14.5389592,100.8827043,17z/data=!3m1!4b1!4m6!3m5!1s0x311deed1313b6547:0x546bf616f79c8b29!8m2!3d14.5389592!4d100.8827043!16s%2Fg%2F11cn9g5jxk?entry=ttu&g_ep=EgoyMDI2MDYyNC4wIKXMDSoASAFQAw%3D%3D",
  },
  {
    name: "ส.พาณิชย์ เกี๊ยวกรอบ",
    description:
      "เกี๊ยวกรอบสูตรเด็ด น้ำราดเข้มข้น กรอบนอกนุ่มใน เสิร์ฟพร้อมเครื่องเคียงครบครัน",
    location: "ที่อยู่: HR2W+C4R ตำบล เสาไห้ อำเภอ เสาไห้ สระบุรี 18160",
    image:
      "https://www.ryoiireview.com/upload/article/202205/1651574475_395f51acc2144cd2dbe337a6f39c3214.jpg",
    mapLink: "https://www.google.com/maps/place/Kieow+Krob+100+years+restaurant/@14.5511151,100.8426887,17z/data=!3m1!4b1!4m6!3m5!1s0x311defaa008d7983:0x2b1398631053f85a!8m2!3d14.5511151!4d100.8452636!16s%2Fg%2F11bbw_z3wq?entry=ttu&g_ep=EgoyMDI2MDYyNC4wIKXMDSoASAFQAw%3D%3D",
  },
  {
    name: "แพทริค คาเฟ่",
    description:
      "คาเฟ่สไตล์อบอุ่น มีเมนูกาแฟ ขนมหวาน และชานม พร้อมพื้นที่ถ่ายรูปน่ารัก",
    location: "ที่อยู่: 77 7 ตำบล ห้วยทราย อำเภอหนองแค สระบุรี 18230",
    image:
      "https://lh3.googleusercontent.com/gps-cs-s/APNQkAHpS9bhsv9y70ffKThdv-fT3Wh7Y7Oxud8YndRhKl3uUiVU_KelGXZ-uQYEUy6mjQf87OYBDNX6YinhbXa63jb4YgrMtUXqOMAtjqXN2BCV_5Gmy0q4RQy1A19VRyg3IHDQsEIBYy6gfrvR=s1360-w1360-h1020-rw",
    mapLink: "https://www.google.com/maps/place/Patrick+Cafe/@14.4111589,100.8931253,17.29z/data=!4m6!3m5!1s0x311deb41f9c8e329:0x6ec1fa9a2807521d!8m2!3d14.4113057!4d100.894783!16s%2Fg%2F11jfpkytmn?entry=ttu&g_ep=EgoyMDI2MDYyNC4wIKXMDSoASAFQAw%3D%3D",
  },
];

const contact = {
  name: "นักศึกษา: นายพัทธดนย์ ผ่องอารมย์",
  email: "dolphinpoom24@google.com",
  phone: "091-676-6767",
  photo: contactPhoto,
};

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [attempts, setAttempts] = useState(0);
  const [lockedUntil, setLockedUntil] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [message, setMessage] = useState("กรุณาเข้าสู่ระบบเพื่อดูข้อมูลร้าน");

  const maxAttempts = Number(usersData.security?.maxAttempts || 5);
  const lockoutMinutes = Number(usersData.security?.lockoutMinutes || 5);

  const formatCountdown = (seconds) => {
    const safeSeconds = Math.max(0, seconds);
    const mins = String(Math.floor(safeSeconds / 60)).padStart(2, "0");
    const secs = String(safeSeconds % 60).padStart(2, "0");
    return `${mins}:${secs}`;
  };

  useEffect(() => {
    if (typeof window === "undefined") return;

    const savedAttempts = Number(window.localStorage.getItem("shop-login-attempts") || 0);
    const savedLockedUntil = Number(window.localStorage.getItem("shop-login-locked-until") || 0);
    const savedUser = window.localStorage.getItem("shop-login-user");

    setAttempts(savedAttempts);
    setLockedUntil(savedLockedUntil);

    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
    }

    if (savedLockedUntil > Date.now()) {
      setTimeLeft(Math.ceil((savedLockedUntil - Date.now()) / 1000));
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    window.localStorage.setItem("shop-login-attempts", String(attempts));
    window.localStorage.setItem("shop-login-locked-until", String(lockedUntil));
    if (currentUser) {
      window.localStorage.setItem("shop-login-user", JSON.stringify(currentUser));
    } else {
      window.localStorage.removeItem("shop-login-user");
    }
  }, [attempts, currentUser, lockedUntil]);

useEffect(() => {
  if (!lockedUntil || lockedUntil <= Date.now()) {
    if (timeLeft !== 0) setTimeLeft(0);

    // รีเซ็ตเมื่อหมดเวลาล็อก
    if (lockedUntil !== 0) {
      setAttempts(0);
      setLockedUntil(0);

      if (typeof window !== "undefined") {
        window.localStorage.setItem("shop-login-attempts", "0");
        window.localStorage.setItem("shop-login-locked-until", "0");
      }

      setMessage("ระบบปลดล็อกแล้ว คุณสามารถลองเข้าสู่ระบบใหม่ได้แล้ว");
    }

    return;
  }

  const timer = window.setInterval(() => {
    const remaining = Math.max(
      0,
      Math.ceil((lockedUntil - Date.now()) / 1000)
    );

    setTimeLeft(remaining);
  }, 1000);

  return () => window.clearInterval(timer);

}, [lockedUntil, timeLeft]);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!username.trim() || !password.trim()) {
      setMessage("กรุณากรอกชื่อผู้ใช้และรหัสผ่านให้ครบถ้วน");
      return;
    }

    const now = Date.now();
    if (lockedUntil > now) {
      setMessage("บัญชีถูกล็อกไว้ชั่วคราว กรุณาลองใหม่ภายหลัง");
      return;
    }

    const matchedUser = usersData.users.find(
      (user) => user.username === username.trim() && user.password === password
    );

    if (matchedUser) {
      setIsLoggedIn(true);
      setCurrentUser(matchedUser);
      setAttempts(0);
      setLockedUntil(0);
      setTimeLeft(0);
      setMessage(`ยินดีต้อนรับ ${matchedUser.name}`);
      return;
    }

    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);

    if (nextAttempts >= maxAttempts) {
      const nextLockedUntil = now + lockoutMinutes * 60 * 1000;
      setLockedUntil(nextLockedUntil);
      setTimeLeft(lockoutMinutes * 60);
      setMessage(`ใส่ผิดเกิน ${maxAttempts} ครั้ง ระบบจะล็อกไว้ชั่วคราว`);
    } else {
      setMessage(`รหัสไม่ถูกต้อง เหลือ ${maxAttempts - nextAttempts} ครั้งก่อนถูกล็อก`);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setPassword("");
    setMessage("คุณออกจากระบบแล้ว กรุณาเข้าสู่ระบบอีกครั้ง");
    if (typeof window !== "undefined") {
      window.localStorage.removeItem("shop-login-user");
    }
  };

  const loginDisabled = lockedUntil > Date.now();

  return (
    <div className="page-shell">
      {!isLoggedIn ? (
        <div className="login-page">
          <div className="login-card">
            <div className="login-brand">
              <div className="login-logo">🍲</div>
              <div>
                <h1>ร้านอร่อยสระบุรี</h1>
                <p>ระบบเข้าสู่ระเบียบร้าน</p>
              </div>
            </div>

            <h2>เข้าสู่ระบบ</h2>
            <p className="login-copy">
              เข้าถึงข้อมูลร้านและหน้าแนะนำร้านอาหารได้หลังจากล็อกอินสำเร็จ
            </p>

            <form className="login-form" onSubmit={handleSubmit}>
              <label>
                ชื่อผู้ใช้
                <input
                  type="text"
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  placeholder="เช่น admin"
                  disabled={loginDisabled}
                />
              </label>

              <label>
                รหัสผ่าน
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="ใส่รหัสผ่าน"
                  disabled={loginDisabled}
                />
              </label>

              <button type="submit" disabled={loginDisabled}>
                {loginDisabled ? `ล็อกไว้ ${formatCountdown(timeLeft)}` : "เข้าสู่ระบบ"}
              </button>
            </form>

            <div className={`login-message ${loginDisabled ? "danger" : "info"}`}>
            {message}
              </div>
            <p className="login-hint">
              หากคุณยังไม่ได้รับบัญชีผู้ใช้ 
              <p>
                กรุณาติดต่อผู้ดูแลระบบเพื่อขอรับบัญชี
              </p>
            </p>
            <p className="login-hint">
            </p>
          </div>
        </div>
      ) : (
        <div className="app-shell">
          <header className="site-header">
            <div className="brand">
              <span className="logo">🍲</span>
              <div>
                <h1>ร้านอร่อยสระบุรี</h1>
                <p className="subtitle">Saraburi Food Guide</p>
              </div>
            </div>

            <div className="site-actions">
              <span className="welcome-pill">เข้าสู่ระบบเป็น {currentUser?.name}</span>
              <button className="logout-button" onClick={handleLogout}>
                ออกจากระบบ
              </button>
              <nav className="site-nav">
                <a href="#home">หน้าแรก</a>
                <a href="#restaurants">ร้านอาหาร</a>
                <a href="#contact">ติดต่อ</a>
              </nav>
            </div>
          </header>

          <main>
            <section id="home" className="home-section">
              <div className="banner">
                <div className="banner-overlay" />
                <div className="banner-copy">
                  <p className="eyebrow">แนะนำร้านอาหารในจังหวัดสระบุรี</p>
                  <h2>รวมร้านเด็ดและสถานที่ท่องเที่ยวที่ต้องลอง</h2>
                  <p>
                    ยินดีต้อนรับสู่เว็บไซต์ร้านอร่อยสระบุรี! รวมสถานที่ท่องเที่ยวน่าเที่ยวในจังหวัดสระบุรี
                    พร้อมร้านอาหาร สไตล์ท้องถิ่นและคาเฟ่บรรยากาศดี
                  </p>
                </div>
              </div>

              <div className="intro-panel">
                <div className="intro-card">
                  <strong>3 ร้านอาหาร</strong>
                  <span>นำเสนอด้วยภาพและคำอธิบาย</span>
                </div>
                <div className="intro-card">
                  <strong>เมนูง่าย</strong>
                  <span>หน้าแรก ร้านอาหาร ติดต่อ</span>
                </div>
                <div className="intro-card">
                  <strong>ปักหมุดโลเคชัน</strong>
                  <span>แสดงตำแหน่งร้านอาหารในรูปแบบ pin</span>
                </div>
              </div>
            </section>

            <section id="restaurants" className="restaurants-section">
              <div className="section-heading">
                <span className="section-label">ร้านแนะนำ</span>
                <h2>ร้านอาหารน่าลองในสระบุรี</h2>
              </div>

              <div className="map-highlights">
                <h3>ปักหมุดโลเคชัน</h3>
                <div className="pin-grid">
                  {restaurants.map((restaurant) => (
                    <div key={restaurant.name} className="pin-card">
                      <span className="pin-icon">📍</span>
                      <div>
                        <strong>{restaurant.name}</strong>
                        <p>{restaurant.location}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="restaurant-grid">
                {restaurants.map((restaurant) => (
                  <article key={restaurant.name} className="restaurant-card">
                    <img src={restaurant.image} alt={restaurant.name} />
                    <div className="restaurant-content">
                      <h3>{restaurant.name}</h3>
                      <p>{restaurant.description}</p>
                      <div className="location-row">
                        <span className="pin">📍</span>
                        <span>{restaurant.location}</span>
                      </div>
                      <a
                        href={restaurant.mapLink}
                        target="_blank"
                        rel="noreferrer"
                        className="map-link"
                      >
                        ดูแผนที่ร้าน
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section id="contact" className="contact-section">
              <div className="section-heading">
                <span className="section-label">ติดต่อ</span>
                <h2>ผู้จัดทำเว็บไซต์</h2>
              </div>

              <div className="contact-card">
                <img src={contact.photo} alt="รูปผู้จัดทำ" />
                <div className="contact-details">
                  <h3>{contact.name}</h3>
                  <p>
                    อีเมล: <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  </p>
                  <p>
                    เบอร์โทร: <a href={`tel:${contact.phone}`}>{contact.phone}</a>
                  </p>
                  <p>
                    เว็บไซต์นี้นำเสนอข้อมูลร้านอาหารในจังหวัดสระบุรีด้วยรูปแบบ SPA ใช้งานง่าย อาหารดีรสเลิศ
                    จากเชฟผู้ชำนาญการ นายภูมิตะหลิวทองคำ และใช้สำหรับการสอบวิชา front-end development ด้วย React.js และ Vite
                  </p>
                </div>
              </div>
            </section>
          </main>

          <footer className="site-footer">
            <p>พัฒนาเว็บไซต์ SPA ด้วย React.js และ Vite | วิทยาลัยเทคนิคสระบุรี</p>
          </footer>
        </div>
      )}
    </div>
  );
}

export default App;

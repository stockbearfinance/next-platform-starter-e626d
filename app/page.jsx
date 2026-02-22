export default function Page() {
  return (
    <main
      style={{
        backgroundColor: "#fdf6f9",
        minHeight: "100vh",
        padding: "60px 20px",
        fontFamily: "Georgia, serif",
      }}
    >
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <img 
            src="/Tigerlily.png" 
            alt="Tigerlily Tutoring Logo" 
            style={{ width: "160px" }} 
          />
        </div>

        {/* Hero */}
        <section style={{ textAlign: "center", marginBottom: "60px" }}>
          <h1 style={{ fontSize: "42px", color: "#5c5470" }}>
            Tigerlily Tutoring
          </h1>
          <p style={{ fontSize: "20px", color: "#7a6c8e" }}>
            Lessons to help your child's knowledge bloom
          </p>

          <a href="mailto:info@tigerlilytutoring.co.uk">
            <button
              style={{
                marginTop: "25px",
                padding: "14px 28px",
                fontSize: "16px",
                backgroundColor: "#d8a7b1",
                color: "white",
                border: "none",
                borderRadius: "30px",
                cursor: "pointer",
              }}
            >
              Book a Free Consultation
            </button>
          </a>
        </section>

        {/* About */}
        <section style={{ marginBottom: "50px" }}>
          <h2 style={{ color: "#5c5470" }}>About Me</h2>
          <p>
            I provide warm, supportive online tutoring for KS2 pupils and
            students preparing for the 11+. My lessons are designed to build
            confidence, strengthen core skills, and help every child thrive.
          </p>
        </section>

        {/* Services */}
        <section>
          <h2 style={{ color: "#5c5470" }}>Services</h2>
          <ul>
            <li>KS2 English & Maths Support</li>
            <li>11+ Preparation</li>
            <li>Confidence & Study Skills Coaching</li>
            <li>Online One-to-One Sessions</li>
          </ul>
        </section>

      </div>
    </main>
  );
}


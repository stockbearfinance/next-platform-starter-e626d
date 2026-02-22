export default function Page() {
  return (
    <main
      style={{
        padding: "60px 20px",
        fontFamily: "Arial, sans-serif",
        maxWidth: "900px",
        margin: "0 auto",
        lineHeight: "1.6",
      }}
    >
      {/* Hero Section */}
      <section style={{ textAlign: "center", marginBottom: "60px" }}>
        <h1 style={{ fontSize: "42px", marginBottom: "10px" }}>
          Tigerlily Tutoring
        </h1>
        <p style={{ fontSize: "20px", color: "#666" }}>
          Lessons to help your child's knowledge bloom 🌸
        </p>
        <button
          style={{
            marginTop: "25px",
            padding: "12px 24px",
            fontSize: "16px",
            backgroundColor: "#f4a261",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Book a Free Consultation
        </button>
      </section>

      {/* About Section */}
      <section style={{ marginBottom: "50px" }}>
        <h2>About Tigerlily Tutoring</h2>
        <p>
          Tigerlily Tutoring provides personalised lessons for primary school
          children (KS2) and students preparing for the 11+ exams. 
          We focus on building confidence, strengthening core skills, 
          and helping every child reach their full potential.
        </p>
      </section>

      {/* Services Section */}
      <section style={{ marginBottom: "50px" }}>
        <h2>What We Offer</h2>
        <ul>
          <li>📘 KS2 English & Maths Support</li>
          <li>📝 11+ Exam Preparation</li>
          <li>🌟 Confidence Building & Study Skills</li>
          <li>👩‍🏫 One-to-One Personalised Lessons</li>
        </ul>
      </section>

      {/* Contact Section */}
      <section>
        <h2>Get in Touch</h2>
        <p>Email: info@tigerlilytutoring.co.uk</p>
        <p>Location: (Buckinghamshire)</p>
      </section>
    </main>
  );
}

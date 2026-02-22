export default function AboutPage() {
  return (
    <main
      style={{
        backgroundColor: "#fdf6f9",
        minHeight: "100vh",
        padding: "60px 20px",
        fontFamily: "Georgia, serif",
        lineHeight: "1.6",
        color: "#5c5470",
      }}
    >
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>

        {/* Hero */}
        <section style={{ textAlign: "center", marginBottom: "50px" }}>
          <h1 style={{ fontSize: "42px" }}>About Me</h1>
          <p style={{ fontSize: "20px", color: "#7a6c8e" }}>
            Lessons to help your child's knowledge bloom 🌸
          </p>
        </section>

        {/* About Me Content */}
        <section>
          <p>
            Hello! My name is Hannah Hayley, and I’m a bright, STEM-focused tutor 
            passionate about helping children grow and succeed. I believe every child 
            has unique talents and potential, and my mission is to make learning 
            engaging, fun, and confidence-building.
          </p>
          <p>
            I specialise in supporting KS2 students and preparing children for the 11+ 
            exams. With a focus on science, technology, engineering, and maths, I 
            aim to spark curiosity, strengthen skills, and help your child feel 
            proud of what they can achieve.
          </p>
        </section>
      </div>
    </main>
  );
}

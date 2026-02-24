function Resume() {
  return (
    <section id="resume" className="resume-section">
      <div className="resume-container">

        <h2 className="section-title">Resume</h2>

        <p className="resume-intro">
          Enthusiastic pre-final year CSE student seeking internship 
          opportunities to gain hands-on experience and contribute 
          to impactful projects.
        </p>

        <div className="resume-wrapper">

          {/* LEFT SIDE */}
          <div className="resume-column">

            <h3>Summary</h3>

            <div className="resume-item">
              <h4>Shree Rithi A</h4>
              <p>
                Passionate Computer Science student with strong interest in 
                AI & ML, Java, Python, and Web Development. Focused on 
                problem-solving and building innovative solutions.
              </p>
              <ul>
                <li>Chennai, India</li>
                <li>+91 9345404549</li>
                <li>shreerithi05@gmail.com</li>
              </ul>
            </div>

            <h3>Education</h3>

            <div className="resume-item">
              <h4>Bachelor of Computer Science</h4>
              <h5>2023 - 2027</h5>
              <p>Panimalar Engineering College, Chennai</p>
              <p><strong>CGPA:</strong> 8.5</p>
            </div>

            <h3>Technical Skills</h3>
            <div className="resume-item">
              <ul>
                <li>Python</li>
                <li>Java</li>
                <li>AI & ML</li>
                <li>Web Development</li>
              </ul>
            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="resume-column">

            <h3>Projects (AI & ML)</h3>

            <div className="resume-item">
              <h4>Sign Vision</h4>
              <ul>
                <li>
                  Built a dynamic data visualization dashboard using Angular, 
                  TypeScript, Node.js and Chart.js.
                </li>
                <li>
                  Converted CSV data to JSON and strengthened full-stack 
                  development and data processing skills.
                </li>
              </ul>
            </div>

            <div className="resume-item">
              <h4>Sign Language Chatbot</h4>
              <ul>
                <li>
                  Developed a chatbot integrating gesture recognition and AI techniques.
                </li>
                <li>
                  Improved skills in machine learning and real-time processing.
                </li>
              </ul>
            </div>

            <h3>Achievements & Hackathons</h3>
            <div className="resume-item">
              <ul>
                <li>CTS Techathon – Awarded Best Presentation</li>
                <li>Smart India Hackathon (SIH) – Submitted ideas like Vita Guard and Traffic Management</li>
                <li>Published research paper in IEEE conference</li>
                <li>Represented college in national & international project presentations</li>
              </ul>
            </div>

          </div>

        </div>

        {/* Download Button */}
        <div className="resume-download">
          <a href="/Shree_Rithi_resume.pdf" download className="download-btn">
            Download Resume
          </a>
        </div>

      </div>
    </section>
  );
}

export default Resume;
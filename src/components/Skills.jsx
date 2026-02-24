function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">

        <h2 className="section-title">Skills</h2>

        <p className="skills-intro">
          Computer Science student with strong foundation in AI & ML,
          programming, and web technologies. Passionate about building
          intelligent applications and data-driven solutions.
        </p>

        <div className="skills-grid">

          {/* LEFT SIDE */}
          <div className="skill-column">

            <div className="skill">
              <span>Python</span>
              <span>90%</span>
              <div className="progress">
                <div className="progress-bar" style={{width:"90%"}}></div>
              </div>
            </div>

            <div className="skill">
              <span>Java</span>
              <span>85%</span>
              <div className="progress">
                <div className="progress-bar" style={{width:"85%"}}></div>
              </div>
            </div>

            <div className="skill">
              <span>AI & ML</span>
              <span>80%</span>
              <div className="progress">
                <div className="progress-bar" style={{width:"80%"}}></div>
              </div>
            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="skill-column">

            <div className="skill">
              <span>Web Development</span>
              <span>85%</span>
              <div className="progress">
                <div className="progress-bar" style={{width:"85%"}}></div>
              </div>
            </div>

            <div className="skill">
              <span>Angular & TypeScript</span>
              <span>75%</span>
              <div className="progress">
                <div className="progress-bar" style={{width:"75%"}}></div>
              </div>
            </div>

            <div className="skill">
              <span>Node.js & Chart.js</span>
              <span>70%</span>
              <div className="progress">
                <div className="progress-bar" style={{width:"70%"}}></div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Skills;
function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-wrapper">

        {/* Image Section */}
        <div className="about-image">
          <img src="/profile.jpg" alt="profile" />
        </div>

        {/* Content Section */}
        <div className="about-content">
          <h2>About Me</h2>

          <p className="about-intro">
            Enthusiastic pre-final year Computer Science student passionate about 
            AI & ML, Java, and full-stack development. I enjoy building impactful 
            projects and continuously improving my technical skills.
          </p>

          <div className="about-details">
            <div>
              <p><strong>Phone:</strong> +91 9345404549</p>
              <p><strong>City:</strong> Chennai</p>
              <p><strong>College:</strong> Panimalar Engineering College</p>
            </div>

            <div>
              <p><strong>Degree:</strong> B.E Computer Science</p>
              <p><strong>Year:</strong> 2023 - 2027 (3rd Year)</p>
              <p><strong>CGPA:</strong> 8.5</p>
            </div>
          </div>

          <p className="about-description">
            I have worked on AI-based projects such as a Sign Language Chatbot 
            and Sign Vision, focusing on machine learning, real-time processing, 
            and data visualization. I aim to gain hands-on experience through 
            internships and contribute to innovative and impactful solutions.
          </p>
        </div>

      </div>
    </section>
  );
}

export default About;
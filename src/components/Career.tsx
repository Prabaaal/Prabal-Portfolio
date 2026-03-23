import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My Journey <span>&</span>
          <br /> Education
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in Computer Science</h4>
                <h5>Lovely Professional University, Phagwara</h5>
              </div>
              <h3>2023 - 2027</h3>
            </div>
            <p>
              Pursuing B.Tech in Computer Science with focus on web development,
              AI/ML, and software engineering. Actively building projects and
              participating in hackathons.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Intermediate (10+2)</h4>
                <h5>Pragjyotika Senior Secondary School, Titabar, Assam</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Completed higher secondary education. Achievements include Gold
              Medal in North East Quiz by Tezpur University, National Qualifier
              at National Children Science Congress 2019, and Best Delegate at
              MUN 2022 DPS GHY, NHRC Committee.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Certifications</h4>
                <h5>Udemy, IBM</h5>
              </div>
              <h3>2023 - 2025</h3>
            </div>
            <p>
              The Complete Web Development Bootcamp by Angela Yu (Udemy),
              Big Data 101 by IBM Developer Skills Network,
              Data Fundamentals by IBM Skillsbuild.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;

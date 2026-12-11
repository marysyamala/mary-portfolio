import Link from "next/link";
import CinematicDataHero from "./components/CinematicDataHero";
import ToolsMarquee from "./components/ToolsMarquee";
import Navbar from "./components/Navbar";
import ExperienceTimeline from "./components/ExperienceTimeline";
import TiltCard from "./components/TiltCard";
import SkillsViz from "./components/SkillsViz";
import ProjectThumb from "./components/ProjectThumb";
import { Reveal, RevealStagger, RevealItem } from "./components/Reveal";

export default function Home() {
  return (
    <main id="main">
      <Navbar />

      <CinematicDataHero />

      <ToolsMarquee />
      {/* ABOUT */}
      <section className="section" id="about">
        <Reveal as="div" className="sectionLabel" y={14}>01 / ABOUT</Reveal>

        <div className="aboutGrid">
          <Reveal as="div">
            <h2>
              Data tells a story.
              <br />
              <span>I make it useful.</span>
            </h2>
          </Reveal>

          <Reveal as="div" className="aboutContent" delay={0.1}>
            <p className="aboutLead">
              I&apos;m a <strong>GenAI Engineer</strong> working at the
              intersection of <strong>AI/ML, NLP, and data engineering.</strong>
            </p>

            <p>
              I build real-time AI products — most recently a market-intelligence
              platform that ingests live news, scores FinBERT sentiment, and
              serves evidence-grounded RAG/GenAI workflows via FastAPI — all on
              reliable, point-in-time data pipelines.
            </p>

            <p>
              I hold a Master&apos;s in Business Analytics &amp; Artificial
              Intelligence from The University of Texas at Dallas, and pair strong
              data-engineering foundations with LLMs, model evaluation, and MLOps
              to ship AI you can trust.
            </p>

            <div className="aboutDetails">
              <div>
                <span>FOCUS</span>
                <p>GenAI · AI/ML · NLP</p>
              </div>

              <div>
                <span>EDUCATION</span>
                <p>MS Business Analytics &amp; AI</p>
              </div>

              <div>
                <span>BASED IN</span>
                <p>Michigan, USA</p>
              </div>

              <div>
                <span>OPEN TO</span>
                <p>GenAI / AI &amp; ML Roles</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="section" id="experience">
        <Reveal as="div" className="sectionLabel" y={14}>02 / EXPERIENCE</Reveal>

        <Reveal as="div" className="experienceHeading">
          <h2>
            Experience that
            <br />
            <span>connects the dots.</span>
          </h2>

          <p>
            From business requirements to data pipelines and analytics,
            I&apos;ve worked across the data lifecycle.
          </p>
        </Reveal>

        <ExperienceTimeline />
      </section>
            {/* PROJECTS */}
      <section className="section" id="projects">
        <Reveal as="div" className="sectionLabel" y={14}>03 / SELECTED WORK</Reveal>

        <Reveal as="div" className="projectsHeading">
          <h2>
            Products & projects
            <br />
            <span>I&apos;ve built.</span>
          </h2>

          <p>
            Projects combining data engineering, analytics, machine learning,
            artificial intelligence, and product development.
          </p>
        </Reveal>

        <RevealStagger as="div" className="projectsGrid" stagger={0.1}>
          {/* STOCKAI */}
          <TiltCard className="projectCard featuredProject" max={4}>
            <div className="projectTop">
              <span className="projectIndex">01</span>

              <span className="featuredBadge">
                FEATURED PROJECT
              </span>
            </div>

            <div className="stockVisual">
              <div className="stockVisualHeader">
                <div>
                  <span>AKSYTAI / INTELLIGENCE</span>
                  <strong>Market Signal Engine</strong>
                </div>

                <span className="liveStatus">
                  <i></i>
                  MODEL
                </span>
              </div>

              <div className="chartArea">
                <div className="chartLine">
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

                <div className="chartStats">
                  <div>
                    <span>MARKET DATA</span>
                    <strong>OHLCV</strong>
                  </div>

                  <div>
                    <span>SIGNALS</span>
                    <strong>ML + NLP</strong>
                  </div>

                  <div>
                    <span>NEWS</span>
                    <strong>SENTIMENT</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="projectContent">
              <p className="projectType">
                GENAI · NLP · MARKET INTELLIGENCE
              </p>

              <h3>AKSYTAI</h3>

              <p className="projectDescription">
                A real-time market-intelligence platform (Symplore) that
                ingests live news, scores FinBERT sentiment, and serves
                evidence-grounded RAG/GenAI workflows via FastAPI on
                point-in-time data pipelines deployed across AWS.
              </p>

              <div className="projectTags">
                <span>Python</span>
                <span>FastAPI</span>
                <span>FinBERT</span>
                <span>RAG</span>
                <span>pgvector</span>
                <span>AWS</span>
              </div>

              <Link className="projectLink" href="/projects/stockai">
                View Case Study <span>↗</span>
              </Link>
            </div>
          </TiltCard>

          {/* MEALPILOT */}
          <TiltCard className="projectCard">
            <div className="projectTop">
              <span className="projectIndex">02</span>
              <span className="projectStatus">AI PRODUCT</span>
            </div>

            <ProjectThumb kind="meal" />

            <div className="projectContent">
              <p className="projectType">AI · PRODUCT DEVELOPMENT</p>

              <h3>MealPilot AI</h3>

              <p className="projectDescription">
                An intelligent meal-planning platform designed to generate
                personalized weekly meal plans and simplify everyday food
                planning.
              </p>

              <div className="projectTags">
                <span>AI</span>
                <span>Python</span>
                <span>FastAPI</span>
                <span>Next.js</span>
              </div>

              <Link className="projectLink" href="/projects/mealpilot">
                Explore Project <span>↗</span>
              </Link>
            </div>
          </TiltCard>

          {/* UTD CHATBOT */}
          <TiltCard className="projectCard">
            <div className="projectTop">
              <span className="projectIndex">03</span>
              <span className="projectStatus">ACADEMIC · UT DALLAS</span>
            </div>

            <ProjectThumb kind="chat" />

            <div className="projectContent">
              <p className="projectType">LLM · RAG · NLP</p>

              <h3>UTD Chatbot</h3>

              <p className="projectDescription">
                A UTD-focused chatbot built with LangChain, the OpenAI API, and
                web scraping; deployed LLaMA-2-7B-Chat with prompt engineering
                for reliable, university-specific answers.
              </p>

              <div className="projectTags">
                <span>LangChain</span>
                <span>OpenAI API</span>
                <span>LLaMA-2</span>
                <span>Web Scraping</span>
              </div>
            </div>
          </TiltCard>

          {/* STOCK MARKET PREDICTION */}
          <TiltCard className="projectCard">
            <div className="projectTop">
              <span className="projectIndex">04</span>
              <span className="projectStatus">ACADEMIC · BRECW</span>
            </div>

            <ProjectThumb kind="chart" />

            <div className="projectContent">
              <p className="projectType">ML · DEEP LEARNING</p>

              <h3>Stock Market Prediction on News Sentiments</h3>

              <p className="projectDescription">
                A stock-prediction model using deep learning and time-series
                analysis on news sentiment to explore data-driven investment
                strategies.
              </p>

              <div className="projectTags">
                <span>Deep Learning</span>
                <span>Time Series</span>
                <span>NLP</span>
                <span>Python</span>
              </div>
            </div>
          </TiltCard>

          {/* AUTOMATED FOOD ORDERING */}
          <TiltCard className="projectCard">
            <div className="projectTop">
              <span className="projectIndex">05</span>
              <span className="projectStatus">ACADEMIC · BRECW</span>
            </div>

            <ProjectThumb kind="order" />

            <div className="projectContent">
              <p className="projectType">WEB APP · SYSTEMS</p>

              <h3>Automated Food Ordering System</h3>

              <p className="projectDescription">
                A web-based canteen order-processing system that improved the
                customer experience by cutting wait times and reducing long
                queues.
              </p>

              <div className="projectTags">
                <span>Web</span>
                <span>Order Processing</span>
                <span>Full-Stack</span>
              </div>
            </div>
          </TiltCard>
        </RevealStagger>
      </section>
            {/* SKILLS */}
      <section className="section" id="skills">
        <Reveal as="div" className="sectionLabel" y={14}>04 / TOOLKIT</Reveal>

        <Reveal as="div" className="skillsHeading">
          <h2>
            Tools I use to turn
            <br />
            <span>data into impact.</span>
          </h2>

          <p>
            My toolkit spans analytics, data engineering, cloud platforms,
            databases, automation, and business intelligence.
          </p>
        </Reveal>

        <SkillsViz />
      </section>

      {/* EDUCATION */}
      <section className="section educationSection">
        <Reveal as="div" className="sectionLabel" y={14}>05 / EDUCATION</Reveal>

        <Reveal as="div" className="educationHeading">
          <h2>
            Where I built my
            <br />
            <span>foundation.</span>
          </h2>
        </Reveal>

        <RevealStagger as="div" className="educationList">

          <RevealItem as="div" className="educationItem">
            <div className="educationNumber">01</div>

            <div>
              <p className="educationType">MASTER&apos;S DEGREE</p>

              <h3>
                M.S. Business Analytics &amp;
                <br />
                Artificial Intelligence
              </h3>
            </div>

            <div className="educationSchool">
              <strong>The University of Texas at Dallas</strong>
              <p>United States</p>
            </div>
          </RevealItem>

          <RevealItem as="div" className="educationItem">
            <div className="educationNumber">02</div>

            <div>
              <p className="educationType">BACHELOR&apos;S DEGREE</p>

              <h3>
                B.Tech Computer Science &amp;
                <br />
                Engineering
              </h3>
            </div>

            <div className="educationSchool">
              <strong>
                Jawaharlal Nehru Technological University
              </strong>

              <p>Hyderabad, India</p>
            </div>
          </RevealItem>

        </RevealStagger>

        <Reveal as="div" className="certifications" delay={0.1}>
          <p className="certTitle">CERTIFICATIONS</p>

          <div className="certGrid">
            <div>
              <span>01</span>
              <strong>Google Project Management</strong>
            </div>

            <div>
              <span>02</span>
              <strong>Google Data Analytics</strong>
            </div>

            <div>
              <span>03</span>
              <strong>Azure Data Fundamentals</strong>
            </div>
          </div>
        </Reveal>
      </section>

      {/* BEYOND WORK */}
      <section className="section" id="beyond">
        <Reveal as="div" className="sectionLabel" y={14}>06 / BEYOND WORK</Reveal>

        <Reveal as="div" className="beyondHeading">
          <h2>
            Competitive cricketer,
            <br />
            <span>builder &amp; leader.</span>
          </h2>

          <p>
            Off the clock I&apos;ve played competitive cricket from district to
            national level and now in the USA, founded a photography brand, led
            campus clubs, and volunteered in my community.
          </p>
        </Reveal>

        <RevealStagger as="div" className="beyondGrid" stagger={0.08}>
          <RevealItem as="div" className="beyondCard beyondCardWide">
            <span className="beyondYear">
              COMPETITIVE CRICKET · DISTRICT → STATE → NATIONAL → USA
            </span>
            <h3>Women&apos;s Cricket</h3>
            <p className="beyondText">
              A competitive women&apos;s cricketer across district, state, and
              national levels in India — now playing in the United States,
              representing Dallas in the North West Conference.
            </p>
            <div className="beyondChips">
              <span>Telangana U-19 — 62nd National School Games (SGFI, 2016)</span>
              <span>Ranga Reddy District — Hyderabad Cricket Association</span>
              <span>WCAI Nationals — Guru Har Rai Academy Cup, Kanpur</span>
              <span>All-India T20 — Late Shri Chimanbhai Patel Cup, Hyderabad</span>
              <span>Eenadu Champion Cricket Cup 2018 — Winner / Runner-up</span>
              <span>USA Cricket — Dallas · North West Conference</span>
            </div>
          </RevealItem>

          <RevealItem as="div" className="beyondCard">
            <span className="beyondYear">2019 — PRESENT</span>
            <h3>Founder</h3>
            <p className="beyondOrg">myclicks_c Photography</p>
            <p className="beyondText">
              Grew a photography brand to 100+ clients — running marketing,
              client engagement, and end-to-end delivery.
            </p>
          </RevealItem>

          <RevealItem as="div" className="beyondCard">
            <span className="beyondYear">2018 — 2020</span>
            <h3>President</h3>
            <p className="beyondOrg">Photography Club, BRECW</p>
            <p className="beyondText">
              Led the club, organized events and shoots, and grew an active
              creative community on campus.
            </p>
          </RevealItem>

          <RevealItem as="div" className="beyondCard">
            <span className="beyondYear">2019 — 2021</span>
            <h3>President</h3>
            <p className="beyondOrg">Sports Club, BRECW</p>
            <p className="beyondText">
              Organized and led sports programs and events across the college.
            </p>
          </RevealItem>

          <RevealItem as="div" className="beyondCard">
            <span className="beyondYear">VOLUNTEER</span>
            <h3>Amma Foundation</h3>
            <p className="beyondOrg">Community Service</p>
            <p className="beyondText">
              Volunteered to serve underprivileged communities through outreach
              and care initiatives.
            </p>
          </RevealItem>
        </RevealStagger>
      </section>

            {/* CONTACT */}
      <section className="contactSection" id="contact">
        <div className="contactTop">
          <div className="sectionLabel">07 / CONTACT</div>

          <span className="availability">
            <i></i>
            OPEN TO OPPORTUNITIES
          </span>
        </div>

        <Reveal as="div" className="contactContent">
          <h2>
            Have a problem
            <br />
            worth <span>solving?</span>
          </h2>

          <p>
            I&apos;m interested in opportunities across data engineering,
            analytics, business intelligence, and AI-powered products.
            Let&apos;s connect.
          </p>

          <a
            href="mailto:marysyamala0707@gmail.com"
            className="contactButton"
          >
            Start a conversation
            <span>↗</span>
          </a>
        </Reveal>

        <Reveal as="div" className="contactLinks" delay={0.1}>
          <a
            href="mailto:marysyamala0707@gmail.com"
            className="contactLink"
          >
            <span>EMAIL</span>

            <div>
              marysyamala0707@gmail.com
              <b>↗</b>
            </div>
          </a>

          <a
            href="https://www.linkedin.com/in/mary-syamala"
            target="_blank"
            rel="noopener noreferrer"
            className="contactLink"
          >
            <span>LINKEDIN</span>

            <div>
              Connect with me
              <b>↗</b>
            </div>
          </a>

          <a
            href="https://github.com/marysyamala"
            target="_blank"
            rel="noopener noreferrer"
            className="contactLink"
          >
            <span>GITHUB</span>

            <div>
              View my code
              <b>↗</b>
            </div>
          </a>

          <a
            href="/mary-portfolio/Mary_Syamala_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="contactLink"
          >
            <span>RESUME</span>

            <div>
              View Resume
              <b>↗</b>
            </div>
          </a>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div>
          <a href="#home" className="footerLogo">
            MS<span>.</span>
          </a>

          <p>GenAI · AI/ML · NLP</p>
        </div>

        <p className="footerText">
          Designed &amp; built by Mary Syamala
        </p>

        <a href="#home" className="backToTop">
          BACK TO TOP ↑
        </a>
      </footer>
    </main>
  );
}
import { FaArrowRight } from "react-icons/fa6";
import { HiOutlineArrowUpRight } from "react-icons/hi2";
import portrait from "../assets/me.jpg";

export default function Hero() {
  return (
    <>
      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="hello">
            Hello, I’m Brandon <span>👋🏾</span>
          </p>
          <h1>
            I build thoughtful products from <em>interface</em> to{" "}
            <em>infrastructure.</em>
          </h1>
          <p className="lede">
            Full-stack developer and technical lead creating useful, reliable
            web products across fintech, education and collaborative platforms.
          </p>
          <div className="hero-actions">
            <a href="#work" className="button">
              See selected work <FaArrowRight />
            </a>
            <a
              href="https://drive.google.com/file/d/110Qs_OJMTgCyNswy8tvDcqH3MGOJc8j3/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
            >
              View résumé <HiOutlineArrowUpRight />
            </a>
          </div>
          <div className="availability">
            <i /> Based in Nigeria · Open to remote opportunities
          </div>
        </div>
        <div className="hero-scene">
          <div className="portrait-wrap">
            <img src={portrait} alt="Brandon Armand Nyamkimbi" />
            <span>Builder · collaborator · problem solver</span>
          </div>
          <div className="note note-one">
            Currently building
            <br />
            <b>fintech backends</b>
          </div>
          <div className="note note-two">
            I care about
            <br />
            <b>clear UX + clean systems</b>
          </div>
        </div>
      </section>
      <section className="principle">
        <p>My working principle</p>
        <h2>
          Good software should feel simple to use even when the system behind it
          is not.
        </h2>
        <div>
          <span>Design with empathy</span>
          <span>Build for change</span>
          <span>Secure the boundaries</span>
          <span>Measure what matters</span>
        </div>
      </section>
    </>
  );
}

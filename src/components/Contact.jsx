import { FaArrowRight, FaGithub, FaLinkedinIn } from "react-icons/fa6";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <p>Have a product to build or a team I can help?</p>
      <h2>
        Let’s make something <em>useful.</em>
      </h2>
      <a href="mailto:brandonarmand96@gmail.com">
        Start a conversation <FaArrowRight />
      </a>
      <footer>
        <span>© {new Date().getFullYear()} Brandon Nyamkimbi</span>
        <div>
          <a href="https://github.com/LeRoiCodes" aria-label="GitHub">
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/brandon-nyamkimbi/"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn />
          </a>
        </div>
        <a href="#top">Back to top ↑</a>
      </footer>
    </section>
  );
}

import portrait from "../assets/portrait.webp";

export default function About() {
  return (
    <section className="about" id="about">
      <div>
        <h2>I like making complicated things understandable.</h2>
        <p>
          I’m a first-class Electronics and Telecommunications Engineering
          graduate who moved into building digital products. That engineering
          foundation shaped how I approach software: understand the system,
          question the assumptions, then make the experience clearer.
        </p>
        <p>
          I’ve worked across backend development, full-stack product delivery,
          technical leadership and cybersecurity consulting. That range helps me
          communicate with different teams and see risks beyond a single layer
          of the stack.
        </p>
        <p>
          Good software should feel simple to use even when the system behind it
          is not.
        </p>
      </div>
      <img
        src={portrait}
        width="800"
        height="1067"
        alt="Brandon smiling outdoors"
        loading="lazy"
      />
    </section>
  );
}

import portrait from "../assets/me.jpg";

export default function About() {
  return (
    <section className="about" id="about">
      <div className="about-photo">
        <img src={portrait} alt="Brandon smiling outdoors" />
      </div>
      <div>
        <p>Beyond the code</p>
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
        <dl>
          <div>
            <dt>Based</dt>
            <dd>Nigeria · UTC+1</dd>
          </div>
          <div>
            <dt>Languages</dt>
            <dd>English · French</dd>
          </div>
          <div>
            <dt>Open to</dt>
            <dd>Remote roles · Contracts · Product teams</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

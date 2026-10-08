import { useState } from "react";
import { nodeCopy, skills } from "../data";

export default function Technologies() {
  const [activeNode, setActiveNode] = useState("API");
  return (
    <>
      <section className="system" id="system">
        <div className="system-copy">
          <p>How I think</p>
          <h2>
            One product.
            <br />
            Every layer.
          </h2>
          <p>
            I’m comfortable moving through a system—from the experience people
            touch to the services, data and delivery decisions underneath it.
          </p>
        </div>
        <div className="system-map">
          <div className="nodes">
            {Object.keys(nodeCopy).map((name) => (
              <button
                key={name}
                aria-pressed={activeNode === name}
                onClick={() => setActiveNode(name)}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="node-detail">
            <span>Current layer</span>
            <h3>{activeNode}</h3>
            <p>{nodeCopy[activeNode]}</p>
          </div>
        </div>
      </section>
      <section className="skills" id="skills">
        <div className="section-head">
          <div>
            <p>Toolkit</p>
            <h2>Skills in context.</h2>
          </div>
          <p>
            Tools change. The ability to understand a problem, choose a sensible
            architecture and finish the product matters more.
          </p>
        </div>
        <div className="skill-columns">
          {skills.map(([group, items], index) => (
            <article key={group}>
              <span>0{index + 1}</span>
              <h3>{group}</h3>
              <ul>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

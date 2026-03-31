import React from 'react'

function About() {
    const images = [
  "login-page.PNG",
  "index-page.PNG",
  "gestion-equip-page.PNG",
  "Capture1.PNG",
  "Capture7.PNG",
  "Capture5.PNG",
];


    const images2 = [
                      "1.jpg",
                      "2.jpg",
                      "3.jpg",
                      "4.jpg",
                      "5.jpeg",
                      "m30.jpg",
];

  return (
    <div>
        


 <main>

      {/* ================= CODER SECTION ================= */}
      <div id="codingg">
        <section id="coder">

          <div className="c1234">

            <div className="coo">

              <div className="co789">
                <h1>
                  Where logic meets <br /> creativity
                </h1>
                <p>
                  Transforming ideas into smooth, reliable web solutions
                  <br />
                  with well-structured pages and practical features.
                </p>
              </div>

              <div className="copic">
                <img src="/a1.png" alt="ahmed" />
              </div>

            </div>

            <hr className="hr111" />

            {/* SCROLL */}
<div className="marquee">
  <div className="marquee-content">

    {[...images, ...images].map((img, i) => (
      <div className="scrcc" key={i}>
        <img src={`/${img}`} alt="ahmed" />
      </div>
    ))}

  </div>
</div>


          </div>

          {/* SKILLS */}
          <div className="codes">

            <div className="codespic">
              <img src="/pc.png" alt="ahmed" />
            </div>

            <div className="codes789">

              <h2>Programming languages</h2>
              <ul>
                <li>Html</li>
                <li>Css</li>
                <li>JavaScript</li>
                <li>PHP</li>
              </ul>

              <h2>Frameworks and Tools</h2>
              <ul>
                <li>VsCode</li>
                <li>React.js</li>
                <li>Node.js</li>
                <li>Laravel</li>
              </ul>

            </div>

          </div>

        </section>
      </div>

      {/* ================= ART SECTION ================= */}
      <div id="artisto">
        <section id="art">

          <div className="a1234">

            <div className="arr">

              <div className="ar789">
                <h1>
                  Design that speaks <br /> before words
                </h1>
                <p>
                  From murals to graphics, the goal is impact:
                  <br />
                  balanced layout, sharp details, and visuals
                  <br />
                  that fit the place and the vibe.
                </p>
              </div>

              <div className="arpic">
                <img src="/a2.png" alt="ahmed" />
              </div>

            </div>

            <hr className="hr111" />

            {/* SCROLL ART */}
<div className="marquee">
  <div className="marquee-content">

    {[...images2, ...images2].map((img, i) => (
      <div className="scrcc" key={i}>
        <img src={`/${img}`} alt="ahmed" />
      </div>
    ))}

  </div>
</div>
          </div>

          {/* ART SKILLS */}
          <div className="ardes">

            <div className="ardespic">
              <img src="/op.jpg" alt="ahmed" />
            </div>

            <div className="ardes789">

              <h2>Skills</h2>
              <ul>
                <li>Mural planning</li>
                <li>Sketching</li>
                <li>Line work</li>
                <li>Decoration / space styling</li>
              </ul>

              <h2>Tools</h2>
              <ul>
                <li>Adobe Illustrator</li>
                <li>Photoshop</li>
                <li>Pencils and sketching tools</li>
                <li>Paint brushes and rollers</li>
                <li>Wall paints</li>
              </ul>

            </div>

          </div>

        </section>
      </div>

    </main>

    </div>
  )
}

export default About
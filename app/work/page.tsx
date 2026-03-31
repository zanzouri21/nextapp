import React from 'react'

function Work() {
  return (
    <div>
        
 <main>
      {/* Section 1 - Featured Videos */}
      <div className="section1">
        <div className="a0">
          <p className="anawin">Featured Videos</p>
          <br />
          <p className="descrip">short clips of finished videos</p>
        </div>
        <br />

        <div className="a1">
          <div className="a2">
            <video src="/753.mov" autoPlay muted loop />
          </div>
          <div className="a2">
            <video src="/m10.mp4" autoPlay muted loop />
          </div>
          <div className="a2">
            <video src="/149.mp4" autoPlay muted loop />
          </div>
          <div className="a2">
            <video src="/e123.mp4" autoPlay muted loop />
          </div>
        </div>
      </div>

      {/* .................................................................. */}

      {/* Section 2 - Finished Murals */}
      <div className="section2">
        <div className="a0">
          <p className="anawin">Some Finished Murals</p>
          <br />
          <p className="descrip">high quality photos</p>
          <br />
        </div>

        <div className="a00">
          <div className="a2" id="im1">
            <img src="/3.jpg" alt="fb" />
          </div>
          <div className="a2" id="im2">
            <img src="/4.jpg" alt="fb" />
          </div>
          <br />
          <div className="a2" id="im5">
            <img src="/ward.jpg" alt="fb" />
          </div>
          <div className="a2" id="im3">
            <img src="/2.jpg" alt="fb" />
          </div>
          <div className="a2">
            <img src="/padel.jpg" alt="fb" />
          </div>
          <div className="a2" id="im4">
            <img src="/q22.jpeg" alt="fb" />
          </div>
        </div>
      </div>

      {/* .................................................................. */}

      {/* Section 3 - Behind the scenes */}
      <div className="section3">
        <div className="a0">
          <p className="anawin">Behind the scenes</p>
          <br />
          <p className="descrip">some photos while painting</p>
          <br />

          <div className="a2">
            <img src="/159.jpeg" alt="fb" />
          </div>
          <div className="a2">
            <img src="/ein.jpg" alt="fb" />
          </div>
          <div className="a2">
            <img src="/r12.jpg" alt="fb" />
          </div>
          <div className="a2">
            <img src="/t23.jpg" alt="fb" />
          </div>
        </div>
      </div>

      {/* .................................................................. */}

      {/* Section 5 - Contact Call to Action */}
      <div className="section5">
        <div id="bordr">
          <div id="sec5">
            <p className="anawin" id="anmsg">
              Want a mural paint for your space?
            </p>
            <br />
            <p className="descrip">Send a message or call me</p>
          </div>

          <div id="btnn">
            <a href="/contact">
              <button id="bott1">Contact</button>
            </a>
            <a href="https://wa.me/21646276214">
              <button id="bott2">Whatsapp</button>
            </a>
          </div>
        </div>
      </div>
    </main>

    </div>
  )
}

export default Work
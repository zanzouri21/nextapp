"use client"; // 🔥 مهم جداً لو تستخدم useState أو أي hook client-side

import React, { useState } from 'react';

function Contact() {
  const [service, setService] = useState("Development");

  return (
    <div>
      <main>
        <section id="social">
          <div id="toppartcc">
            <div className="tabso">
              <div className="lktiba">
                <h1>Contact.</h1>
                <p>
                  Get in touch with me via social media <br /> or send me an email.
                </p>
                <br />
                <br />
                <br />
                <div className="fi">
                  <div id="fb">
                    <a href="https://www.facebook.com/share/16pNT83S6S/">
                      <img src="/faceb.png" alt="fb" />
                      <span>Facebook</span>
                    </a>
                  </div>

                  <div id="ins">
                    <a href="https://www.instagram.com/ahmedzanzouri?igsh=aGVwbnFwenMwbnl6">
                      <img src="/instagram.jpg" alt="insta" />
                      <span>Instagram</span>
                    </a>
                  </div>
                </div>
                <br />
                <br />
                <br />
                <div className="lw">
                  <div id="lin">
                    <a href="https://linktr.ee/zanzouri.21?utm_source=linktree_profile_share&ltsid=38e3441b-3d74-455f-a78c-70b47084b1d8">
                      <img src="/ll.png" alt="lin" />
                      <span>Linktree</span>
                    </a>
                  </div>

                  <div id="wt">
                    <a href="https://wa.me/21646276214">
                      <img src="/WhatsApp_Logo_green.png" alt="whats" />
                      <span>Whatsapp</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="ltswira">
                <img src="/zanzouri.png" alt="ahmed" />
              </div>
            </div>
          </div>
        </section>

        <div id="botpart2">
          <div id="senddi">
            <p>Send me an email</p>
          </div>

          <form action="sent.html">
            <div className="nesm">
              <div className="nes">
                Name <br />
                <input name="name" type="text" />
                <br />
                <br />
                Email <br />
                <input name="mail" type="text" />
                <br />
                <br />
                Service Type <br />

                <select
                  name="OPINION"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                >
                  <option>Wall Art</option>
                  <option>Graphic Design</option>
                  <option>Development</option>
                  <option>Other</option>
                </select>
              </div>

              <br />
              <br />

              <div className="mss">
                Message <br />
                <textarea name="msg" />
              </div>
            </div>

            <div className="sr">
              <input type="submit" value="Send" />
              <input type="reset" value="Reset" />
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

export default Contact;

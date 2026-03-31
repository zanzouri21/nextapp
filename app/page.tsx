import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div>

       
    <main>

      {/* ================= TOP PART ================= */}
      <section id="home">
        <div id="toppart">
          <table>
            <tbody>
              <tr>

                {/* ART */}
                <td id="mural">
                  <Link href="/about#art">
                    <img src="/mur.png" alt="art" />
                    <br /><br />
                    <p>
                      Designer and wall painter, creating <br />
                      custom murals and standout visuals.
                    </p>
                  </Link>
                </td>

                {/* MAIN IMAGE */}
                <td id="mainimage">
                  <img src="/zanzouri.png" alt="ahmed" />
                </td>

                {/* CODER */}
                <td id="cod">
                  <Link href="/about#coder">
                    <img src="/coder.png" alt="coder" />
                    <br /><br />
                    <p>
                      Full-stack developer writing clean,<br />
                      elegant, and efficient code.
                    </p>
                  </Link>
                </td>

              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ================= BOTTOM PART ================= */}
      <div id="botpart">
        <div className="hrr">

        <div className="hr1">
          <div className="hr2"></div>
          <div id="hr3">SOME OF MY LATEST WORK</div>
          <div className="hr2"></div>
        </div>
        </div>


        <br /><br />

        {/* ART WORK */}
        <Link href="/about#art">
          <div className="table" id="tar">
            <img src="/123.png" alt="ahmed" />
            <p>My murals artworks</p>
          </div>
        </Link>

        {/* CODER WORK */}
        <Link href="/about#coder">
          <div className="table">
            <img src="/login.png" alt="ahmed" />
            <p>My final year project at ISET</p>
          </div>
        </Link>

      </div>

    </main>

    </div>
  );
}

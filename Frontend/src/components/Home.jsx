import img1 from "./img1.png";
import img2 from "./img2.png";
import img3 from "./img3.png";
function Home() {
  return (
    <>
      <style>{`
        .home-container {
          min-height: 100vh;
          background: radial-gradient(circle at top, #111b2e 0%, #07090e 100%);
          color: #f8fafc;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 4rem 1.5rem;
          text-align: center;
          font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
          box-sizing: border-box;
        }

        .home-title {
          font-size: clamp(2rem, 5vw, 3.5rem);
          font-weight: 800;
          margin-bottom: 1rem;
          letter-spacing: -0.02em;
          background: linear-gradient(90deg, #ffffff 0%, #60a5fa 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .home-subtitle {
          font-size: clamp(1rem, 2vw, 1.25rem);
          color: #94a3b8;
          max-width: 600px;
          line-height: 1.6;
          margin-bottom: 3.5rem;
        }

        .gallery {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 2rem;
          max-width: 1000px;
          width: 100%;
        }

        .gallery-card {
          position: relative;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.1);
          transition: transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease;
          background-color: #0f172a;
        }

        .gallery-card:hover {
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 25px 50px rgba(56, 189, 248, 0.25);
          border-color: rgba(96, 165, 250, 0.5);
        }

        .gallery-img {
          display: block;
          width: 340px;
          max-width: 100%;
          height: 240px;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .gallery-card:hover .gallery-img {
          transform: scale(1.06);
        }
      `}</style>

      <div className="home-container">
        <h1 className="home-title">Welcome to the Home Page of Port of Troy</h1>
        <p className="home-subtitle">
          Discover the beauty of our port and the exciting activities we offer!
        </p>

        <div className="gallery">
          <div className="gallery-card">
            <img
              src={img1}
              alt="Mountain lake reflection"
              className="gallery-img"
            />
          </div>
          <div className="gallery-card">
            <img
              src={img2}
              alt="Sunbeams in a lush forest"
              className="gallery-img"
            />
          </div>
          <div className="gallery-card">
            <img
              src={img3}
              alt="Sunbeams in a lush forest"
              className="gallery-img"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
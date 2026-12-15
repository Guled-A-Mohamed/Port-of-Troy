import img1 from "./img1.png";
import img2 from "./img2.png";
import img3 from "./img3.png";

function Home()
{
  return (
    <>
      <style>{`
        .home-container {
          min-height: 100vh;
          background: #ffffff;
          color: #0f172a;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          padding: 2.5rem 1.5rem 4rem;
          text-align: center;
          font-family: var(--font-main, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif);
          box-sizing: border-box;
        }

        .home-title {
          font-size: clamp(1.75rem, 5vw, 3.5rem);
          font-weight: 800;
          margin-top: 0;
          margin-bottom: 1rem;
          letter-spacing: -0.02em;
          line-height: 1.2;
          color: #0f172a;
        }

        .home-subtitle {
          font-size: clamp(1rem, 2vw, 1.25rem);
          color: #475569;
          max-width: 600px;
          line-height: 1.6;
          margin-bottom: 3rem;
        }

        .gallery {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 2rem;
          max-width: 1120px;
          width: 100%;
        }

        .gallery-card {
          position: relative;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 14px 30px rgba(15, 23, 42, 0.12);
          border: 1px solid #e2e8f0;
          transition: transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease;
          background-color: #f8fafc;
          max-width: 100%;
        }

        .gallery-card:hover {
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 20px 40px rgba(15, 23, 42, 0.18);
          border-color: #94a3b8;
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
              alt="Port of Troy view"
              className="gallery-img"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
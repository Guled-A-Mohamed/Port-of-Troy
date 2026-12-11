import img1 from "./img1.png";
import img2 from "./img2.png";

function Home() {
  return (
    <div sx={{ backgroundColor: "var(--m3)" }} className="home-container">
      <h1>Welcome to the Home Page of Port of Troy</h1>
      <p>Discover the beauty of our port and the exciting activities we offer!</p>
      <div className="gallery">
        <img src={img1} alt="Mountain lake reflection" width="300" />
        <img src={img2} alt="Sunbeams in a lush forest" width="300" />
      </div>
    </div>
  );
}

export default Home;
import React, { useState, useEffect } from "react";
import * as tmImage from "@teachablemachine/image";

const MODEL_URL = "https://teachablemachine.withgoogle.com/models/_-qma-US5/";

function App() {
  const [image, setImage] = useState(null);
  const [model, setModel] = useState(null);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadModel = async () => {
      const modelURL = MODEL_URL + "model.json";
      const metadataURL = MODEL_URL + "metadata.json";
      const loadedModel = await tmImage.load(modelURL, metadataURL);
      setModel(loadedModel);
    };
    loadModel();
  }, []);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file || !model) return;

    const imageURL = URL.createObjectURL(file);
    setImage(imageURL);
    setLoading(true);

    const img = document.createElement("img");
    img.src = imageURL;

    img.onload = async () => {
      const predictions = await model.predict(img);
      let highest = predictions[0];
      predictions.forEach((p) => {
        if (p.probability > highest.probability) highest = p;
      });

      setResult(`${highest.className} (${(highest.probability * 100).toFixed(2)}%)`);
      setLoading(false);
    };
  };

  return (
    <div style={styles.page}>
      {/* NAVBAR */}
      <div style={styles.navbar}>
        <h2 style={styles.logo}>♻️ SmartWaste AI</h2>
        <div style={styles.navLinks}>
          <span>Home</span>
          <span>Features</span>
          <span>About</span>
        </div>
      </div>

      {/* HERO SECTION */}
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>AI for a Cleaner Planet 🌍</h1>
        <p style={styles.heroSubtitle}>
          Upload waste images and let AI guide you for proper disposal and recycling.
        </p>
      </div>

      {/* MAIN CONTENT */}
      <div style={styles.container}>

        {/* Upload Card */}
        <div style={styles.card}>
          <h3>📤 Upload Waste Image</h3>
          <input type="file" onChange={handleImageUpload} />

          {image && (
            <img src={image} alt="uploaded" style={styles.image} />
          )}

          {loading && <p style={{ marginTop: "10px" }}>Analyzing...</p>}

          {result && (
            <div style={styles.resultBox}>
              <h4>Prediction</h4>
              <p>{result}</p>
            </div>
          )}
        </div>

        {/* Map Card */}
        <div style={styles.card}>
          <h3>📍 Nearby Waste Centers</h3>
          <iframe
            title="map"
            src="https://www.google.com/maps?q=waste+management+near+me&output=embed"
            style={styles.map}
          ></iframe>
        </div>
      </div>

      {/* FEATURES */}
      <div style={styles.features}>
        <div style={styles.featureBox}>🤖 AI Classification</div>
        <div style={styles.featureBox}>📍 Nearby Centers</div>
        <div style={styles.featureBox}>🌱 Eco Awareness</div>
      </div>

      {/* FOOTER */}
      <footer style={styles.footer}>
        Built with ❤️ using AI for sustainability
      </footer>
    </div>
  );
}

// STYLES
const styles = {
  page: {
    fontFamily: "Arial, sans-serif",
    background: "linear-gradient(to bottom right, #d1fae5, #ecfdf5)",
    minHeight: "100vh",
  },
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 30px",
    background: "white",
    boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
  },
  logo: { color: "#065f46" },
  navLinks: { display: "flex", gap: "20px", cursor: "pointer" },

  hero: {
    textAlign: "center",
    marginTop: "40px",
  },
  heroTitle: {
    fontSize: "36px",
    color: "#065f46",
  },
  heroSubtitle: {
    color: "#4b5563",
    marginTop: "10px",
  },

  container: {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
    flexWrap: "wrap",
    marginTop: "40px",
  },

  card: {
    background: "white",
    padding: "20px",
    borderRadius: "20px",
    width: "350px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
  },

  image: {
    width: "100%",
    marginTop: "15px",
    borderRadius: "10px",
  },

  resultBox: {
    marginTop: "15px",
    padding: "10px",
    background: "#d1fae5",
    borderRadius: "10px",
  },

  map: {
    width: "100%",
    height: "250px",
    border: "none",
    borderRadius: "10px",
  },

  features: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginTop: "40px",
    flexWrap: "wrap",
  },

  featureBox: {
    background: "white",
    padding: "15px 20px",
    borderRadius: "15px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
  },

  footer: {
    textAlign: "center",
    marginTop: "40px",
    padding: "20px",
    color: "gray",
  },
};

export default App;
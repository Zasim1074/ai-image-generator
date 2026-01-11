import { useState, useRef } from "react";
import "./ImageGenerator.scss";

const ImageGenerator = () => {
  const [imageURL, setImageURL] = useState("");
  const [loading, setLoading] = useState(false);
  const inputRef = useRef();

  const generateImage = async () => {
    const prompt = inputRef.current.value;
    if (!prompt) return;

    setLoading(true);
    const response = await fetch("", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt: prompt,
        n: 1,
        size: "512x512",
      }),
    });
    const data = await response.json();
    setImageURL(data.data[0].url);
    setLoading(false);
  };

  return (
    <div className="ai-image-generator">
      <h1>AI Image Generator</h1>
      <div className="image-container">
        {loading ? (
          <p>Loading...</p>
        ) : (
          <img src={imageURL || "Welcome.png"} alt="Generated" />
        )}
      </div>
      <div className="search-box">
        <input
          type="text"
          ref={inputRef}
          placeholder="Describe what you want to see"
        />
        <button onClick={generateImage}>Generate</button>
      </div>
    </div>
  );
};

export default ImageGenerator;

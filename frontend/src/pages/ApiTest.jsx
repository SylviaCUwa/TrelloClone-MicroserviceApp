import { useEffect, useState } from "react";
import { getTrelloImages, checkHealth } from "../api/trelloApi";

export default function ApiTest() {
  const [images, setImages] = useState([]);
  const [health, setHealth] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 1. Check if backend is healthy
        const healthResult = await checkHealth();
        setHealth(healthResult);

        // 2. Get images from backend
        const data = await getTrelloImages();
        console.log("API Response:", data); // Debug log

        // Handle different response formats
        if (Array.isArray(data)) {
          // If API returns array directly: ["url1", "url2"]
          setImages(data);
        } else if (data.images && Array.isArray(data.images)) {
          // If API returns object: {images: ["url1", "url2"]}
          setImages(data.images);
        } else {
          console.error("Unexpected data format:", data);
          setError("Unexpected data format from API");
          setImages([]);
        }
      } catch (err) {
        console.error("Error fetching data:", err);
        setError(err.message || "Failed to fetch data");
        setHealth("Unhealthy");
        setImages([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>API Test Page</h1>
      <p>
        <strong>API Health:</strong> {health}
      </p>

      {error && (
        <div style={{ color: "red", marginBottom: "20px" }}>
          <strong>Error:</strong> {error}
        </div>
      )}

      <h2>Images ({images.length} found):</h2>
      {images.length === 0 ? (
        <p>No images found.</p>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          {images.map((imgUrl, index) => (
            <div key={index} style={{ textAlign: "center" }}>
              <img
                src={imgUrl}
                alt={`Trello ${index}`}
                style={{
                  width: "150px",
                  borderRadius: "8px",
                  border: "1px solid #ddd"
                }}
                onError={(e) => {
                  console.log(`Failed to load image: ${imgUrl}`);
                  e.target.style.display = 'none';
                }}
              />
              <p style={{ fontSize: "10px", wordBreak: "break-all" }}>
                {imgUrl}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
import { useEffect, useState } from "react";
import axios from "axios";

function Sidebar({ setResult }) {
  const [paths, setPaths] = useState([]);

  useEffect(() => {
    const fetchPaths = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:5000/api/learning-path/my-paths",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setPaths(res.data);
      } catch (error) {
        console.log("Failed to fetch history");
      }
    };

    fetchPaths();
  }, []);

  return (
    <div
      style={{
        width: "250px",
        backgroundColor: "#f1f5f9",
        padding: "20px",
        height: "100vh",
        overflowY: "auto"
      }}
    >
      <h4>Your History</h4>

      {paths.map((path) => (
        <div
          key={path._id}
          style={{
            marginBottom: "15px",
            cursor: "pointer",
            padding: "8px",
            backgroundColor: "white"
          }}
          onClick={() => setResult(path.aiResponse)}
        >
          <strong>{path.goal}</strong>
          <br />
          <small>
            {new Date(path.createdAt).toLocaleDateString()}
          </small>
        </div>
      ))}
    </div>
  );
}

export default Sidebar;

import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import LearningForm from "../components/LearningForm";
import LearningResult from "../components/LearningResult";

function Dashboard() {
  const [result, setResult] = useState(null);

  return (
    <div style={{ backgroundColor: "#f8fafc", minHeight: "100vh" }}>
      <Navbar />
      <div style={{ display: "flex" }}>
        <Sidebar setResult={setResult} />

        <div style={{ flex: 1, padding: "40px" }}>
          <h2>Dashboard Working</h2>
          <LearningForm setResult={setResult} />
          <LearningResult result={result} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

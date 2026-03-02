import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function CreatePlant() {
  const [plants, setPlants] = useState(() => {
    const savedPlants = localStorage.getItem("userPlants");
    return savedPlants ? JSON.parse(savedPlants) : [];
  });

  const [commonName, setCommonName] = useState("");
  const [scientificName, setScientificName] = useState("");
  const [lightRequirements, setLightRequirements] = useState("");
  const [wateringSchedule, setWateringSchedule] = useState("");
  const [soilType, setSoilType] = useState("");
  const [difficultyLevel, setDifficultyLevel] = useState("beginner");

  const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem("userPlants", JSON.stringify(plants));
  }, [plants]);

  function createHandler(e) {
    e.preventDefault();
    const highestId =
      plants.length > 0 ? Math.max(...plants.map((plant) => plant.id)) : 0;
    const newPlant = {
      id: highestId + 1,
      commonName,
      scientificName,
      lightRequirements,
      wateringSchedule,
      soilType,
      difficultyLevel,
    };
    setPlants([...plants, newPlant]);
    navigate("/myplants");
  }

  return (
    <form className="plant-form" onSubmit={createHandler}>
      <h2>Add New Plant</h2>
      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="commonName">Common Name:</label>
          <input
            type="text"
            id="commonName"
            name="commonName"
            value={commonName}
            required
            onChange={(e) => setCommonName(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="scientificName">Scientific Name:</label>
          <input
            type="text"
            id="scientificName"
            name="scientificName"
            value={scientificName}
            onChange={(e) => setScientificName(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="lightRequirements">Light Requirements:</label>
          <input
            type="text"
            id="lightRequirements"
            name="lightRequirements"
            value={lightRequirements}
            required
            onChange={(e) => setLightRequirements(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="wateringSchedule">Watering Schedule:</label>
          <input
            type="text"
            id="wateringSchedule"
            name="wateringSchedule"
            value={wateringSchedule}
            required
            onChange={(e) => setWateringSchedule(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="soilType">Soil Type:</label>
          <input
            type="text"
            id="soilType"
            name="soilType"
            value={soilType}
            required
            onChange={(e) => setSoilType(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="difficultyLevel">Difficulty Level:</label>
          <select
            id="difficultyLevel"
            name="difficultyLevel"
            value={difficultyLevel}
            onChange={(e) => setDifficultyLevel(e.target.value)}
          >
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="expert">Expert</option>
          </select>
        </div>
      </div>
      <button type="submit" className="btn-submit">
        Create
      </button>
    </form>
  );
}

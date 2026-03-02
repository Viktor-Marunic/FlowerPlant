import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function UpdatePlant() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [plants, setPlants] = useState(() => {
    const savedPlants = localStorage.getItem("userPlants");
    return savedPlants ? JSON.parse(savedPlants) : [];
  });

  const plant = plants.find((p) => p.id === Number(id));

  const [commonName, setCommonName] = useState(plant?.commonName || "");
  const [scientificName, setScientificName] = useState(
    plant?.scientificName || "",
  );
  const [lightRequirements, setLightRequirements] = useState(
    plant?.lightRequirements || "",
  );
  const [wateringSchedule, setWateringSchedule] = useState(
    plant?.wateringSchedule || "",
  );
  const [soilType, setSoilType] = useState(plant?.soilType || "");
  const [difficultyLevel, setDifficultyLevel] = useState(
    plant?.difficultyLevel || "beginner",
  );

  useEffect(() => {
    localStorage.setItem("userPlants", JSON.stringify(plants));
  }, [plants]);

  function updateHandler(e) {
    e.preventDefault();
    const updatedPlants = plants.map((p) =>
      p.id === Number(id)
        ? {
            ...p,
            commonName,
            scientificName,
            lightRequirements,
            wateringSchedule,
            soilType,
            difficultyLevel,
          }
        : p,
    );
    setPlants(updatedPlants);
    navigate("/myplants");
  }

  if (!plant) {
    return (
      <div className="plant-form">
        <h2>Plant not found</h2>
        <p>The plant you are looking for does not exist.</p>
        <button className="btn-submit" onClick={() => navigate("/myplants")}>
          Go back
        </button>
      </div>
    );
  }

  return (
    <form className="plant-form" onSubmit={updateHandler}>
      <h2>Update Plant</h2>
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
        Update
      </button>
    </form>
  );
}

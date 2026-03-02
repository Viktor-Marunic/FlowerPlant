import "./PlantCard.css";

function PlantCard({
  commonName,
  scientificName,
  lightRequirements,
  wateringSchedule,
  soilType,
  difficultyLevel,
  img,
}) {
  const getDifficultyColor = (level) => {
    if (!level) return "";
    switch (level.toLowerCase()) {
      case "beginner":
        return "difficulty-beginner";
      case "intermediate":
        return "difficulty-intermediate";
      case "expert":
        return "difficulty-expert";
      default:
        return "";
    }
  };

  return (
    <div className="plant-card">
      <div className="plant-icon">
        {img ? <img src={img} alt={commonName} /> : "🌿"}
      </div>
      <div className="plant-content">
        <div className="plant-header">
          <h2 className="plant-common-name">{commonName}</h2>
          <p className="plant-scientific-name">{scientificName}</p>
        </div>

        <div className="plant-details">
          <div className="plant-detail-item">
            <div className="detail-content">
              <strong>Light:</strong>
              <p>{lightRequirements}</p>
            </div>
          </div>

          <div className="plant-detail-item">
            <div className="detail-content">
              <strong>Watering:</strong>
              <p>{wateringSchedule}</p>
            </div>
          </div>

          <div className="plant-detail-item">
            <div className="detail-content">
              <strong>Soil:</strong>
              <p>{soilType}</p>
            </div>
          </div>
        </div>

        <div
          className={`difficulty-badge ${getDifficultyColor(difficultyLevel)}`}
        >
          {difficultyLevel}
        </div>
      </div>
    </div>
  );
}

export default PlantCard;

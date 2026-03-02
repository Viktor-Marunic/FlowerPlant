import PlantCard from "./PlantCard";
import "./PlantCardList.css";

function PlantCardList({ plants }) {
  return (
    <div className="plant-card-list">
      {plants.map((plant) => (
        <PlantCard
          key={plant.id}
          commonName={plant.commonName}
          scientificName={plant.scientificName}
          lightRequirements={plant.lightRequirements}
          wateringSchedule={plant.wateringSchedule}
          soilType={plant.soilType}
          difficultyLevel={plant.difficultyLevel}
          img={plant.img}
        />
      ))}
    </div>
  );
}

export default PlantCardList;

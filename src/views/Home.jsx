import { useState } from "react";
import Hero from "../components/Hero.jsx";
import SearchField from "../components/SearchField.jsx";
import PlantCardList from "../components/PlantCardList.jsx";
import { plantsData } from "../data/plantsData.js";

function Home() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPlants = plantsData.filter((plant) => {
    const query = searchTerm.toLowerCase();
    return (
      plant.commonName.toLowerCase().includes(query) ||
      (plant.scientificName &&
        plant.scientificName.toLowerCase().includes(query)) ||
      plant.lightRequirements.toLowerCase().includes(query) ||
      plant.wateringSchedule.toLowerCase().includes(query) ||
      plant.soilType.toLowerCase().includes(query) ||
      plant.difficultyLevel.toLowerCase().includes(query)
    );
  });

  return (
    <>
      <Hero plantCount={plantsData.length} />
      <SearchField searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <PlantCardList plants={filteredPlants} />
    </>
  );
}

export default Home;

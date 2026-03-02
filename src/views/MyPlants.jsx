import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./MyPlants.css";
import PlantCard from "../components/PlantCard";
import Userimg from "../assets/userimg.png";

function MyPlants() {
  const [username, setUsername] = useState(() => {
    return localStorage.getItem("username") || "";
  });
  const [showModal, setShowModal] = useState(() => {
    return !localStorage.getItem("username");
  });
  const [inputValue, setInputValue] = useState("");
  const [editMode, setEditMode] = useState(false);

  const [plants, setPlants] = useState(() => {
    const savedPlants = localStorage.getItem("userPlants");
    return savedPlants ? JSON.parse(savedPlants) : [];
  });

  useEffect(() => {
    localStorage.setItem("userPlants", JSON.stringify(plants));
  }, [plants]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      localStorage.setItem("username", inputValue.trim());
      setUsername(inputValue.trim());
      setShowModal(false);
    }
  };

  function deleteHandler(id) {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete this plant?",
    );
    if (isConfirmed) {
      setPlants(plants.filter((plant) => plant.id !== id));
    }
  }

  return (
    <>
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Welcome to My Plants!</h2>
            <p>Please enter your name to continue:</p>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Your name"
                autoFocus
                required
              />
              <button type="submit">Continue</button>
            </form>
          </div>
        </div>
      )}

      <div className="my-plants-container">
        <div className="user-profile">
          <div className="profile-avatar">
            <img src={Userimg} alt="User avatar" />
          </div>
          <div className="profile-info">
            <h2>{username || "Guest"}</h2>
            <div className="profile-stats">
              <div className="stat">
                <span className="stat-number">{plants.length}</span>
                <span className="stat-label">Plants</span>
              </div>
              <div className="stat">
                <span className="stat-number">Member since</span>
                <span className="stat-label">
                  {new Date().toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="plants-section">
          <div className="section-header">
            <h3>My Plant Collection</h3>
            <div className="header-actions">
              <button
                className={`btn-edit-mode ${editMode ? "active" : ""}`}
                onClick={() => setEditMode(!editMode)}
                title={editMode ? "Exit edit mode" : "Edit plants"}
              >
                ⚙️
              </button>
              <Link to="/myplants/create" className="btn-add-plant">
                + Add Plant
              </Link>
            </div>
          </div>

          <div className="plants-grid">
            {plants.length === 0 ? (
              <p className="empty-message">
                No plants yet. Click "+ Add Plant" to start your collection!
              </p>
            ) : (
              plants.map((plant) => (
                <div key={plant.id} className="plant-item">
                  <PlantCard {...plant} />
                  {editMode && (
                    <div className="plant-actions">
                      <Link
                        to={`/myplants/update/${plant.id}`}
                        className="btn-edit"
                      >
                        Update plant
                      </Link>
                      <button
                        className="btn-delete"
                        onClick={() => deleteHandler(plant.id)}
                      >
                        Delete plant
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default MyPlants;

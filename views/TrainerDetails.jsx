import React from "react";
import { useNavigate } from "react-router-dom";

const TrainerDetails = ({ id }) => {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      <h1>Trainer Details</h1>

      {id ? (
        <>
          <h2>Welcome Trainer 👨‍🏫</h2>
          <p>Your ID: <strong>{id}</strong></p>
        </>
      ) : (
        <>
          <h2>No Trainer ID found ❌</h2>
          <button onClick={() => navigate("/trainerlogin")}>
            Go to Login
          </button>
        </>
      )}

      <br /><br />

      <button onClick={() => navigate("/")}>Go Home</button>
    </div>
  );
};

export default TrainerDetails;
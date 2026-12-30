import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";

const CreateClient = () => {
  // État local représentant le formulaire du nouveau client
  const [client, setClient] = useState({ nom: "", adresse: "", tel: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Envoi du nouveau client à l'API (POST) puis retour à la liste
  const handleCreate = async (e) => {
    e.preventDefault();

    if (!client.nom.trim() || !client.adresse.trim() || !client.tel.trim()) {
      setError("Tous les champs sont obligatoires.");
      return;
    }

    try {
      await api.post("/", client);
      navigate("/clients", { replace: true });
    } catch (err) {
      console.error("Erreur lors de la création :", err);
      setError("La création du client a échoué. Veuillez réessayer.");
    }
  };

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Créer un nouveau client</h1>

      <div className="card card-form shadow-sm">
        <div className="card-body">
          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={handleCreate}>
            <div className="mb-3">
              <label className="form-label">Nom du client</label>
              <input
                type="text"
                className="form-control"
                required
                value={client.nom}
                onChange={(e) => setClient({ ...client, nom: e.target.value })}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Adresse</label>
              <input
                type="text"
                className="form-control"
                required
                value={client.adresse}
                onChange={(e) => setClient({ ...client, adresse: e.target.value })}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Téléphone</label>
              <input
                type="text"
                className="form-control"
                required
                value={client.tel}
                onChange={(e) => setClient({ ...client, tel: e.target.value })}
              />
            </div>

            <div className="d-flex justify-content-between">
              <Link to="/clients" className="btn btn-secondary">
                Annuler
              </Link>
              <button type="submit" className="btn btn-success">
                Créer
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateClient;

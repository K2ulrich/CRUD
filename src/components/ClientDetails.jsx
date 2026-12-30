import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../api";

const ClientDetails = () => {
  // Récupération de l'identifiant du client depuis l'URL (/clients/:id)
  const { id } = useParams();
  const [client, setClient] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchClient = async () => {
      try {
        const response = await api.get(`/${id}`);
        setClient(response.data);
      } catch (err) {
        console.error("Erreur de chargement :", err);
        setError("Ce client est introuvable.");
      }
    };
    fetchClient();
  }, [id]);

  const handleRetour = () => {
    navigate("/clients");
  };

  if (error) {
    return (
      <div className="container mt-4 text-center">
        <div className="alert alert-danger">{error}</div>
        <Link to="/clients" className="btn btn-secondary">Retour à la liste</Link>
      </div>
    );
  }

  if (!client) {
    return <p className="text-center mt-4">Chargement...</p>;
  }

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Détails du client</h1>

      <div className="card card-form shadow-sm">
        <div className="card-body">
          <p><strong>Nom du client :</strong> {client.nom}</p>
          <p><strong>Adresse :</strong> {client.adresse}</p>
          <p><strong>Téléphone :</strong> {client.tel}</p>

          <div className="d-flex justify-content-between mt-3">
            <button className="btn btn-secondary" onClick={handleRetour}>
              Retour à la liste
            </button>
            <Link to={`/clients/${id}/update`} className="btn btn-primary">
              Modifier ce client
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientDetails;

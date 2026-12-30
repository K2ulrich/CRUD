import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../api";

const UpdateClient = () => {
  // Récupération de l'identifiant du client à modifier depuis l'URL
  const { id } = useParams();
  const [client, setClient] = useState({ nom: "", adresse: "", tel: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Préremplissage du formulaire avec les données actuelles du client
  useEffect(() => {
    const fetchClient = async () => {
      try {
        const response = await api.get(`/${id}`);
        setClient(response.data);
      } catch (err) {
        console.error("Erreur de chargement :", err);
        setError("Impossible de charger les informations de ce client.");
      } finally {
        setLoading(false);
      }
    };
    fetchClient();
  }, [id]);

  // Envoi des modifications à l'API (PUT) puis retour à la liste
  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!client.nom.trim() || !client.adresse.trim() || !client.tel.trim()) {
      setError("Tous les champs sont obligatoires.");
      return;
    }

    try {
      await api.put(`/${id}`, client);
      navigate("/clients", { replace: true });
    } catch (err) {
      console.error("Erreur lors de la modification :", err);
      setError("La modification a échoué. Veuillez réessayer.");
    }
  };

  if (loading) {
    return <p className="text-center mt-4">Chargement...</p>;
  }

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Mettre à jour le client</h1>

      <div className="card card-form shadow-sm">
        <div className="card-body">
          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={handleUpdate}>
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
              <button type="submit" className="btn btn-primary">
                Mettre à jour
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UpdateClient;

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api";

const ClientList = () => {
  // État qui contient la liste des clients récupérée depuis l'API
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Récupération des clients avec Axios (GET)
  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await api.get("/");
      setClients(response.data);
      setError("");
    } catch (err) {
      console.error("Erreur de chargement :", err);
      setError("Impossible de charger la liste des clients. Vérifiez que JSON Server est démarré sur le port 3001.");
    } finally {
      setLoading(false);
    }
  };

  // Chargement automatique de la liste au premier affichage du composant
  useEffect(() => {
    fetchData();
  }, []);

  // Suppression d'un client (DELETE) puis rechargement de la liste
  const handleDelete = async (id, nom) => {
    const confirmation = window.confirm(`Voulez-vous vraiment supprimer le client "${nom}" ?`);
    if (!confirmation) return;

    try {
      await api.delete(`/${id}`);
      fetchData();
    } catch (err) {
      console.error("Erreur lors de la suppression :", err);
      setError("La suppression a échoué. Veuillez réessayer.");
    }
  };

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Liste des clients</h1>

      <div className="text-center mb-3">
        <Link to="/clients/create" className="btn btn-success">
          + Ajouter un client
        </Link>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <p className="text-center">Chargement des clients...</p>
      ) : clients.length === 0 ? (
        <p className="text-center text-muted">Aucun client enregistré pour le moment.</p>
      ) : (
        <table className="table table-bordered table-hover text-center align-middle">
          <thead className="table-dark">
            <tr>
              <th>Nom</th>
              <th>Adresse</th>
              <th>Téléphone</th>
              <th>Opérations</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((client) => (
              <tr key={client.id}>
                <td>
                  <Link to={`/clients/${client.id}`}>{client.nom}</Link>
                </td>
                <td>{client.adresse}</td>
                <td>{client.tel}</td>
                <td>
                  <Link to={`/clients/${client.id}/update`} className="btn btn-primary btn-sm me-2">
                    Modifier
                  </Link>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(client.id, client.nom)}
                  >
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ClientList;

import React from "react";
import { BrowserRouter as Router, Route, Routes, Navigate, Link } from "react-router-dom";

// Importation des composants
import ClientList from "./components/ClientList";
import CreateClient from "./components/CreateClient";
import ClientDetails from "./components/ClientDetails";
import UpdateClient from "./components/UpdateClient";

const App = () => {
  return (
    <Router>
      <nav className="navbar navbar-dark bg-dark app-navbar">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/clients">
            Gestion des clients
          </Link>
        </div>
      </nav>

      <Routes>
        {/* Route par défaut : redirige toute URL inconnue vers /clients */}
        <Route path="*" element={<Navigate to="/clients" replace />} />

        {/* Liste des clients */}
        <Route path="/clients" element={<ClientList />} />

        {/* Création d'un nouveau client */}
        <Route path="/clients/create" element={<CreateClient />} />

        {/* Détails d'un client (id dynamique) */}
        <Route path="/clients/:id" element={<ClientDetails />} />

        {/* Modification d'un client (id dynamique) */}
        <Route path="/clients/:id/update" element={<UpdateClient />} />
      </Routes>
    </Router>
  );
};

export default App;

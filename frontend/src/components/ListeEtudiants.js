// Import React pour pouvoir utiliser JSX
import React from 'react';

// Composant qui affiche la liste des étudiants
const ListeEtudiants = ({ etudiants, onEdit, onDelete }) => {
  return (
    <div>
      <h2>📋 Liste des Étudiants</h2>

      {/* Si aucun étudiant, affiche un message */}
      {etudiants.length === 0 && <p>😞 Aucun étudiant dans la liste</p>}

      {/* Si il y a des étudiants, affiche le tableau */}
      {etudiants.length > 0 && (
        <table border="1" style={{width: '100%'}}>
          <thead>
            <tr>
              <th>Nom</th>
              <th>Prénom</th>
              <th>Âge</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {/* Pour chaque étudiant dans la liste */}
            {etudiants.map(etudiant => (
              <tr key={etudiant.id}>
                <td>{etudiant.nom}</td>
                <td>{etudiant.prenom}</td>
                <td>{etudiant.age}</td>
                <td>
                  {/* Bouton Modifier - envoie l'étudiant à modifier */}
                  <button onClick={() => onEdit(etudiant)}>
                    ✏️ Modifier
                  </button>

                  {/* Bouton Supprimer - envoie l'ID à supprimer */}
                  <button onClick={() => onDelete(etudiant.id)}>
                    🗑️ Supprimer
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

// Export pour pouvoir l'utiliser ailleurs
export default ListeEtudiants;
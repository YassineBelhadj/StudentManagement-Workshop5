// Import React et les hooks
import React, { useState, useEffect } from 'react';

// Composant formulaire pour ajouter ou modifier un étudiant
const FormulaireEtudiant = ({ etudiantToEdit, onSave, onCancel }) => {

  // State pour stocker les données du formulaire
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    age: '',
    filiere: ''
  });

  // Quand etudiantToEdit change, remplit le formulaire
  useEffect(() => {
    if (etudiantToEdit) {
      // Mode ÉDITION : copie l'étudiant dans le formulaire
      setFormData(etudiantToEdit);
    } else {
      // Mode AJOUT : vide le formulaire
      setFormData({ nom: '', prenom: '', age: '', filiere: '' });
    }
  }, [etudiantToEdit]);

  // Gère les changements dans les inputs
  const handleChange = (e) => {
    const { name, value } = e.target; // Récupère le nom et la valeur du champ
    setFormData({
      ...formData,  // Garde les anciennes valeurs
      [name]: value // Met à jour seulement le champ modifié
    });
  };

  // Quand on clique sur Envoyer
  const handleSubmit = (e) => {
    e.preventDefault(); // Empêche la page de se recharger
    onSave(formData);   // Envoie les données au parent
  };

  return (
    <div style={{border: '1px solid #ccc', padding: '20px', margin: '10px'}}>
      {/* Titre change selon mode Ajout/Modification */}
      <h2>{etudiantToEdit ? '✏️ Modifier' : '➕ Ajouter'} un Étudiant</h2>

      <form onSubmit={handleSubmit}>
        {/* Champ Nom */}
        <div style={{margin: '10px 0'}}>
          <label>Nom: </label>
          <input
            type="text"
            name="nom"
            value={formData.nom}
            onChange={handleChange}
            required
          />
        </div>

        {/* Champ Prénom */}
        <div style={{margin: '10px 0'}}>
          <label>Prénom: </label>
          <input
            type="text"
            name="prenom"
            value={formData.prenom}
            onChange={handleChange}
            required
          />
        </div>

        {/* Champ Âge */}
        <div style={{margin: '10px 0'}}>
          <label>Âge: </label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            required
          />
        </div>

        {/* Champ Filière */}
        <div style={{margin: '10px 0'}}>
          <label>Filière: </label>
          <input
            type="text"
            name="filiere"
            value={formData.filiere}
            onChange={handleChange}
            required
          />
        </div>

        {/* Boutons */}
        <div>
          <button type="submit" style={{marginRight: '10px'}}>
            {etudiantToEdit ? '💾 Modifier' : '💾 Ajouter'}
          </button>
          <button type="button" onClick={onCancel}>
            ❌ Annuler
          </button>
        </div>
      </form>
    </div>
  );
};

export default FormulaireEtudiant;
import React, { useState, useEffect } from 'react';

function App() {
  const [etudiants, setEtudiants] = useState([]);
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ nom: '', prenom: '', age: '', filiere: '' });
  const [editId, setEditId] = useState(null);

  // ✅ CORRECT: URL Spring Boot
  const API_URL = "http://localhost:8099/api/etudiants";

  // Charger données
  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(setEtudiants);
  }, []);

  // Sauvegarder
  const save = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        // ✅ CORRECT: Modifier avec Spring Boot
        await fetch(`${API_URL}/${editId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...form, id: editId })
        });

        // Met à jour la liste locale
        setEtudiants(etudiants.map(e => e.id === editId ? { ...form, id: editId } : e));
      } else {
        // ✅ CORRECT: Ajouter avec Spring Boot
        const nouveau = { ...form };
        await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(nouveau)
        });

        // Recharger depuis le serveur pour avoir l'ID généré
        const response = await fetch(API_URL);
        const data = await response.json();
        setEtudiants(data);
      }

      setForm({ nom: '', prenom: '', age: '', filiere: '' });
      setEditId(null);
      setShow(false);
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  // Modifier
  const edit = (etudiant) => {
    setForm(etudiant);
    setEditId(etudiant.id);
    setShow(true);
  };

  // Supprimer
  const remove = async (id) => {
    if (window.confirm('Supprimer ?')) {
      try {
        // ✅ CORRECT: Supprimer avec Spring Boot
        await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        setEtudiants(etudiants.filter(e => e.id !== id));
      } catch (error) {
        console.error('Erreur suppression:', error);
      }
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>🎓 Étudiants - Spring Boot</h1>

      {!show && <button onClick={() => setShow(true)}>➕ Ajouter</button>}

      {show && (
        <div style={{ border: '1px solid #ccc', padding: '20px', margin: '10px 0' }}>
          <h2>{editId ? '✏️ Modifier' : '➕ Ajouter'}</h2>
          <form onSubmit={save}>
            <input name="nom" value={form.nom} onChange={(e) => setForm({...form, nom: e.target.value})} placeholder="Nom" required />
            <input name="prenom" value={form.prenom} onChange={(e) => setForm({...form, prenom: e.target.value})} placeholder="Prénom" required />
            <input name="age" type="number" value={form.age} onChange={(e) => setForm({...form, age: e.target.value})} placeholder="Âge" required />
            <input name="filiere" value={form.filiere} onChange={(e) => setForm({...form, filiere: e.target.value})} placeholder="Filière" required />

            <button type="submit">{editId ? '💾 Modifier' : '💾 Ajouter'}</button>
            <button type="button" onClick={() => setShow(false)}>❌ Annuler</button>
          </form>
        </div>
      )}

      <h2>📋 Liste ({etudiants.length})</h2>

      {etudiants.map(etudiant => (
        <div key={etudiant.id} style={{ border: '1px solid #eee', padding: '10px', margin: '5px 0' }}>
          {etudiant.nom} {etudiant.prenom} - {etudiant.age} ans - {etudiant.filiere}
          <button onClick={() => edit(etudiant)}>✏️</button>
          <button onClick={() => remove(etudiant.id)}>🗑️</button>
        </div>
      ))}
    </div>
  );
}

export default App;
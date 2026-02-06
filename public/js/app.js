// JavaScript pour l'interface garage
// Variables
let currentVehiculeId = null;

// Charger la liste au démarrage
window.onload = function() {
    loadVehicules();
    document.getElementById('vehiculeFormElement').onsubmit = handleSubmit;
};

// Charger tous les véhicules
async function loadVehicules() {
    try {
        const response = await fetch('/api/voitures');
        const vehicules = await response.json();
        displayVehicules(vehicules);
    } catch (error) {
        alert('Erreur lors du chargement');
        console.error(error);
    }
}

// Afficher les véhicules
function displayVehicules(vehicules) {
    const tbody = document.getElementById('vehiculesTableBody');
    
    tbody.innerHTML = vehicules.map(v => `
        <tr>
            <td>${v.id}</td>
            <td>${v.plaque}</td>
            <td>${v.marque}</td>
            <td>${v.modele}</td>
            <td>${v.annee || '-'}</td>
            <td>${v.client_id || '-'}</td>
            <td>
                <button class="btn-edit" onclick="editVehicule(${v.id})">Modifier</button>
                <button class="btn-delete" onclick="deleteVehicule(${v.id})">Supprimer</button>
            </td>
        </tr>
    `).join('');
}

// Afficher le formulaire d'ajout
function showAddForm() {
    document.getElementById('vehiculeForm').style.display = 'block';
    document.getElementById('formTitle').textContent = 'Ajouter un véhicule';
    document.getElementById('vehiculeFormElement').reset();
    document.getElementById('vehiculeId').value = '';
    currentVehiculeId = null;
}

// Cacher le formulaire
function hideForm() {
    document.getElementById('vehiculeForm').style.display = 'none';
}

// Gérer la soumission du formulaire
async function handleSubmit(event) {
    event.preventDefault();
    
    const vehiculeData = {
        plaque: document.getElementById('plaque').value,
        marque: document.getElementById('marque').value,
        modele: document.getElementById('modele').value,
        annee: parseInt(document.getElementById('annee').value) || null,
        client_id: parseInt(document.getElementById('client_id').value) || null
    };

    try {
        const isEditing = currentVehiculeId !== null;
        const url = isEditing ? `/api/voitures/${currentVehiculeId}` : '/api/voitures';
        const method = isEditing ? 'PUT' : 'POST';

        const response = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(vehiculeData)
        });

        if (response.ok) {
            hideForm();
            loadVehicules();
            alert(isEditing ? 'Véhicule modifié!' : 'Véhicule ajouté!');
        } else {
            alert('Erreur lors de l\'enregistrement');
        }
    } catch (error) {
        alert('Erreur de connexion');
        console.error(error);
    }
}

// Modifier un véhicule
async function editVehicule(id) {
    try {
        const response = await fetch(`/api/voitures/${id}`);
        const vehicule = await response.json();
        
        document.getElementById('vehiculeId').value = vehicule.id;
        document.getElementById('plaque').value = vehicule.plaque;
        document.getElementById('marque').value = vehicule.marque;
        document.getElementById('modele').value = vehicule.modele;
        document.getElementById('annee').value = vehicule.annee || '';
        document.getElementById('client_id').value = vehicule.client_id || '';
        
        document.getElementById('formTitle').textContent = 'Modifier le véhicule';
        document.getElementById('vehiculeForm').style.display = 'block';
        currentVehiculeId = id;
    } catch (error) {
        alert('Erreur lors de la récupération');
    }
}

// Supprimer un véhicule
async function deleteVehicule(id) {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce véhicule ?')) {
        try {
            const response = await fetch(`/api/voitures/${id}`, { method: 'DELETE' });
            if (response.ok) {
                loadVehicules();
                alert('Véhicule supprimé!');
            } else {
                alert('Erreur lors de la suppression');
            }
        } catch (error) {
            alert('Erreur de connexion');
        }
    }
}
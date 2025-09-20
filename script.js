// Menu toggle
document.querySelector('.menu-toggle').addEventListener('click', function() {
    document.querySelector('nav').classList.toggle('active');
});

// Afficher la date du jour pour le menu
const today = new Date();
const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
document.getElementById('date-menu').textContent = today.toLocaleDateString('fr-FR', options);

// Filtrage des plats
const categoryButtons = document.querySelectorAll('.category-btn');
const dishes = document.querySelectorAll('.dish');

categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Retirer la classe active de tous les boutons
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        
        // Ajouter la classe active au bouton cliqué
        button.classList.add('active');
        
        // Récupérer la catégorie à filtrer
        const category = button.getAttribute('data-category');
        
        // Filtrer les plats
        dishes.forEach(dish => {
            if (category === 'all' || category === 'all-boissons') {
                dish.style.display = 'block';
            } else {
                const dishCategories = dish.getAttribute('data-category').split(' ');
                
                if (dishCategories.includes(category)) {
                    dish.style.display = 'block';
                } else {
                    dish.style.display = 'none';
                }
            }
        });
    });
});

// Sélection du livreur
const deliveryOptions = document.querySelectorAll('.delivery-option');
const livreurInput = document.getElementById('livreur');

deliveryOptions.forEach(option => {
    option.addEventListener('click', () => {
        // Retirer la sélection de toutes les options
        deliveryOptions.forEach(opt => opt.classList.remove('selected'));
        
        // Ajouter la sélection à l'option cliquée
        option.classList.add('selected');
        
        // Mettre à jour la valeur du champ caché
        livreurInput.value = option.getAttribute('data-value');
    });
});

// Soumission du formulaire de commande
document.getElementById('order-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Récupérer les valeurs du formulaire
    const plat = document.getElementById('plat').value;
    const boisson = document.getElementById('boisson').value;
    const quantite = document.getElementById('quantite').value;
    const livreur = document.getElementById('livreur').value;
    const nom = document.getElementById('nom').value;
    const adresse = document.getElementById('adresse').value;
    const telephone = document.getElementById('telephone').value;
    const instructions = document.getElementById('instructions').value;
    
    // Vérifier qu'un livreur a été sélectionné
    if (!livreur) {
        alert('Veuillez sélectionner un service de livraison');
        return;
    }
    
    // Calculer le prix
    let prixPlat = 0;
    switch(plat) {
        case 'Thiébou dieune light': prixPlat = 3500; break;
        case 'Yassa poulet sans sel': prixPlat = 3200; break;
        case 'Salade Niakhat': prixPlat = 2500; break;
        case 'Mafé light': prixPlat = 3000; break;
        case 'Soupe Kandia': prixPlat = 2800; break;
        case 'Bowl Sénégalais': prixPlat = 3500; break;
        case 'Pastels diététiques': prixPlat = 2000; break;
        case 'Poisson braisé aux herbes': prixPlat = 3800; break;
        case 'Riz au poisson light': prixPlat = 3200; break;
        case 'Soupe de légumes': prixPlat = 2200; break;
        default: prixPlat = 0;
    }
    
    let prixBoisson = 0;
    if (boisson) {
        switch(boisson) {
            case 'Bissap': 
            case 'Bouye': 
            case 'Jus de mangue': 
                prixBoisson = 1000; break;
            case 'Coca-Cola': 
            case 'Fanta': 
            case 'Eau minérale': 
                prixBoisson = 500; break;
            default: prixBoisson = 0;
        }
    }
    
    let fraisLivraison = 0;
    switch(livreur) {
        case 'Dial Livraison': fraisLivraison = 1500; break;
       // case 'Paps': fraisLivraison = 1200; break;
        case 'Wineewi Livraison': fraisLivraison = 2000; break;
    }
    
    const total = (prixPlat * quantite) + prixBoisson + fraisLivraison;
    
    // Créer le message WhatsApp
    let message = `Bonjour, je souhaite commander chez Na Set Na Seleu:%0A%0A\
- Plat: ${plat} (${prixPlat} FCFA)%0A\
- Quantité: ${quantite}%0A`;

    if (boisson) {
        message += `- Boisson: ${boisson} (${prixBoisson} FCFA)%0A`;
    }

    message += `- Service de livraison: ${livreur} (${fraisLivraison} FCFA)%0A\
- Nom: ${nom}%0A\
- Adresse: ${adresse}%0A\
- Téléphone: ${telephone}%0A`;

    if (instructions) {
        message += `- Instructions: ${instructions}%0A`;
    }

    message += `%0ATotal: ${total} FCFA`;
    
    // Ouvrir WhatsApp
    window.open(`https://wa.me/221778309421?text=${message}`, '_blank');
});

// Fermer le menu en cliquant sur un lien
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelector('nav').classList.remove('active');
    });
});

// Fermer le menu en faisant défiler la page
window.addEventListener('scroll', () => {
    document.querySelector('nav').classList.remove('active');
});










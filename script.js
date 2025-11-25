document.addEventListener('DOMContentLoaded', () => {
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    // 1. Toggle Menu Mobile
    burger.addEventListener('click', () => {
        // Toggle Nav
        nav.classList.toggle('nav-active');

        // Animation du burger
        burger.classList.toggle('toggle');
    });

    // 2. Fermer le menu quand on clique sur un lien (Mobile)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (nav.classList.contains('nav-active')) {
                nav.classList.remove('nav-active');
            }
        });
    });

    // 3. Interaction simple formulaire de recherche (Simulation)
    const searchForm = document.querySelector('.search-box');
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const location = searchForm.querySelector('input[type="text"]').value;
        const dates = searchForm.querySelectorAll('input[type="date"]');
        
        if(location && dates[0].value && dates[1].value) {
            alert(`Recherche lancée pour : ${location} \nDu ${dates[0].value} au ${dates[1].value}`);
            // Ici, vous redirigeriez normalement vers une page de résultats PHP/Backend
        } else {
            alert("Veuillez remplir tous les champs pour rechercher un véhicule.");
        }
    });

    // 4. Effet Navbar au scroll (Optionnel)
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.navbar');
        header.classList.toggle('sticky', window.scrollY > 0);
    });
});

// --- AJOUTS POUR LA PAGE DÉTAIL ---

// 1. Galerie d'images
function changeImage(element) {
    const mainImg = document.getElementById('currentImg');
    
    // Change la source de l'image principale
    mainImg.src = element.src;
    
    // Gère la classe 'active'
    const thumbs = document.querySelectorAll('.thumb');
    thumbs.forEach(thumb => thumb.classList.remove('active'));
    element.classList.add('active');
}

// 2. Calculateur de prix dynamique
const startDateInput = document.getElementById('startDate');
const endDateInput = document.getElementById('endDate');
const totalDisplay = document.getElementById('totalDisplay');
const checkboxes = document.querySelectorAll('.extras input[type="checkbox"]');
const basePricePerDay = 85; // Prix de base du véhicule

function calculateTotal() {
    // Vérifie si on est sur la page détail (sinon ça créera une erreur sur l'accueil)
    if(!startDateInput || !endDateInput) return;

    const start = new Date(startDateInput.value);
    const end = new Date(endDateInput.value);

    if (start && end && end > start) {
        const timeDiff = end - start;
        const days = Math.ceil(timeDiff / (1000 * 60 * 60 * 24)); // Convertir ms en jours
        
        let total = days * basePricePerDay;

        // Ajouter les extras
        checkboxes.forEach(box => {
            if (box.checked) {
                total += parseInt(box.value); // Les extras sont en prix fixe ici
            }
        });

        totalDisplay.innerText = total + "€";
    } else {
        totalDisplay.innerText = "0€";
    }
}

// Écouteurs d'événements pour le recalcul
if(startDateInput) {
    startDateInput.addEventListener('change', calculateTotal);
    endDateInput.addEventListener('change', calculateTotal);
    checkboxes.forEach(box => box.addEventListener('change', calculateTotal));
}

// --- GESTION DU FORMULAIRE DE CONTACT ---

const contactForm = document.getElementById('contactForm');

if(contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Récupération des valeurs (Simulation)
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        
        // Effet visuel bouton
        const btn = contactForm.querySelector('button');
        const originalText = btn.innerText;
        
        btn.innerText = "Envoi en cours...";
        btn.style.background = "#555";

        // Simulation d'envoi au serveur (timeout)
        setTimeout(() => {
            alert(`Merci ${name} ! Votre message a bien été envoyé. Nous vous répondrons à l'adresse ${email} sous 24h.`);
            contactForm.reset();
            btn.innerText = originalText;
            btn.style.background = "var(--secondary-color)";
        }, 1500);
    });
}

// --- LOGIQUE DE RÉSERVATION ET CHECKOUT ---

// A. Sur la page DETAIL : Redirection vers Booking avec paramètres
const bookBtn = document.querySelector('#bookingForm button'); // Le bouton "Réserver maintenant"

if (bookBtn && document.getElementById('bookingForm')) {
    bookBtn.addEventListener('click', (e) => {
        e.preventDefault(); // Empêche le formulaire standard

        const startDate = document.getElementById('startDate').value;
        const endDate = document.getElementById('endDate').value;
        const totalText = document.getElementById('totalDisplay').innerText;
        
        // Validation simple
        if(!startDate || !endDate) {
            alert("Veuillez sélectionner vos dates.");
            return;
        }

        // Redirection vers booking.html avec les infos dans l'URL
        // On encode les caractères spéciaux pour éviter les erreurs d'URL
        const url = `booking.html?car=Range Rover Evoque&start=${startDate}&end=${endDate}&total=${encodeURIComponent(totalText)}`;
        window.location.href = url;
    });
}

// B. Sur la page BOOKING : Récupération des infos de l'URL
if (window.location.pathname.includes('booking.html')) {
    
    // Fonction pour lire les paramètres URL (ex: ?car=Range...)
    const getQueryParam = (param) => {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get(param);
    };

    // Remplissage automatique du résumé
    const carName = getQueryParam('car');
    const start = getQueryParam('start');
    const end = getQueryParam('end');
    const total = getQueryParam('total');

    if(carName) document.getElementById('summaryCarName').innerText = carName;
    if(start) document.getElementById('summaryStart').innerText = start;
    if(end) document.getElementById('summaryEnd').innerText = end;
    if(total) {
        document.getElementById('summaryTotal').innerText = total;
        document.getElementById('summaryBasePrice').innerText = total; // Simplification
    }

    // // C. Gestion de la soumission finale (Simulation)
    // const finalForm = document.getElementById('confirmBookingForm');
    // finalForm.addEventListener('submit', (e) => {
    //     e.preventDefault();
        
    //     const firstName = document.getElementById('firstName').value;
        
    //     // Simulation d'envoi
    //     const btn = finalForm.querySelector('.submit-btn');
    //     btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Traitement...';
        
    //     setTimeout(() => {
    //         // Ici, vous enverriez les données à votre email via un service backend
    //         alert(`Félicitations ${firstName} ! \n\nVotre demande de réservation pour le ${carName} a été reçue.\nNotre équipe va vous contacter au ${document.getElementById('phone').value} dans les 30 minutes pour valider le paiement.`);
            
    //         // Redirection vers l'accueil
    //         window.location.href = 'index.html';
    //     }, 2000);
    // });

    // ... (Le code précédent A et B reste identique) ...
//-------------------------------------------------------------------------------

    // C. Gestion de l'envoi réel par EmailJS

    const finalForm = document.getElementById('confirmBookingForm');
    
    finalForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const btn = finalForm.querySelector('.submit-btn');
        const originalText = btn.innerText;
        
        // 1. Changer le bouton pour montrer le chargement
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
        btn.disabled = true;

        // 2. Préparer les données pour EmailJS
        // Les noms à gauche (ex: user_name) doivent correspondre aux {{variables}} dans votre template EmailJS
        const templateParams = {
            // Infos Client
            user_name: document.getElementById('firstName').value + ' ' + document.getElementById('lastName').value,
            user_email: document.getElementById('email').value,
            user_phone: document.getElementById('phone').value,
            user_address: document.querySelector('input[placeholder="10 rue de la Paix"]').value + ', ' + document.querySelector('input[placeholder="Paris"]').value,
            message: document.querySelector('textarea').value,
            
            // Infos Réservation (Récupérées du résumé à droite)
            car_name: document.getElementById('summaryCarName').innerText,
            start_date: document.getElementById('summaryStart').innerText,
            end_date: document.getElementById('summaryEnd').innerText,
            total_price: document.getElementById('summaryTotal').innerText
        };

        // 3. Envoyer l'email
        // REMPLACEZ 'YOUR_SERVICE_ID' et 'YOUR_TEMPLATE_ID' par vos vrais IDs
        emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
            .then(function() {
                // SUCCÈS
                alert(`Succès ! La demande de réservation pour la ${templateParams.car_name} a été envoyée à yve09@gmail.com.`);
                window.location.href = 'index.html'; // Retour accueil
            }, function(error) {
                // ERREUR
                console.log('FAILED...', error);
                alert("Oups, une erreur est survenue. Veuillez nous appeler directement.");
                btn.innerText = originalText;
                btn.disabled = false;
            });
    });

}

// --- FILTRAGE DES VÉHICULES (PAGE FLOTTE) ---

const filterBtns = document.querySelectorAll('.filter-btn');
const carItems = document.querySelectorAll('.car-card');

if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            
            // 1. Gérer la classe 'active' sur les boutons
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // 2. Récupérer la valeur du filtre (ex: "suv")
            const filterValue = btn.getAttribute('data-filter');
            
            // 3. Afficher/Masquer les voitures
            carItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.classList.remove('hide');
                    item.classList.add('show');
                } else {
                    item.classList.remove('show');
                    item.classList.add('hide');
                }
            });
        });
    });
}

// --- PAGE AUTHENTIFICATION (LOGIN / SIGNUP) ---

const tabLogin = document.getElementById('tab-login');
const tabSignup = document.getElementById('tab-signup');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

if (tabLogin && tabSignup) {
    // 1. Passer à l'inscription
    tabSignup.addEventListener('click', () => {
        tabLogin.classList.remove('active');
        tabSignup.classList.add('active');
        
        loginForm.classList.remove('active');
        signupForm.classList.add('active');
    });

    // 2. Passer à la connexion
    tabLogin.addEventListener('click', () => {
        tabSignup.classList.remove('active');
        tabLogin.classList.add('active');
        
        signupForm.classList.remove('active');
        loginForm.classList.add('active');
    });

    // 3. Simulation de soumission
    const forms = [loginForm, signupForm];
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const isLogin = form.id === 'loginForm';
            const email = form.querySelector('input[type="email"]').value;
            
            // Simulation chargement
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.innerText;
            btn.innerText = 'Traitement...';
            
            setTimeout(() => {
                if(isLogin) {
                    alert(`Ravi de vous revoir ! Vous êtes connecté en tant que ${email}`);
                } else {
                    alert(`Compte créé avec succès pour ${email} ! Bienvenue chez DriveEasy.`);
                }
                window.location.href = 'profile.html'; // Redirection accueil
            }, 3500);
        });
    });
}

// --- GESTION CONNEXION GOOGLE (FIREBASE) ---

// 1. Votre configuration (Copiez celle donnée par la console Firebase ici)
// REMPLACEZ CE BLOC PAR VOS VRAIES CLÉS !!!
const firebaseConfig = {
  apiKey: "AIzaSyD....", 
  authDomain: "driveeasy-12345.firebaseapp.com",
  projectId: "driveeasy-12345",
  storageBucket: "driveeasy-12345.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};

// 2. Initialiser Firebase seulement si la config est présente
if (typeof firebase !== 'undefined') {
    firebase.initializeApp(firebaseConfig);
    const auth = firebase.auth();
    const provider = new firebase.auth.GoogleAuthProvider();

    // 3. Cibler le bouton Google
    const googleBtn = document.querySelector('.btn-social.google');

    if (googleBtn) {
        googleBtn.addEventListener('click', () => {
            
            // Animation de chargement sur le bouton
            const originalText = googleBtn.innerHTML;
            googleBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Connexion...';

            // Ouvrir la popup Google
            auth.signInWithPopup(provider)
                .then((result) => {
                    // SUCCÈS
                    const user = result.user;
                    console.log("Connecté :", user.displayName);

                    // Sauvegarder les infos dans le navigateur (LocalStorage) pour les autres pages
                    const userData = {
                        name: user.displayName,
                        email: user.email,
                        photo: user.photoURL
                    };
                    localStorage.setItem('driveEasyUser', JSON.stringify(userData));

                    alert(`Bienvenue ${user.displayName} !`);
                    window.location.href = 'index.html'; // Redirection vers l'accueil
                })
                .catch((error) => {
                    // ERREUR
                    console.error(error);
                    alert("Erreur de connexion : " + error.message);
                    googleBtn.innerHTML = originalText; // Remettre le texte normal
                });
        });
    }
}

// --- VÉRIFICATION DE L'ÉTAT DE CONNEXION (Toutes les pages) ---

document.addEventListener('DOMContentLoaded', () => {
    // Récupérer les infos stockées
    const storedUser = localStorage.getItem('driveEasyUser');

    if (storedUser) {
        const user = JSON.parse(storedUser);
        
        // Cibler le bouton "Se connecter" dans la navbar
        const loginBtn = document.querySelector('.btn-login');
        
        if (loginBtn) {
            // Remplacer le bouton par le nom ou la photo
            // Option A : Juste le Prénom
            loginBtn.innerText = user.name.split(' ')[0];
            loginBtn.href = "profile.html"; // Lien vers une page profil fictive
            
            // Option B : Photo + Prénom (Plus joli)
            loginBtn.innerHTML = `<img src="${user.photo}" style="width:25px;border-radius:50%;margin-right:5px;vertical-align:middle;"> ${user.name.split(' ')[0]}`;
            loginBtn.style.display = "flex";
            loginBtn.style.alignItems = "center";
            loginBtn.style.background = "transparent";
            loginBtn.style.border = "1px solid var(--primary-color)";
            loginBtn.style.color = "var(--primary-color)";
            
            // Ajouter une fonction de déconnexion au clic
            loginBtn.addEventListener('click', (e) => {
                e.preventDefault();
                if(confirm("Voulez-vous vous déconnecter ?")) {
                    localStorage.removeItem('driveEasyUser');
                    if (typeof firebase !== 'undefined') firebase.auth().signOut();
                    window.location.reload(); // Recharger la page
                }
            });
        }
    }
});

// --- GESTION PAGE PROFIL ---

// 1. Vérification de sécurité et Chargement des données
if (window.location.pathname.includes('profile.html')) {
    
    const storedUser = localStorage.getItem('driveEasyUser');
    
    if (!storedUser) {
        // Si pas connecté, renvoyer au login
        alert("Veuillez vous connecter pour accéder à votre profil.");
        window.location.href = 'login.html';
    } else {
        // Si connecté, remplir les infos
        const user = JSON.parse(storedUser);
        
        // Image par défaut si Google n'en donne pas
        const defaultPic = 'https://via.placeholder.com/100?text=User';
        
        document.getElementById('profileName').innerText = user.name || 'Utilisateur';
        document.getElementById('profileEmail').innerText = user.email || 'email@exemple.com';
        document.getElementById('profilePic').src = user.photo || defaultPic;
        
        // Remplir aussi le champ email du formulaire
        const emailInput = document.querySelector('input[type="email"]');
        if(emailInput) emailInput.value = user.email;
    }
}

// 2. Gestion de la Déconnexion
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
        if(confirm("Êtes-vous sûr de vouloir vous déconnecter ?")) {
            localStorage.removeItem('driveEasyUser'); // Supprimer de la mémoire
            if (typeof firebase !== 'undefined') firebase.auth().signOut(); // Si Firebase utilisé
            window.location.href = 'index.html'; // Retour accueil
        }
    });
}

// 3. Gestion des Onglets (Tabs) du Dashboard
const navItems = document.querySelectorAll('.profile-nav .nav-item');
const sections = document.querySelectorAll('.content-section');

if (navItems.length > 0) {
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // Ignorer le bouton logout
            if(item.classList.contains('logout-btn')) return;

            // a. Enlever la classe active de partout
            navItems.forEach(nav => nav.classList.remove('active'));
            sections.forEach(sec => sec.classList.remove('active'));

            // b. Ajouter active sur le bouton cliqué
            item.classList.add('active');

            // c. Montrer la section correspondante (ex: data-target="info")
            const targetId = item.getAttribute('data-target');
            const targetSection = document.getElementById(targetId);
            if(targetSection) {
                targetSection.classList.add('active');
            }
        });
    });
}
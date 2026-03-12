// ============================================
// GESTION DE L'AUTHENTIFICATION
// ============================================

/**
 * Vérifie si l'utilisateur est connecté
 * @returns {Object|null} Données utilisateur ou null
 */
function checkAuth() {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
}

/**
 * Récupère l'utilisateur connecté
 * @returns {Object} Données utilisateur
 */
function getCurrentUser() {
    const user = checkAuth();
    if (!user) {
        redirectToLogin();
    }
    return user;
}

/**
 * Redirige vers la page de connexion
 */
function redirectToLogin() {
    const isInPagesFolder = window.location.pathname.includes('/pages/');
    const loginPage = isInPagesFolder ? '../auth.html' : 'auth.html';
    window.location.href = loginPage;
}

/**
 * Redirection vers une page spécifique
 * @param {string} page - Le chemin de la page
 */
function redirectTo(page) {
    const isInPagesFolder = window.location.pathname.includes('/pages/');
    const path = isInPagesFolder ? page : 'pages/' + page;
    window.location.href = path;
}

/**
 * Déconnexion de l'utilisateur
 */
function logout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('rememberUser');
    redirectToLogin();
}

// ============================================
// GESTION DES MODALS
// ============================================

/**
 * Ouvre un modal
 * @param {string} modalId - L'ID du modal
 */
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
    }
}

/**
 * Ferme un modal
 * @param {string} modalId - L'ID du modal
 */
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
    }
}

/**
 * Ferme le modal en cliquant en dehors
 */
window.addEventListener('click', function(event) {
    if (event.target.classList && event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
});

// ============================================
// GESTION DU MENU
// ============================================

/**
 * Bascule le menu hamburger sur mobile
 */
function toggleMenu() {
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu) {
        navMenu.classList.toggle('active');
    }
}

/**
 * Fermeture du menu en cliquant sur un lien
 */
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const navMenu = document.querySelector('.nav-menu');
            if (navMenu) {
                navMenu.classList.remove('active');
            }
        });
    });
});

// ============================================
// VALIDATION DES FORMULAIRES
// ============================================

/**
 * Valide un email
 * @param {string} email - Email à valider
 * @returns {boolean} true si valide
 */
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

/**
 * Affiche un message d'erreur
 * @param {string} elementId - ID de l'élément d'erreur
 * @param {string} message - Message d'erreur
 */
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
        setTimeout(() => {
            errorElement.style.display = 'none';
        }, 5000);
    }
}

/**
 * Affiche un message de succès
 * @param {string} message - Message de succès
 */
function showSuccess(message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'success-alert';
    alertDiv.textContent = message;
    alertDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #10b981;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 5000;
        animation: slideDown 0.3s ease;
    `;
    document.body.appendChild(alertDiv);
    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}

// ============================================
// PROTECTION DES PAGES
// ============================================

/**
 * Protège les pages (redirige vers login si pas authentifié)
 */
function protectPage() {
    if (!checkAuth()) {
        redirectToLogin();
    }
}

// Auto-protection des pages dans le dossier pages/
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('/pages/')) {
        protectPage();
    }
});

/**
 * Initialise la page du dashboard
 */
function initDashboard() {
    const user = getCurrentUser();
    const greeting = document.getElementById('userGreeting');
    if (greeting) {
        greeting.textContent = `Bienvenue, ${user.name}!`;
    }
}

// ============================================
// UTILITAIRES
// ============================================

/**
 * Formate une date
 * @param {string} dateString - Date en string
 * @returns {string} Date formatée
 */
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('fr-FR', options);
}

/**
 * Génère un ID unique
 * @returns {string} ID unique
 */
function generateId() {
    return 'ID_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

/**
 * Affiche une notification
 * @param {string} message - Message de notification
 * @param {string} type - Type (success, error, warning, info)
 */
function notify(message, type = 'info') {
    const colors = {
        success: '#10b981',
        error: '#ef4444',
        warning: '#f59e0b',
        info: '#2563eb'
    };

    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: ${colors[type]};
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 5000;
        animation: slideDown 0.3s ease;
    `;
    document.body.appendChild(notification);
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

/**
 * Exporte les données en CSV
 * @param {Array} data - Données à exporter
 * @param {string} filename - Nom du fichier
 */
function exportToCSV(data, filename = 'export.csv') {
    if (data.length === 0) return;

    const headers = Object.keys(data[0]);
    let csv = headers.join(',') + '\n';

    data.forEach(row => {
        const values = headers.map(header => {
            const value = row[header];
            return typeof value === 'string' ? `"${value}"` : value;
        });
        csv += values.join(',') + '\n';
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
}

/**
 * Imprime un élément
 * @param {string} elementId - ID de l'élément à imprimer
 */
function printElement(elementId) {
    const element = document.getElementById(elementId);
    if (!element) return;

    const printWindow = window.open('', '', 'height=600,width=800');
    printWindow.document.write('<html><head><title>Impression</title>');
    printWindow.document.write('<link rel="stylesheet" href="../style.css">');
    printWindow.document.write('</head><body>');
    printWindow.document.write(element.innerHTML);
    printWindow.document.write('</body></html>');
    printWindow.document.close();
    printWindow.print();
}
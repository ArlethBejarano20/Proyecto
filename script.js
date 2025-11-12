// Datos de ejemplo de cafeterías
const cafeteriasData = [
    {
        id: 1,
        name: "Meri Meri Coffe Community",
        category: "mexicana",
        rating: 5,
        location: "San Carlos",
        description: "Comida Mexicana y Cafe",
        image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&h=200&fit=crop",
        isFavorite: false
    },
    {
        id: 2,
        name: "Pakal Coffe Roasters",
        category: "americana",
        rating: 4,
        location: "San Carlos",
        description: "Cafe Artesanal y Postres",
        image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=200&fit=crop",
        isFavorite: false
    },
    {
        id: 3,
        name: "Barracuda Bob's",
        category: "americana",
        rating: 4,
        location: "San Carlos",
        description: "Comida Americana y Cafe",
        image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&h=200&fit=crop",
        isFavorite: false
    },
    {
        id: 4,
        name: "Café Italiano",
        category: "italiana",
        rating: 5,
        location: "San Carlos",
        description: "Cafe Italiano y Pastas",
        image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=200&fit=crop",
        isFavorite: false
    },
    {
        id: 5,
        name: "Sushi & Coffee",
        category: "asiatica",
        rating: 4,
        location: "San Carlos",
        description: "Comida Asiática y Cafe",
        image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&h=200&fit=crop",
        isFavorite: false
    },
    {
        id: 6,
        name: "Sweet Dreams Cafe",
        category: "postres",
        rating: 5,
        location: "San Carlos",
        description: "Postres y Cafe Especial",
        image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=200&fit=crop",
        isFavorite: false
    }
];

// Estado de la aplicación
let currentUser = null;
let filteredCafeterias = [...cafeteriasData];
let currentCategory = 'todos';

// Elementos del DOM
const loginModal = document.getElementById('loginModal');
const registerModal = document.getElementById('registerModal');
const profileModal = document.getElementById('profileModal');
const categoriesModal = document.getElementById('categoriesModal');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const searchInput = document.getElementById('searchInput');
const cafeteriasGrid = document.getElementById('cafeteriasGrid');
const favoritesList = document.getElementById('favoritesList');

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    renderCafeterias();
    checkUserSession();
});

function initializeApp() {
    // Cargar datos del localStorage
    const savedUser = localStorage.getItem('currentUser');
    const savedFavorites = localStorage.getItem('userFavorites');
    
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
    }
    
    if (savedFavorites) {
        const favorites = JSON.parse(savedFavorites);
        // Actualizar el estado de favoritos en las cafeterías
        favorites.forEach(favId => {
            const cafeteria = cafeteriasData.find(c => c.id === favId);
            if (cafeteria) {
                cafeteria.isFavorite = true;
            }
        });
    }
}

function setupEventListeners() {
    // Botones del header
    document.getElementById('profileBtn').addEventListener('click', toggleProfileModal);
    document.getElementById('favoritesBtn').addEventListener('click', showFavorites);
    document.getElementById('categoriesBtn').addEventListener('click', toggleCategoriesModal);
    
    // Modales
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', closeAllModals);
    });
    
    // Formularios
    loginForm.addEventListener('submit', handleLogin);
    registerForm.addEventListener('submit', handleRegister);
    
    // Enlaces de cambio de modal
    document.getElementById('showRegister').addEventListener('click', (e) => {
        e.preventDefault();
        closeAllModals();
        registerModal.style.display = 'block';
    });
    
    document.getElementById('showLogin').addEventListener('click', (e) => {
        e.preventDefault();
        closeAllModals();
        loginModal.style.display = 'block';
    });
    
    // Búsqueda
    searchInput.addEventListener('input', handleSearch);
    
    // Cerrar sesión
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);
    
    // Categorías
    document.querySelectorAll('.category-item').forEach(item => {
        item.addEventListener('click', () => {
            const category = item.dataset.category;
            filterByCategory(category);
            closeAllModals();
        });
    });
    
    // Cerrar modales al hacer clic fuera
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            closeAllModals();
        }
    });
}

function checkUserSession() {
    if (currentUser) {
        updateProfileButton();
    } else {
        // Mostrar modal de login si no hay usuario
        setTimeout(() => {
            loginModal.style.display = 'block';
        }, 500);
    }
}

function updateProfileButton() {
    const profileBtn = document.getElementById('profileBtn');
    if (currentUser) {
        profileBtn.innerHTML = '<i class="fas fa-user-check"></i>';
        profileBtn.title = 'Mi Perfil';
    } else {
        profileBtn.innerHTML = '<i class="fas fa-user"></i>';
        profileBtn.title = 'Iniciar Sesión';
    }
}

function toggleProfileModal() {
    if (currentUser) {
        showProfileModal();
    } else {
        closeAllModals();
        loginModal.style.display = 'block';
    }
}

function showProfileModal() {
    closeAllModals();
    document.getElementById('userName').textContent = currentUser.name;
    document.getElementById('userEmail').textContent = currentUser.email;
    renderFavoritesList();
    profileModal.style.display = 'block';
}

function toggleCategoriesModal() {
    closeAllModals();
    categoriesModal.style.display = 'block';
}

function closeAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.style.display = 'none';
    });
}

function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Simular validación (en una app real, esto sería una llamada al servidor)
    if (email && password) {
        currentUser = {
            name: email.split('@')[0],
            email: email,
            id: Date.now()
        };
        
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateProfileButton();
        closeAllModals();
        
        showNotification('¡Bienvenido! Has iniciado sesión correctamente.', 'success');
    } else {
        showNotification('Por favor, completa todos los campos.', 'error');
    }
}

function handleRegister(e) {
    e.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (password !== confirmPassword) {
        showNotification('Las contraseñas no coinciden.', 'error');
        return;
    }
    
    if (name && email && password) {
        currentUser = {
            name: name,
            email: email,
            id: Date.now()
        };
        
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateProfileButton();
        closeAllModals();
        
        showNotification('¡Cuenta creada exitosamente! Bienvenido a LokaLook.', 'success');
    } else {
        showNotification('Por favor, completa todos los campos.', 'error');
    }
}

function handleLogout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateProfileButton();
    closeAllModals();
    
    // Limpiar favoritos del estado
    cafeteriasData.forEach(cafeteria => {
        cafeteria.isFavorite = false;
    });
    
    showNotification('Has cerrado sesión correctamente.', 'info');
    
    // Mostrar modal de login después de un breve delay
    setTimeout(() => {
        loginModal.style.display = 'block';
    }, 1000);
}

function handleSearch() {
    const searchTerm = searchInput.value.toLowerCase();
    
    filteredCafeterias = cafeteriasData.filter(cafeteria => {
        const matchesSearch = cafeteria.name.toLowerCase().includes(searchTerm) ||
                            cafeteria.description.toLowerCase().includes(searchTerm) ||
                            cafeteria.location.toLowerCase().includes(searchTerm);
        
        const matchesCategory = currentCategory === 'todos' || cafeteria.category === currentCategory;
        
        return matchesSearch && matchesCategory;
    });
    
    renderCafeterias();
}

function filterByCategory(category) {
    currentCategory = category;
    
    // Actualizar UI de categorías
    document.querySelectorAll('.category-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.category === category) {
            item.classList.add('active');
        }
    });
    
    // Filtrar cafeterías
    const searchTerm = searchInput.value.toLowerCase();
    filteredCafeterias = cafeteriasData.filter(cafeteria => {
        const matchesSearch = cafeteria.name.toLowerCase().includes(searchTerm) ||
                            cafeteria.description.toLowerCase().includes(searchTerm) ||
                            cafeteria.location.toLowerCase().includes(searchTerm);
        
        const matchesCategory = category === 'todos' || cafeteria.category === category;
        
        return matchesSearch && matchesCategory;
    });
    
    renderCafeterias();
}

function renderCafeterias() {
    cafeteriasGrid.innerHTML = '';
    
    if (filteredCafeterias.length === 0) {
        cafeteriasGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: #666;">
                <i class="fas fa-search" style="font-size: 48px; margin-bottom: 20px; opacity: 0.5;"></i>
                <h3>No se encontraron cafeterías</h3>
                <p>Intenta con otros términos de búsqueda o selecciona una categoría diferente.</p>
            </div>
        `;
        return;
    }
    
    filteredCafeterias.forEach(cafeteria => {
        const card = createCafeteriaCard(cafeteria);
        cafeteriasGrid.appendChild(card);
    });
}

function createCafeteriaCard(cafeteria) {
    const card = document.createElement('div');
    card.className = 'cafeteria-card';
    card.innerHTML = `
        <div class="card-image">
            <img src="${cafeteria.image}" alt="${cafeteria.name}" onerror="this.style.display='none'">
            <div class="card-actions">
                <button class="card-action-btn ${cafeteria.isFavorite ? 'favorited' : ''}" 
                        onclick="toggleFavorite(${cafeteria.id})" 
                        title="${cafeteria.isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}">
                    <i class="fas fa-heart"></i>
                </button>
                <button class="card-action-btn" onclick="shareCafeteria(${cafeteria.id})" title="Compartir">
                    <i class="fas fa-link"></i>
                </button>
            </div>
        </div>
        <div class="card-content">
            <h3 class="card-title">${cafeteria.name}</h3>
            <div class="card-rating">
                <span class="star">★</span>
                <span class="rating-text">${cafeteria.rating}</span>
                <span class="card-category">${cafeteria.description}</span>
            </div>
            <div class="card-location">
                <i class="fas fa-map-marker-alt location-icon"></i>
                <span>${cafeteria.location}...</span>
            </div>
        </div>
    `;
    
    return card;
}

function toggleFavorite(cafeteriaId) {
    if (!currentUser) {
        showNotification('Debes iniciar sesión para agregar favoritos.', 'error');
        return;
    }
    
    const cafeteria = cafeteriasData.find(c => c.id === cafeteriaId);
    if (cafeteria) {
        cafeteria.isFavorite = !cafeteria.isFavorite;
        
        // Actualizar localStorage
        const favorites = cafeteriasData
            .filter(c => c.isFavorite)
            .map(c => c.id);
        localStorage.setItem('userFavorites', JSON.stringify(favorites));
        
        // Re-renderizar la tarjeta
        renderCafeterias();
        
        // Actualizar lista de favoritos en el perfil si está abierto
        if (profileModal.style.display === 'block') {
            renderFavoritesList();
        }
        
        const message = cafeteria.isFavorite ? 
            'Agregado a favoritos' : 
            'Eliminado de favoritos';
        showNotification(message, 'success');
    }
}

function shareCafeteria(cafeteriaId) {
    const cafeteria = cafeteriasData.find(c => c.id === cafeteriaId);
    if (cafeteria) {
        const shareText = `¡Mira esta cafetería en LokaLook! ${cafeteria.name} - ${cafeteria.description}`;
        
        if (navigator.share) {
            navigator.share({
                title: cafeteria.name,
                text: shareText,
                url: window.location.href
            });
        } else {
            // Fallback: copiar al portapapeles
            navigator.clipboard.writeText(shareText).then(() => {
                showNotification('Enlace copiado al portapapeles', 'success');
            });
        }
    }
}

function showFavorites() {
    if (!currentUser) {
        showNotification('Debes iniciar sesión para ver tus favoritos.', 'error');
        return;
    }
    
    const favorites = cafeteriasData.filter(c => c.isFavorite);
    if (favorites.length === 0) {
        showNotification('No tienes cafeterías favoritas aún.', 'info');
        return;
    }
    
    // Filtrar solo favoritos
    filteredCafeterias = favorites;
    renderCafeterias();
    
    showNotification(`Mostrando ${favorites.length} favorito(s)`, 'info');
}

function renderFavoritesList() {
    const favorites = cafeteriasData.filter(c => c.isFavorite);
    favoritesList.innerHTML = '';
    
    if (favorites.length === 0) {
        favoritesList.innerHTML = `
            <div style="text-align: center; padding: 20px; color: #666;">
                <i class="fas fa-heart" style="font-size: 24px; margin-bottom: 10px; opacity: 0.5;"></i>
                <p>No tienes favoritos aún</p>
            </div>
        `;
        return;
    }
    
    favorites.forEach(cafeteria => {
        const favoriteItem = document.createElement('div');
        favoriteItem.className = 'favorite-item';
        favoriteItem.innerHTML = `
            <i class="fas fa-heart"></i>
            <span>${cafeteria.name}</span>
            <span style="margin-left: auto; color: #666;">★ ${cafeteria.rating}</span>
        `;
        favoritesList.appendChild(favoriteItem);
    });
}

function showNotification(message, type = 'info') {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Estilos para la notificación
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#d4edda' : type === 'error' ? '#f8d7da' : '#d1ecf1'};
        color: ${type === 'success' ? '#155724' : type === 'error' ? '#721c24' : '#0c5460'};
        border: 1px solid ${type === 'success' ? '#c3e6cb' : type === 'error' ? '#f5c6cb' : '#bee5eb'};
        padding: 15px 20px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 10000;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        animation: slideInRight 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Agregar estilos de animación para las notificaciones
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;

document.head.appendChild(style);


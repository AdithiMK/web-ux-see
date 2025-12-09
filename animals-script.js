// Get status from URL
const urlParams = new URLSearchParams(window.location.search);
const currentStatus = urlParams.get('status') || 'critically-endangered';

// DOM elements
const animalsContainer = document.getElementById('animals-container');
const animalDetail = document.getElementById('animal-detail');
const navButtons = document.getElementById('nav-buttons');

// Status order for navigation
const statusOrder = ['critically-endangered', 'endangered', 'vulnerable', 'near-threatened'];

// Display animals based on status
function displayAnimalsByStatus() {
    const filteredAnimals = animals.filter(animal => animal.status === currentStatus);
    
    // Update active nav link
    updateActiveNav();
    
    if (filteredAnimals.length === 0) {
        animalsContainer.innerHTML = `
            <div class="no-results">
                <h2>No animals found for this category</h2>
                <a href="index.html" class="back-button">Return to Home</a>
            </div>
        `;
        return;
    }
    
    // Show animals grid - UPDATED TO UPPERCASE
    const statusDisplay = currentStatus.replace('-', ' ').toUpperCase();
    animalsContainer.innerHTML = `
        <h2 style="text-align: center; margin: 2rem 0; color: #2c3e50;">
            ${statusDisplay} ANIMALS
        </h2>
        <div class="animals-grid">
            ${filteredAnimals.map(animal => `
                <div class="animal-card" onclick="showAnimalDetail(${animal.id})">
                    <img src="${animal.image}" alt="${animal.name}" class="animal-image">
                    <div class="animal-info">
                        <div class="animal-name">${animal.name}</div>
                        <div class="animal-scientific">${animal.scientificName}</div>
                        <span class="animal-status status-${animal.status}">${animal.status.replace('-', ' ').toUpperCase()}</span>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    
    // Show navigation buttons
    showNavigationButtons();
}

// Show animal detail
function showAnimalDetail(animalId) {
    const filteredAnimals = animals.filter(animal => animal.status === currentStatus);
    const animalIndex = filteredAnimals.findIndex(a => a.id === animalId);
    const animal = filteredAnimals[animalIndex];
    
    animalDetail.style.display = 'block';
    animalsContainer.style.display = 'none';
    navButtons.style.display = 'none';
    
    // Check if this is the last animal in the category
    const isLastAnimal = animalIndex === filteredAnimals.length - 1;
    
    animalDetail.innerHTML = `
        <button class="back-button" onclick="showAnimalList()">← Back to List</button>
        
        <div class="detail-header">
            <div class="detail-info">
                <h1 class="detail-name">${animal.name}</h1>
                <div class="detail-scientific">${animal.scientificName}</div>
                <span class="animal-status status-${animal.status}">${animal.status.replace('-', ' ').toUpperCase()}</span>
                <p class="detail-description">${animal.description}</p>
                
                <div class="detail-facts">
                    <div class="fact-item">
                        <div class="fact-label">Population</div>
                        <div class="fact-value">${animal.population}</div>
                    </div>
                    <div class="fact-item">
                        <div class="fact-label">Habitat</div>
                        <div class="fact-value">${animal.habitat}</div>
                    </div>
                    <div class="fact-item">
                        <div class="fact-label">Primary Threats</div>
                        <div class="fact-value">${animal.threats}</div>
                    </div>
                </div>
            </div>
            <img src="${animal.image}" alt="${animal.name}" class="detail-image">
        </div>
        
        ${animal.video ? `
            <div class="video-container">
                <h3>Learn More About ${animal.name}</h3>
                <iframe width="560" height="315" src="${animal.video}" 
                    title="${animal.name} video" frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen>
                </iframe>
            </div>
        ` : ''}
        
        <!-- Simple Next Button -->
        <div style="text-align: center; margin-top: 2rem;">
            ${isLastAnimal ? 
                getNextStatusButton(currentStatus) : 
                `<button class="next-animal-btn" onclick="showAnimalDetail(${filteredAnimals[animalIndex + 1].id})">
                    Next Animal →
                </button>`
            }
        </div>
    `;
}

// Get next status button for last animal in category
function getNextStatusButton(currentStatus) {
    const statusIndex = statusOrder.indexOf(currentStatus);
    const nextStatus = statusOrder[statusIndex + 1];
    
    if (nextStatus) {
        const nextStatusDisplay = nextStatus.replace('-', ' ').toUpperCase();
        return `
            <a href="animals.html?status=${nextStatus}" class="next-animal-btn">
                Next: ${nextStatusDisplay} ANIMALS →
            </a>
        `;
    } else {
        return `
            <a href="info.html" class="next-animal-btn" style="background: linear-gradient(135deg, #9b59b6, #8e44ad);">
                Continue to Conservation & Contact →
            </a>
        `;
    }
}

// Show animal list
function showAnimalList() {
    animalDetail.style.display = 'none';
    animalsContainer.style.display = 'block';
    navButtons.style.display = 'flex';
}

// Show navigation buttons
function showNavigationButtons() {
    const currentIndex = statusOrder.indexOf(currentStatus);
    const prevStatus = statusOrder[currentIndex - 1];
    const nextStatus = statusOrder[currentIndex + 1];
    
    // If we're on the first animal category (critically-endangered), show link to home
    if (currentStatus === 'critically-endangered') {
        navButtons.innerHTML = `
            <a href="index.html" class="nav-btn" style="background: linear-gradient(135deg, #3498db, #2980b9);">
                ← Previous: Home
            </a>
            
            ${nextStatus ? `
                <a href="animals.html?status=${nextStatus}" class="nav-btn">
                    Next: ${nextStatus.replace('-', ' ').toUpperCase()} →
                </a>
            ` : '<div class="nav-btn disabled">Next →</div>'}
        `;
    }
    // If we're on the last animal category (near-threatened), show link to info page
    else if (currentStatus === 'near-threatened') {
        const prevStatusDisplay = prevStatus ? prevStatus.replace('-', ' ').toUpperCase() : '';
        navButtons.innerHTML = `
            ${prevStatus ? `
                <a href="animals.html?status=${prevStatus}" class="nav-btn">
                    ← Previous: ${prevStatusDisplay}
                </a>
            ` : '<div class="nav-btn disabled">← Previous</div>'}
            
            <a href="info.html" class="nav-btn" style="background: linear-gradient(135deg, #9b59b6, #8e44ad);">
                Next: Conservation & Contact →
            </a>
        `;
    }
    // For middle pages (endangered and vulnerable)
    else {
        const prevStatusDisplay = prevStatus ? prevStatus.replace('-', ' ').toUpperCase() : '';
        const nextStatusDisplay = nextStatus ? nextStatus.replace('-', ' ').toUpperCase() : '';
        
        navButtons.innerHTML = `
            ${prevStatus ? `
                <a href="animals.html?status=${prevStatus}" class="nav-btn">
                    ← Previous: ${prevStatusDisplay}
                </a>
            ` : '<div class="nav-btn disabled">← Previous</div>'}
            
            ${nextStatus ? `
                <a href="animals.html?status=${nextStatus}" class="nav-btn">
                    Next: ${nextStatusDisplay} →
                </a>
            ` : '<div class="nav-btn disabled">Next →</div>'}
        `;
    }
}

// Update active navigation
function updateActiveNav() {
    // Remove active class from all nav links
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
    });
    
    // Add active class to current status link
    const activeLink = document.querySelector(`.nav-links a[href*="${currentStatus}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
}

// Initialize page
displayAnimalsByStatus();
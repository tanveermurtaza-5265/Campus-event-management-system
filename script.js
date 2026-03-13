// Initial Data
let campusEvents = [
    { id: 101, name: "Web Dev Workshop", date: "2026-03-20", venue: "Lab 4, IT Block" },
    { id: 102, name: "Cricket Championship", date: "2026-03-25", venue: "UAF Main Ground" }
];

let myRegistrations = [];

// Switch Sections Function
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(sec => {
        sec.classList.remove('active');
    });
    // Remove active class from buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show target section
    document.getElementById(sectionId).classList.add('active');
    // Highlight button
    event.currentTarget.classList.add('active');
}

// Render Events to UI
function renderEvents() {
    const grid = document.getElementById('event-grid');
    grid.innerHTML = '';

    campusEvents.forEach(ev => {
        grid.innerHTML += `
            <div class="card">
                <h3>${ev.name}</h3>
                <p><i class="far fa-calendar-alt"></i> ${new Date(ev.date).toLocaleDateString()}</p>
                <p><i class="fas fa-location-arrow"></i> ${ev.venue}</p>
                <button class="btn-reg" onclick="register(${ev.id})">Register Now</button>
                <button onclick="startNav('${ev.venue}')" style="margin-left:10px; background:none; border:1px solid #ccc; cursor:pointer; padding:8px; border-radius:5px;">Guide Me</button>
            </div>
        `;
    });
}

// Registration Function
function register(id) {
    const found = campusEvents.find(e => e.id === id);
    if(!myRegistrations.includes(found)) {
        myRegistrations.push(found);
        updateTickets();
        alert(`Success! You registered for ${found.name}`);
    } else {
        alert("You are already registered for this event.");
    }
}

// Update Tickets View
function updateTickets() {
    const tGrid = document.getElementById('ticket-grid');
    tGrid.innerHTML = '';
    myRegistrations.forEach(t => {
        tGrid.innerHTML += `
            <div class="card" style="border-left: 6px solid #2ecc71">
                <small>DIGITAL TICKET</small>
                <h3>${t.name}</h3>
                <p>Entry Code: <strong>EV-${t.id}${Math.floor(Math.random()*90)}</strong></p>
                <p>Venue: ${t.venue}</p>
            </div>
        `;
    });
}

// Navigation Logic
function startNav(venue) {
    showSection('navigation');
    const display = document.getElementById('route-text');
    display.innerHTML = `
        <h2 style="color:#2ecc71">Route Optimized!</h2>
        <p>Your Location ➔ Main Corridor ➔ Staircase B ➔ <strong>${venue}</strong></p>
        <p>Walking time: approx. 6 minutes.</p>
    `;
}

// Form Submission (Admin)
document.getElementById('add-event-form').onsubmit = function(e) {
    e.preventDefault();
    const newEv = {
        id: Date.now(),
        name: document.getElementById('ev-name').value,
        date: document.getElementById('ev-date').value,
        venue: document.getElementById('ev-venue').value
    };
    campusEvents.push(newEv);
    renderEvents();
    this.reset();
    showSection('dashboard');
    alert("New Event Published!");
};

// Initial Load
renderEvents();
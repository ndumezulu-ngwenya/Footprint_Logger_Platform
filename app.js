const API_URL = window.location.hostname === 'localhost' ? 'http://localhost:5000/api' : 'https://your-production-backend.com/api';
let activities = JSON.parse(localStorage.getItem('temp_activities')) || [];
let token = localStorage.getItem('token');
let user = JSON.parse(localStorage.getItem('user'));
let myChart;

// DOM Elements
const activityForm = document.getElementById('activity-form');
const activityList = document.getElementById('activity-list');
const totalDisplay = document.getElementById('total-co2');
const insightContent = document.getElementById('insight-content');
const authForm = document.getElementById('auth-form');
const authToggle = document.getElementById('auth-toggle');
const userDisplay = document.getElementById('user-display');
const authLinks = document.getElementById('auth-links');

// --- Initialization ---
window.onload = async () => {
    if (token) {
        updateUserUI();
        await fetchActivities();
    }
    updateUI();
};

// --- Insight Engine Logic ---
function calculateInsights(data) {
    if (data.length === 0) return "Log your first activity to see reduction tips!";

    const categoryTotals = data.reduce((acc, curr) => {
        acc[curr.category] = (acc[curr.category] || 0) + curr.co2Value;
        return acc;
    }, {});

    const highest = Object.keys(categoryTotals).reduce((a, b) => categoryTotals[a] > categoryTotals[b] ? a : b);

    const tips = {
        transport: "🚗 Your transport emissions are high. Consider carpooling, using public transit, or cycling.",
        food: "🥗 Food emissions are significant. Try a 'Meatless Monday' or reducing food waste.",
        energy: "💡 Energy is your main driver. Switch to LED bulbs or unplug devices when not in use."
    };

    return `<strong>Highest Impact: ${highest.toUpperCase()}</strong><br>${tips[highest]}`;
}

// --- UI & Charts ---
function updateUI() {
    // History List
    activityList.innerHTML = activities.slice(0, 5).map(a => `
        <li>
            <span><strong>${a.activityName}</strong> (${a.category})</span>
            <span>${a.co2Value} kg</span>
        </li>
    `).join('');

    // Total
    const total = activities.reduce((sum, a) => sum + a.co2Value, 0);
    totalDisplay.innerText = total.toFixed(2);

    // Insights
    insightContent.innerHTML = calculateInsights(activities);

    // Chart
    renderChart();
}

function renderChart() {
    const ctx = document.getElementById('footprintChart').getContext('2d');
    const categories = ['food', 'transport', 'energy'];
    const data = categories.map(cat => 
        activities.filter(a => a.category === cat).reduce((sum, a) => sum + a.co2Value, 0)
    );

    if (myChart) myChart.destroy();

    myChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: categories.map(c => c.charAt(0).toUpperCase() + c.slice(1)),
            datasets: [{
                label: 'Emissions (kg CO2)',
                data: data,
                backgroundColor: ['#f1c40f', '#3498db', '#e67e22'],
                borderRadius: 5
            }]
        },
        options: { responsive: true, scales: { y: { beginAtZero: true } } }
    });
}

// --- Activity Handling ---
activityForm.onsubmit = async (e) => {
    e.preventDefault();
    const newActivity = {
        activityName: document.getElementById('activityName').value,
        category: document.getElementById('category').value,
        co2Value: parseFloat(document.getElementById('co2Value').value)
    };

    if (token) {
        try {
            const res = await fetch(`${API_URL}/activities`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                body: JSON.stringify(newActivity)
            });
            const saved = await res.json();
            activities.unshift(saved);
        } catch (err) { console.error("Sync failed", err); }
    } else {
        activities.unshift(newActivity);
        localStorage.setItem('temp_activities', JSON.stringify(activities));
    }

    activityForm.reset();
    updateUI();
};

// --- Auth Logic ---
let isRegistering = false;
authToggle.onclick = () => {
    isRegistering = !isRegistering;
    document.getElementById('auth-title').innerText = isRegistering ? 'Register' : 'Login';
    document.getElementById('reg-username').classList.toggle('hidden');
    authToggle.innerText = isRegistering ? 'Have an account? Login' : "Don't have an account? Register";
};

document.getElementById('show-login').onclick = () => document.getElementById('auth-section').classList.remove('hidden');

authForm.onsubmit = async (e) => {
    e.preventDefault();
    const endpoint = isRegistering ? '/auth/register' : '/auth/login';
    const body = {
        email: document.getElementById('auth-email').value,
        password: document.getElementById('auth-password').value,
    };
    if (isRegistering) body.username = document.getElementById('reg-username').value;

    try {
        const res = await fetch(API_URL + endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });
        const data = await res.json();
        
        if (data.token) {
            token = data.token;
            user = data;
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(data));
            updateUserUI();
            document.getElementById('auth-section').classList.add('hidden');
            await fetchActivities();
            updateUI();
        } else {
            alert(data.message || 'Auth failed');
        }
    } catch (err) { alert("Server error"); }
};

function updateUserUI() {
    document.getElementById('show-login').classList.add('hidden');
    document.getElementById('show-register').classList.add('hidden');
    userDisplay.classList.remove('hidden');
    document.getElementById('username').innerText = user.username;
}

async function fetchActivities() {
    try {
        const res = await fetch(`${API_URL}/activities`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        activities = await res.json();
    } catch (err) { console.error(err); }
}

document.getElementById('logout-btn').onclick = () => {
    localStorage.clear();
    location.reload();
};
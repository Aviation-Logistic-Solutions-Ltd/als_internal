function greetingFor(hour) {
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
}

function updateDashboard() {
    const now = new Date();
    document.getElementById('greeting').textContent = greetingFor(now.getHours());
    document.getElementById('time').textContent = now.toLocaleString('en-IE', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
    });
}

updateDashboard();
setInterval(updateDashboard, 30000);

document.getElementById('year').textContent = new Date().getFullYear();

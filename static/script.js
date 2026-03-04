// Initialize Glide
new Glide('.glide', {
  type: 'carousel',
  autoplay: 3000
}).mount();

// Initialize AOS
AOS.init({
  duration: 1000
});

// Chart.js
const ctx = document.getElementById('travelChart').getContext('2d');

new Chart(ctx, {
  type: 'bar',
  data: {
    labels: ['Paris', 'Tokyo', 'New York', 'Rome'],
    datasets: [{
      label: 'Bookings (Thousands)',
      data: [18, 22, 15, 12],
      backgroundColor: [
        '#3282b8',
        '#0f4c75',
        '#bbe1fa',
        '#1b262c'
      ]
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: false }
    }
  }
});

// Leaflet Map
const map = L.map('map').setView([48.8566, 2.3522], 3);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

L.marker([48.8566, 2.3522]).addTo(map).bindPopup("Paris");
L.marker([35.6762, 139.6503]).addTo(map).bindPopup("Tokyo");
L.marker([40.7128, -74.0060]).addTo(map).bindPopup("New York");
L.marker([41.9028, 12.4964]).addTo(map).bindPopup("Rome");
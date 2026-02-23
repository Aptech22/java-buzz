// Leaflet Map
var map = L.map('map').setView([24.8607, 67.0011], 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
}).addTo(map);

L.marker([24.8607, 67.0011]).addTo(map)
    .bindPopup("Java Buzz Coffee Shop")
    .openPopup();

// Load Blogs from JSON
fetch('blogs.json')
.then(response => response.json())
.then(data => {
    const container = document.getElementById('blog-container');
    data.forEach(blog => {
        container.innerHTML += `
            <div class="blog-post">
                <h3>${blog.title}</h3>
                <p>${blog.content}</p>
                <small>${blog.date}</small>
            </div>
        `;
    });
});

// Order Form Alert
document.getElementById("orderForm").addEventListener("submit", function(e){
    e.preventDefault();
    alert("Thank you! Your order has been placed.");
});
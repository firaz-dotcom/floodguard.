@import "tailwindcss";
/* Custom FloodGuard Malaysia Base & Leaflet Compatibility Styles */
html,
body,
#root {
min-height: 100%;
}
/* Ensure Leaflet map controls and popups stack cleanly below sticky headers/modals */
.leaflet-container {
font-family: inherit;
z-index: 1;
}
.leaflet-popup-content-wrapper {
border-radius: 12px;
box-shadow: 0 10px 25px -5px rgba(20, 43, 69, 0.2);
}
.custom-fg-marker {
background: transparent;
border: none;
}

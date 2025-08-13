maplibregl.accessToken = mapToken;

var map = new maplibregl.Map({
    container: "map", // id of HTML container element
    style: `https://api.maptiler.com/maps/streets-v2/style.json?key=${mapToken}`,
    center: listing.geometry.coordinates, // starting position [lng, lat]
    zoom: 9 // starting zoom
});



const marker = new maplibregl.Marker({ color: "red"})
  .setLngLat(listing.geometry.coordinates)  
  .setPopup(
        new maplibregl.Popup({ offset: 25 })
            .setHTML(`<h4>${listing.title}</h4><p>Exact Location will be provided after booking</p>`)
    )
  .addTo(map);
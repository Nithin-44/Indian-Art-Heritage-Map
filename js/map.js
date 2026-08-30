const mapElement = document.getElementById("india-map");
const locationInfo = document.getElementById("location-info");
const locationCards = document.getElementById("location-cards");

let artMap;

function initializeMap() {

    if (!mapElement || !locationInfo || !locationCards) {
        return;
    }

    artMap = L.map("india-map").setView([22.5, 79.0], 5);


    L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            attribution:
                '&copy; OpenStreetMap contributors',
            maxZoom: 18
        }
    ).addTo(artMap);


    createMarkers();
    createLocationCards();
}

function createMarkers() {

    locations.forEach(location => {

        const marker = L.marker(
            location.coordinates
        ).addTo(artMap);


        marker.bindTooltip(
            location.name,
            {
                direction: "top",
                offset: [0, -10]
            }
        );


        marker.on("click", () => {
            showLocation(location.id);
            marker.openTooltip();
        });
    });
}

function createLocationCards() {

    locations.forEach(location => {

        const card = document.createElement("article");

        card.className = "location-card";
        card.dataset.id = location.id;

        card.innerHTML = `
            <div class="location-card-image">
                <img
                    src="${location.image}"
                    alt="${location.name} - ${location.artStyle}"
                    loading="lazy"
                >
            </div>

            <div class="location-card-content">

                <span class="location-region">
                    ${location.region}
                </span>

                <h3>${location.name}</h3>

                <p class="location-state">
                    ${location.state}
                </p>

                <p>
                    ${location.description}
                </p>

                <button
                    class="explore-location"
                    data-id="${location.id}"
                >
                    Explore Location →
                </button>

            </div>
        `;

        locationCards.appendChild(card);
    });


    document
        .querySelectorAll(".explore-location")
        .forEach(button => {

            button.addEventListener("click", () => {

                const locationId = button.dataset.id;

                showLocation(locationId);

                document
                    .getElementById("location-info")
                    .scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                    });
            });
        });
}

function showLocation(locationId) {

    const location = locations.find(
        item => item.id === locationId
    );

    if (!location) {
        return;
    }


    locationInfo.innerHTML = `
        <div class="location-detail">

            <div class="detail-image">
                <img
                    src="${location.image}"
                    alt="${location.name}"
                >
            </div>

            <div class="detail-content">

                <span class="detail-region">
                    ${location.region}
                </span>

                <h2>${location.name}</h2>

                <p class="detail-state">
                    ${location.state}
                </p>

                <span class="detail-art-style">
                    ${location.artStyle}
                </span>

                <p class="detail-description">
                    ${location.description}
                </p>

                <div class="historical-context">

                    <h3>Historical Context</h3>

                    <p>
                        ${location.historicalContext}
                    </p>

                </div>

                <div class="artwork-info">

                    <div>
                        <span>IMPORTANT ARTWORK</span>
                        <strong>
                            ${location.famousArtwork}
                        </strong>
                    </div>

                    <div>
                        <span>ARTISTS</span>
                        <strong>
                            ${location.artists}
                        </strong>
                    </div>

                </div>

            </div>

        </div>
    `;


    document
        .querySelectorAll(".location-card")
        .forEach(card => {
            card.classList.remove("active");
        });


    const selectedCard = document.querySelector(
        `.location-card[data-id="${locationId}"]`
    );


    if (selectedCard) {
        selectedCard.classList.add("active");
    }


    artMap.setView(
        location.coordinates,
        8,
        {
            animate: true
        }
    );
}

initializeMap();
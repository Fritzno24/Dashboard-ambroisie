// ================ DEFINITION DES STYLES ===========
// Application d'un style pour la pédologie
const getStylePedologie = function (feature) {
    const pedo = feature.get('classe');

    // Dictionnaire des couleurs par type de sol
    const colorMap = {
        'Eau': '#0a19ebff', // Etendu d'eau
        'Alluvions': '#9e689eff', //Alluvions non classifiées à texture variable
        'Loam': '#d4c521', // loam
        'Loam argileux': '#ad49d1', // Loam argileux
        'Loam rocheux': '#49c891', // Loam rocheux
        'Loam sableux': '#8ef36d', // Loam sableux
        'Loam sableux fin': '#d67a8b', // loam sableux fin
        'Loam sableux graveleux': '#5a9253ff', // Loam sableux graveleux
        'Loam sableux schisteux': '#a8a663ff', // Loam sableux schisteux
        'Marécage': '#c6c6f8ff', // Marécage
        'Sable fin': '#c7ad9aff',  // Sable fin
        'Terrain Ascot': '#4795d4ff', // Terrain Ascot
        'Terrain Berkshire': '#90abc9ff', // Terrain Berkshire
    };
    const fillColor = colorMap[pedo] || '#FFFFFF'; // couleur par défaut si code inconnu
    return new ol.style.Style({
        fill: new ol.style.Fill({
            color: fillColor
        }),
    });
};
// Application d'un style pour l'affectation des sols
const getStyleAffectation = function (feature) {
    const pedo = feature.get('CLASSE');

    // Dictionnaire des couleurs par type
    const colorMap = {
        'CV': '#77b685ff', // Centre-ville
        'CSR': '#adc96dff', // Commerciale et de service régional
        'GPEP': '#47335fff', // Grand parc et espace public
        'I': '#74c5e6ff', // Industrielle
        'M': '#49c891', // Mixte (multifonctionnelle)
        'PI': '#83917eff', // Publique et institutionnelle
        'PU': '#7bc0a3ff', // Publique utilitaire
        'RFD': '#e5e90bff', // Résidentielle – Faible densité
        'RFOD': '#817d08ff', // Résidentielle – Forte densité
        'RMD': '#a6c023ff', // Résidentielle – Moyenne densité
        'RV': '#48558dff',  // Résidentielle de villégiature
    };
    const fillColor = colorMap[pedo] || '#da0b0bff'; // couleur par défaut si code inconnu
    return new ol.style.Style({
        fill: new ol.style.Fill({
            color: fillColor
        }),
        stroke: new ol.style.Stroke({
            color: 'black'
        })
    });
};
// ============== BASEMAP LAYERS =================

// OpenStreetMap Standard
const OSMStandard = new ol.layer.Tile({
    source: new ol.source.XYZ({
        url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
    }),
    title: 'osm',
    visible: true
});
// Google Maps - Vue satellite
const SatLayer = new ol.layer.Tile({
    source: new ol.source.XYZ({
        url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}',
        maxZoom: 10
    }),
    title: 'satellite',
    visible: false
});
// Google Maps - Vue "Streets"
const TopoLayer = new ol.layer.Tile({
    source: new ol.source.XYZ({
        url: 'https://server.arcgisonline.com/arcgis/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}'
    }),
    title: 'topo',
    visible: false
});

// Fond de carte sombre de Google Map
const MapLayer = new ol.layer.Tile({
    source: new ol.source.XYZ({
        url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',
        maxZoom: 10
    }),
    title: 'map',
    visible: false
});

//=============== VECTOR LAYERS ================
// Couche des tracés
const tracks = new ol.layer.Vector({
    source: new ol.source.Vector({
        url: 'data/trajets_24_25.geojson',
        format: new ol.format.GeoJSON()
    }),
    style: new ol.style.Style({
        stroke: new ol.style.Stroke({
            color: '#ff7f00',
            width: 1.5
        })
    }),
    title: 'trajets',
    visible: true
});
// Couche du réseau routier
const routes = new ol.layer.Vector({
    source: new ol.source.Vector({
        url: 'data/Reseau_routier.geojson',
        format: new ol.format.GeoJSON()
    }),
    style: new ol.style.Style({
        stroke: new ol.style.Stroke({
            color: [96, 81, 68],
            width: 1
        })
    }),
    title: 'routes',
    visible: true
});

// Couche des classes pédologiques
const pedologie = new ol.layer.Vector({
    source: new ol.source.Vector({
        url: 'data/pedologie.geojson',
        format: new ol.format.GeoJSON()
    }),
    style: function (feature) {
        return getStylePedologie(feature)
    },
    title: 'pedologie',
    visible: true
});

// Couche des classes d'affectation des sols
const affectation = new ol.layer.Vector({
    source: new ol.source.Vector({
        url: 'data/Affectation_sol.geojson',
        format: new ol.format.GeoJSON()
    }),
    style: function (feature) {
        return getStyleAffectation(feature)
    },
    title: 'affectation',
    visible: true
});

// Couche des arrondissements de Sherbrooke avec étiquettes
const arrondissement = new ol.layer.Vector({
    source: new ol.source.Vector({
        url: 'data/arrondissement_sherbrooke.geojson',
        format: new ol.format.GeoJSON()
    }),
    style: function (feature) {
        return new ol.style.Style({
            fill: new ol.style.Fill({
                color: [250, 250, 250, 0]
            }),
            stroke: new ol.style.Stroke({
                color: 'black',
                width: 2,
                lineCap: 'round'
            }),
            text: new ol.style.Text({
                text: feature.get('NOM'), // <-- le champ contenant le nom dans le fichier GeoJSON
                font: 'italic bold 14px Calibri,sans-serif',
                fill: new ol.style.Fill({ color: '#000' }),
                stroke: new ol.style.Stroke({ color: '#fff', width: 2 }),
                overflow: true, // affichage du texte même si partiellement hors géométrie
            })
        });
    },
    title: 'arrondissement',
    visible: true
});
// Couche des secteurs de Sherbrooke avec étiquettes
const secteur = new ol.layer.Vector({
    source: new ol.source.Vector({
        url: 'data/Secteur.geojson',
        format: new ol.format.GeoJSON()
    }),
    style: function (feature) {
        return new ol.style.Style({
            fill: new ol.style.Fill({
                color: [250, 250, 250, 0]
            }),
            stroke: new ol.style.Stroke({
                color: 'black',
                width: 2,
                lineCap: 'round'
            }),
            text: new ol.style.Text({
                text: feature.get('NOM'), // <-- le champ contenant le nom dans le fichier GeoJSON
                font: 'italic bold 14px Calibri,sans-serif',
                fill: new ol.style.Fill({ color: '#000' }),
                stroke: new ol.style.Stroke({ color: '#fff', width: 2 }),
                overflow: true, // affichage du texte même si partiellement hors géométrie
            })
        });
    },
    title: 'secteur',
    visible: true
});
// ========= Chargement direct des données d'ambroisie depuis iNaturalist =========
const baseUrl = 'https://api.inaturalist.org/v1/observations';
const taxonId = 53587; // Ambroisie
const placeId = 199762; // Sherbrooke ou région
const perPage = 200; // 200 max par iNaturalist
const maxPages = 90; // Pour récupérer jusqu'à 18000 observations

// Variable pour stocker la couche ambroisie après chargement
let ambroisieLayer = null;

(async () => {
    const allFeatures = [];
    let totalFetched = 0;

    for (let page = 1; page <= maxPages; page++) {
        const url = `${baseUrl}?taxon_id=${taxonId}&place_id=${placeId}&per_page=${perPage}&page=${page}&d1=2024-01-01`;
        console.log(`Chargement page ${page}...`);

        try {
            const response = await fetch(url);
            const data = await response.json();

            if (!data.results || data.results.length === 0) {
                console.log(`Plus de résultats à la page ${page}`);
                break;
            }

            console.log(`Page ${page}: ${data.results.length} résultats reçus`);

            const pageFeatures = data.results
                .filter(obs => obs.geojson && obs.geojson.coordinates && obs.geojson.coordinates.length === 2)
                .map(obs => {
                    // iNaturalist renvoie les coordonnées en [longitude, latitude]
                    const coords = ol.proj.fromLonLat(obs.geojson.coordinates);
                    const feature = new ol.Feature({
                        geometry: new ol.geom.Point(coords),
                        name: obs.species_guess || 'Ambroisie',
                        date: obs.observed_on,
                        imageUrl: obs.photos?.[0]?.url?.replace('square', 'medium') || null,
                        url: obs.uri || '#'
                    });
                    return feature;
                });

            console.log(`Page ${page}: ${pageFeatures.length} features créées`);
            allFeatures.push(...pageFeatures);
            totalFetched += pageFeatures.length;

            // Si on a reçu moins que perPage, c'est la dernière page
            if (data.results.length < perPage) {
                console.log(`Dernière page atteinte (${page})`);
                break;
            }
        } catch (error) {
            console.error(`Erreur à la page ${page} :`, error);
        }
    }

    console.log(`Total des observations récupérées : ${totalFetched}`);

    // Créer la couche ambroisie
    ambroisieLayer = new ol.layer.Vector({
        source: new ol.source.Vector({ features: allFeatures }),
        style: new ol.style.Style({
            image: new ol.style.Circle({
                radius: 4,
                fill: new ol.style.Fill({ color: 'green' }),
                stroke: new ol.style.Stroke({ color: 'black', width: 1 })
            })
        }),
        title: 'ambroisie',
        visible: true
    });

    // Ajout à la carte (dans le groupe vectoriel)
    vectorLayerGroup.getLayers().push(ambroisieLayer);
    console.log('Couche ambroisie ajoutée à la carte');

    // Gestion du popup
    let popupOverlay = null; // Pour pouvoir fermer le popup plus tard

    // Gestion du clic sur la couche ambroisie
    map.on('singleclick', function (evt) {
        let featureFound = false;
        map.forEachFeatureAtPixel(evt.pixel, function (feature, layer) {
            if (layer === ambroisieLayer) {
                featureFound = true;
                const name = feature.get('name');
                const date = feature.get('date');
                const imageUrl = feature.get('imageUrl');
                const url = feature.get('url');

                let content = `<div class="popup-content"><strong>Espèce:</strong> ${name}<br><strong>Date:</strong> <em>${date || 'inconnue'}</em>`;
                if (imageUrl) {
                    content += `<br><a href="${url}" target="_blank"><img src="${imageUrl}" alt="photo" style="width:150px;margin-top:5px;border-radius:5px;"></a>`;
                }
                content += '</div>';

                // Créer ou mettre à jour l'overlay
                if (!popupOverlay) {
                    const popupElement = document.createElement('div');
                    popupElement.className = 'ol-popup';
                    popupOverlay = new ol.Overlay({
                        element: popupElement,
                        positioning: 'bottom-center',
                        stopEvent: true,
                        offset: [0, -20]
                    });
                    map.addOverlay(popupOverlay);
                }
                popupOverlay.getElement().innerHTML = content;
                popupOverlay.setPosition(evt.coordinate);
            }
        });

        // Si aucun feature trouvé, fermer le popup
        if (!featureFound && popupOverlay) {
            popupOverlay.setPosition(undefined);
        }
    });

    // Survol : curseur change
    map.on('pointermove', function (evt) {
        const hit = map.hasFeatureAtPixel(evt.pixel);
        map.getTargetElement().style.cursor = hit ? 'pointer' : '';
    });

})();


// ========= Groupes de couches =========

// Groupe des fonds de carte
const baseLayerGroup = new ol.layer.Group({
    title: 'Fonds de carte',
    layers: [OSMStandard, SatLayer, TopoLayer, MapLayer]
});

// Groupe des couches vectorielles
const vectorLayerGroup = new ol.layer.Group({
    title: 'Couches vectorielles',
    layers: [pedologie, affectation, arrondissement,secteur, routes, tracks]
});

// ========= Initialisation de la carte =========
const map = new ol.Map({
    target: 'map',
    layers: [baseLayerGroup, vectorLayerGroup],
    view: new ol.View({
        center: ol.proj.fromLonLat([-71.99, 45.40]),
        zoom: 11.3
    })
});

// =======LISTE DES CONTROLS ==================
// Add scale control
var scaleLine = new ol.control.ScaleLine({
    target: document.getElementById('scale-container'),
    units: 'metric'
});
// Controle de position de la sourie
var mousePosition = new ol.control.MousePosition({
    coordinateFormat: ol.coordinate.createStringXY(5),
    target: document.getElementById('mouse-position'),
    projection: 'EPSG:4326'
});
map.addControl(scaleLine)
map.addControl(mousePosition)

// =========== GESTION DES PANNEAUX LATERAUX =================

// ======== Fonctions pour gérer le panneau latéral ======
const panel = document.getElementById('side-panel');
const panelTitle = document.getElementById('side-panel-title');
const panelContent = document.getElementById('side-panel-content');
const panelClose = document.getElementById('side-panel-close');

function openPanel(title, contentHTML) {
    panelTitle.textContent = title;
    panelContent.innerHTML = contentHTML;
    panel.classList.add('active');
}

panelClose.addEventListener('click', () => {
    panel.classList.remove('active');
});

// ============ INTERACTION AVEC LES BOUTONS =============
document.getElementById('couches').addEventListener('click', () => {
    openPanel('COUCHES', `
            <div class="accordion" id="accordionExample">
            <!-- Premier accordéon -->
            <div class="accordion-item">
                <h2 class="accordion-header" id="headingOne">
                    <button class="accordion-button" type="button" data-bs-toggle="collapse"
                        data-bs-target="#couche" aria-expanded="true" aria-controls="couche">
                        <strong>Liste des couches</strong>
                    </button>
                </h2>
                <div id="couche" class="accordion-collapse collapse show" aria-labelledby="headingOne"
                    data-bs-parent="#accordionExample">
                    <div class="accordion-body">

                        <!-- trajets -->
                        <div class="layer-item">
                            <div class="form-name">
                                <input class="form-check-input" type="checkbox" name="vectorLayerCheckboxButton"
                                    value="trajets" id="layerTrajets" checked>
                                <label class="form-check-label" for="layerTrajets">Trajets</label>
                            </div>
                            
                            <div class="layer-btn-box">
                                <div class="layer-button-box" data-bs-toggle="modal"
                                    data-bs-target="#metadataLayer1">
                                    <i class="fa-solid fa-circle-info"></i>
                                </div>
                            </div>
                        </div>
                        
                        <!-- routes -->
                        <div class="layer-item">
                            <div class="form-check">
                                <input class="form-check-input" type="checkbox" name="vectorLayerCheckboxButton"
                                    value="routes" id="layerRoutes" checked>
                                <label class="form-check-label" for="layerRoutes">Routes</label>
                            </div>

                            <div class="layer-btn-box">
                                <div class="layer-button-box" data-bs-toggle="modal" data-bs-target="#metadataLayer2">
                                <i class="fa-solid fa-circle-info"></i>
                                </div>
                            </div>
                        </div>

                        <!-- ambroisie -->
                        <div class="layer-item">
                            <div class="form-check">
                                <input class="form-check-input" type="checkbox" name="vectorLayerCheckboxButton"
                                    value="ambroisie" id="layerAmbroisie" checked>
                                <label class="form-check-label" for="layerAmbroisie">Ambroisie</label>
                            </div>

                            <div class="layer-btn-box">
                                <div class="layer-button-box" data-bs-toggle="modal" data-bs-target="#metadataLayer3">
                                <i class="fa-solid fa-circle-info"></i>
                                </div>
                            </div>
                        </div>

                        <!-- pedologie -->
                        <div class="layer-item">
                            <div class="form-check">
                                <input class="form-check-input" type="checkbox" name="vectorLayerCheckboxButton"
                                    value="pedologie" id="layerPedologie" checked>
                                <label class="form-check-label" for="layerPedologie">Types de sol</label>
                            </div>

                            <div class="layer-btn-box">
                                <div class="layer-button-box" data-bs-toggle="modal" data-bs-target="#metadataLayer4">
                                <i class="fa-solid fa-circle-info"></i>
                                </div>
                            </div>
                        </div>

                        <!-- affectation -->
                        <div class="layer-item">
                            <div class="form-check">
                                <input class="form-check-input" type="checkbox" name="vectorLayerCheckboxButton"
                                    value="affectation" id="layerAffectation" checked>
                                <label class="form-check-label" for="layerAffectation">Affectation des sols</label>
                            </div>

                            <div class="layer-btn-box">
                                <div class="layer-button-box" data-bs-toggle="modal" data-bs-target="#metadataLayer5">
                                <i class="fa-solid fa-circle-info"></i>
                                </div>
                            </div>
                        </div>

                        <!-- arrondissement -->
                        <div class="layer-item">
                            <div class="form-check">
                                <input class="form-check-input" type="checkbox" name="vectorLayerCheckboxButton"
                                    value="arrondissement" id="layerArrondissement" checked>
                                <label class="form-check-label" for="layerArrondissement">Arrondissements</label>
                            </div>

                            <div class="layer-btn-box">
                                <div class="layer-button-box" data-bs-toggle="modal" data-bs-target="#metadataLayer6">
                                <i class="fa-solid fa-circle-info"></i>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
            <!--Deuxième accordéon-->
            <div class="accordion-item">
                        <h2 class="accordion-header" id="headingThree">
                            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                                data-bs-target="#legende" aria-expanded="false" aria-controls="legende">
                                <strong>Légende</strong>
                            </button>
                        </h2>
                        <div id="legende" class="accordion-collapse collapse" aria-labelledby="headingThree"
                            data-bs-parent="#accordionExample">

                            <div class="accordion-body">
                                <div
                                    style="background:radial-gradient( #f07807ff 60%); width:30px; height:3px; display:inline-block; border-radius:0%;">
                                </div> Trajets 
                            </div>

                            <div class="accordion-body">
                                <div
                                    style="background:radial-gradient( #5f5144ff 60%); width:30px; height:3px; display:inline-block; border-radius:0%;">
                                </div> Routes 
                            </div>

                            <div class="accordion-body">
                                <div
                                    style="background:radial-gradient(circle, #417406ff 60%); width:10px; height:10px; display:inline-block; border-radius:100%;">
                                </div> Ambroisie
                            </div>

                            <div class="accordion-body">
                                <div
                                    style="background:radial-gradient(circle, white 50%, transparent 25%, transparent 50%, #0c0b0bff 60%); width:20px; height:20px; display:inline-block; border-radius:100%;">
                                </div> Limites des arrondissements
                            </div>

                            <div class="accordion-body">
                                <strong>Types de sol</strong><br><br>
                                    <div style="background:#0a19ebff;width:20px;height:20px;display:inline-block;">
                                    </div> Eau <br>
                                    <div style="background:#9e689eff;width:20px;height:20px;display:inline-block;">
                                    </div> Alluvions non classifiées à texture variable <br>
                                    <div style="background:#d4c521;width:20px;height:20px;display:inline-block;">
                                    </div> Loam <br>
                                    <div style="background:#ad49d1;width:20px;height:20px;display:inline-block;">
                                    </div> Loam argileux <br>
                                    <div style="background:#49c891;width:20px;height:20px;display:inline-block;">
                                    </div> Loam rocheux <br>
                                    <div style="background:#8ef36d;width:20px;height:20px;display:inline-block;">
                                    </div> Loam sableux <br>
                                    <div style="background:#d67a8b;width:20px;height:20px;display:inline-block;">
                                    </div> Loam sableux fin <br>
                                    <div style="background:#5a9253ff;width:20px;height:20px;display:inline-block;">
                                    </div> Loam sableux graveleux <br>
                                    <div style="background:#a8a663ff;width:20px;height:20px;display:inline-block;">
                                    </div> Loam sableux schisteux<br>
                                    <div style="background:#c6c6f8ff;width:20px;height:20px;display:inline-block;">
                                    </div> Marécage argileux<br>
                                    <div style="background:#c7ad9aff;width:20px;height:20px;display:inline-block;">
                                    </div> Sable fin<br>
                                    <div style="background:#4795d4ff;width:20px;height:20px;display:inline-block;">
                                    </div> Terrain Ascot<br>
                                    <div style="background:#90abc9ff;width:20px;height:20px;display:inline-block;">
                                    </div> Terrain Berkshire
                            </div>

                            <div class="accordion-body">
                                <strong>Affectation des sols</strong><br><br>
                                    <div style="background:#77b685ff;width:20px;height:20px;display:inline-block;">
                                    </div> Centre-ville <br>
                                    <div style="background:#adc96dff;width:20px;height:20px;display:inline-block;">
                                    </div> Commerciale et de service régional <br>
                                    <div style="background:#47335fff;width:20px;height:20px;display:inline-block;">
                                    </div> Grand parc et espace public <br>
                                    <div style="background:#74c5e6ff;width:20px;height:20px;display:inline-block;">
                                    </div> Industrielle <br>
                                    <div style="background:#49c891;width:20px;height:20px;display:inline-block;">
                                    </div> Mixte (multifonctionnelle) <br>
                                    <div style="background:#83917eff;width:20px;height:20px;display:inline-block;">
                                    </div> Publique et institutionnelle <br>
                                    <div style="background:#7bc0a3ff;width:20px;height:20px;display:inline-block;">
                                    </div> Publique utilitaire <br>
                                    <div style="background:#e5e90bff;width:20px;height:20px;display:inline-block;">
                                    </div> Résidentielle-faible densité <br>
                                    <div style="background:#817d08ff;width:20px;height:20px;display:inline-block;">
                                    </div> Résidentielle-forte densité<br>
                                    <div style="background:#a6c023ff;width:20px;height:20px;display:inline-block;">
                                    </div> Résidentielle-moyenne densité<br>
                                    <div style="background:#48558dff;width:20px;height:20px;display:inline-block;">
                                    </div> Résidentielle de villégiature<br>
                                    
                            </div>
                        </div>
        </div>
    `);

    // Réinitialisation des modales dynamiques
    document.querySelectorAll('.modal').forEach(modalEl => {
        new bootstrap.Modal(modalEl);
    });

    // Affichage et masquage
    // Ecouteurs après l'insertion dynamique
    const vectorLayerElements = document.querySelectorAll('input[name=vectorLayerCheckboxButton]');
    for (let checkbox of vectorLayerElements) {
        checkbox.addEventListener('change', function () {
            const layerValue = this.value;
            vectorLayerGroup.getLayers().forEach(layer => {
                if (layer.get('title') === layerValue) {
                    layer.setVisible(this.checked);
                }
            });
        });
    }
});

// ============= Zoom par différents secteurs ===========
// Coordonnées centrales de chaque secteur
const secteursCoords = {
    "Extent initial": {
        center: ol.proj.fromLonLat([-71.99, 45.40]),
        zoom: 11.3
    },
    "Brompton": {
        center: ol.proj.fromLonLat([-71.961158, 45.477735]),
        zoom: 14
    },
    "Deauville": {
        center: ol.proj.fromLonLat([-72.041642, 45.342195]),
        zoom: 14
    },
    "Fleurimont": {
        center: ol.proj.fromLonLat([-71.870097, 45.406375]),
        zoom: 13
    },
    "Jacques-Cartier": {
        center: ol.proj.fromLonLat([-71.938314, 45.403816]),
        zoom: 14
    },
    "Lennoxville": {
        center: ol.proj.fromLonLat([-71.856559, 45.366306]),
        zoom: 14
    },
    "Mont-Bellevue": {
        center: ol.proj.fromLonLat([-71.894238, 45.399552]),
        zoom: 14
    },
    "Rock-Forest": {
        center: ol.proj.fromLonLat([-71.994635, 45.367730]),
        zoom: 14
    },
    "Saint-Élie": {
        center: ol.proj.fromLonLat([-72.010004, 45.394999]),
        zoom: 14
    }
};

document.getElementById('zoom').addEventListener('click', () => {
    let html = `<p style = "font-size: 15px; font-weight: bold;">Cliquez pour afficher les détails par secteur :</p><ul class="list-group">`;

    for (const [secteur, { center, zoom }] of Object.entries(secteursCoords)) {
        html += `<li class="list-group-item list-group-item-action zoom-secteur" data-secteur="${secteur}" style="cursor:pointer; font-size: 15px;">
                    <i class="fa-solid fa-location-dot"></i> ${secteur}
                </li>`;
    }

    html += `</ul>`;

    openPanel('ZOOM PAR SECTEUR', html);

    document.querySelectorAll('.zoom-secteur').forEach(item => {
        item.addEventListener('click', function () {
            const secteur = this.getAttribute('data-secteur');
            const { center, zoom } = secteursCoords[secteur];

            map.getView().setCenter(center);
            map.getView().setZoom(zoom);
        });
    });
});

// Affichage des fonds de carte
document.getElementById('basemap').addEventListener('click', () => {
    openPanel('FOND DE CARTE', `<p><strong>Choisissez un fond de carte.</strong></p>
          <div id="basemap-options" class="mt-3">
              <div class="row g-3">
                  <div class="col-6">
                      <div class="basemap-option" data-basemap="osm">
                          <div class="basemap-thumbnail"><img src="images/osm_thumbnail.JPG"></div>
                          <div class="basemap-label">OpenStreetMap</div>
                      </div>
                  </div>
                  <div class="col-6">
                      <div class="basemap-option" data-basemap="satellite">
                          <div class="basemap-thumbnail"><img src="images/satlayer_thumbnail.JPG"></div>
                          <div class="basemap-label">Satellite</div>
                      </div>
                  </div>
                  <div class="col-6">
                      <div class="basemap-option" data-basemap="topo">
                          <div class="basemap-thumbnail"><img src="images/topo_thumbnail.JPG"></div>
                          <div class="basemap-label">Topographie</div>
                      </div>
                  </div>
                  <div class="col-6">
                      <div class="basemap-option" data-basemap="map">
                          <div class="basemap-thumbnail"><img src="images/map_thumbnail.JPG"></div>
                          <div class="basemap-label">Google Street</div>
                      </div>
                  </div>
              </div>
          </div>`);
});
// ============== changement de fond de carte =================
// Écoute les clics sur chaque vignette
document.addEventListener('click', function (e) {
    const option = e.target.closest('.basemap-option');
    if (!option) return; // Si on ne clique pas sur une option, rien ne se passe
    const selectedBasemap = option.getAttribute('data-basemap');
    // Active uniquement la couche correspondante
    baseLayerGroup.getLayers().forEach(function (layer) {
        const title = layer.get('title');
        layer.setVisible(title === selectedBasemap);
    });
    // (Optionnel) Ajoute une classe active pour surligner la vignette sélectionnée
    document.querySelectorAll('.basemap-option').forEach(opt => opt.classList.remove('active'));
    option.classList.add('active');
});
// ============= Affichage des informations sur le projet =================
document.getElementById('info').addEventListener('click', () => {
    openPanel('INFORMATIONS', '<h5 class="mb-4">Tableau de bord d\'analyse de l\'ambroisie à Sherbrooke</h5>' +
        '<p class="p-info1">Ce tableau de bord vous permet d\'explorer et d\'analyser les données de l\'ambroisie (Ambrosia artemisiifolia) au niveau du territoire de la ville de Sherbrooke.</p>' +
        '<p class="p-info1">Il présente divers outils permettant l\'interaction avec les données et la présentation des indicateurs. C\'est un outil important pour des prises de décisions dans le cadre des interventions pour l\'éradications de cette plantes allergène.</p>' +
        '<div class="mt-4 pt-3 border-top">' +
        '<p class="p-info2">Informations de contact: </p>' +
        '<ul> <li> Fritzno Louis: <a href="fritzno.louis@usherbrooke.ca">fritzno.louis@usherbrooke.ca</a> </li> Michaël Germain: <a href="mickael.germain@usherbrooke.ca">mickael.germain@usherbrooke.ca </a> </li> Yacine Bouroubi: <a href="yacine.bouroubi@usherbrooke.ca">yacine.bouroubi@usherbrooke.ca </a> </li> Nicolas Balard: <a href="nicolas.balard@usherbrooke.ca">nicolas.balard@usherbrooke.ca </a></ul>' +
        '<p class="text-muted small mt-3">Version 1.1 – Janvier 2026</p>' +
        '</div>');
});

//======================== TABLEAU DE BORD ========================
document.getElementById('dashboard').addEventListener('click', () => {
    openPanel('TABLEAU DE BORD', `
        <div class="container py-2">
            <ul class="nav nav-tabs" id="dashboardTabs" role="tablist">
                <li class="nav-item" role="presentation">
                    <button class="nav-link active" id="sol-tab" data-bs-toggle="tab" data-bs-target="#sol" type="button" role="tab">Sol et occupation</button>
                </li>
                <li class="nav-item" role="presentation">
                    <button class="nav-link" id="autour-tab" data-bs-toggle="tab" data-bs-target="#autour" type="button" role="tab">Autour de moi</button>
                </li>
                <li class="nav-item" role="presentation">
                    <button class="nav-link" id="evolution-tab" data-bs-toggle="tab" data-bs-target="#evolution" type="button" role="tab">Évolution</button>
                </li>
            </ul>
            <div class="tab-content pt-3" id="dashboardTabsContent">
                
                <div class="tab-pane fade show active" id="sol" role="tabpanel">
                    <label>Type de graphique :</label>
                    <select id="graphTypeSol" class="form-select mb-2">
                        <option value="sol">Par type de sol</option>
                        <option value="affectation">Par affectation des sols</option>
                        <option value="repartition">Répartition par arrondissement</option>
                    </select>
                    <div id="graphSolContainer" style="width:100%; height:500px;"></div>
                </div>

                <div class="tab-pane fade" id="autour" role="tabpanel">
                    <p style="font-size: 15px;"><strong>Recherchez une adresse ou cliquez sur la carte.</strong></p>
                    <div class="input-group mb-2">
                        <input id="dashboardAddressInput" class="form-control" type="text" placeholder="Entrez une adresse...">
                        <ul id="dashboardSuggestionsList" class="list-group position-absolute"></ul>
                        <button id="dashboardResetBtn" class="btn btn-primary" title="Réinitialiser la carte"><i class="fa-solid fa-rotate"></i></button>
                    </div>
                    <button id="dashboardLocateBtn" class="btn btn-outline-secondary mb-2"> Me localiser</button>
                    <button id="dashboardClickMapBtn" class="btn btn-outline-secondary mb-2"> Choisir sur la carte</button>
                    <label for="dashboardDistanceRange">Afficher les résultats dans un rayon de <span id="dashboardDistanceLabel">400</span> m</label>
                    <input type="range" id="dashboardDistanceRange" min="100" max="1000" value="400" class="form-range">
                    
                    <div style="text-align: center; margin-top: 30px;">
                        <div id="dashboardAmbroisieGauge" style="width: 320px; height: 320px; margin: auto;">
                        </div>
                    </div>
                </div>

                <div class="tab-pane fade" id="evolution" role="tabpanel">
                    <label for="yearSelect">Sélectionner une année :</label>
                    <select id="yearSelect" class="form-select mb-3"></select>
                    
                    <div id="monthlyEvolutionChart" style="width:100%; height:300px;"></div>
                    <hr>
                    <div id="yearlyEvolutionChart" style="width:100%; height:350px;"></div>
                </div>
            </div>
        </div>
    `);

    // Initialisation différée et intelligente
    setTimeout(() => {
        // 1. Initialiser les dropdowns immédiatement
        populateYearDropdown();
        
        // 2. Charger uniquement l'onglet actif au démarrage (Sol)
        renderSelectedSolChart();

        // 3. Listeners pour changement de type de sol
        document.getElementById('graphTypeSol').addEventListener('change', renderSelectedSolChart);
        
        // 4. Listeners pour l'année
        document.getElementById('yearSelect').addEventListener('change', generateAmbroisieMonthlyChart);

        // 5. GESTION DES ONGLETS (Lazy Loading pour la performance)
        const tabEl = document.getElementById('dashboardTabs');
        tabEl.addEventListener('shown.bs.tab', function (event) {
            const targetId = event.target.getAttribute('data-bs-target');
            
            if (targetId === '#autour') {
                // Initialisation de la fonctionnalité "Autour de moi" dans le tableau de bord
                initDashboardAutourDeMoiTab();
            } 
            else if (targetId === '#evolution') {
                const containerYearly = document.getElementById('yearlyEvolutionChart');
                if (containerYearly && !containerYearly.getAttribute('_init')) {
                    generateAmbroisieMonthlyChart(); // Pour l'année sélectionnée par défaut
                    generateAmbroisieYearlyChart();
                    containerYearly.setAttribute('_init', 'true');
                }
            }
        });

    }, 300);
});

/* ============================================================
   OUTILS GÉNÉRAUX
============================================================ */

function getVectorLayerByTitle(title) {
    return vectorLayerGroup.getLayers().getArray()
        .find(l => l.get('title') === title);
}

function prepareChartDom(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return null;

    // Si une instance existe déjà, on la redimensionne simplement au lieu de la détruire
    const existingInstance = echarts.getInstanceByDom(container);
    if (existingInstance) {
        existingInstance.resize();
        return existingInstance;
    }

    const chartDiv = document.createElement('div');
    chartDiv.style.width = '100%';
    chartDiv.style.height = '100%';
    container.innerHTML = ''; 
    container.appendChild(chartDiv);

    return echarts.init(chartDiv);
}

function renderBarChart(chart, dataObj, titleText, color = '#1605b1ff') {
    const entries = Object.entries(dataObj)
        .map(([k, v]) => ({ name: k, value: v }))
        .sort((a, b) => b.value - a.value);

    chart.setOption({
        title: { text: titleText, left: 'center', top: 5 },
        tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
        grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
        xAxis: { type: 'value' },
        yAxis: { 
            type: 'category', 
            data: entries.map(e => e.name), 
            inverse: true,
            axisLabel: { 
                interval: 0, 
                width: 150,
                overflow: 'truncate'
            }
        },
        series: [{
            type: 'bar',
            data: entries.map(e => e.value),
            label: { show: true, position: 'right' },
            itemStyle: { color }
        }]
    }, true);
}

/* ============================================================
   GRAPHIQUES – SOL & OCCUPATION (Optimisé)
============================================================ */

function generateAmbroisieBySolChart() {
    const ambroisieLayer = getVectorLayerByTitle('ambroisie');
    const pedologieLayer = getVectorLayerByTitle('pedologie');
    if (!ambroisieLayer || !pedologieLayer) return;

    const ambroisieFeatures = ambroisieLayer.getSource().getFeatures();
    const pedologieFeatures = pedologieLayer.getSource().getFeatures();
    const counts = {};

    // Boucle optimisée
    for (let i = 0; i < ambroisieFeatures.length; i++) {
        const coord = ambroisieFeatures[i].getGeometry().getCoordinates();
        for (let j = 0; j < pedologieFeatures.length; j++) {
            if (pedologieFeatures[j].getGeometry().intersectsCoordinate(coord)) {
                const classe = pedologieFeatures[j].get('classe') || 'Non classé';
                counts[classe] = (counts[classe] || 0) + 1;
                break;
            }
        }
    }

    const chart = prepareChartDom('graphSolContainer');
    renderBarChart(chart, counts, 'Observations par type de sol');
}

function generateAmbroisieByAffectationChart() {
    const ambroisieLayer = getVectorLayerByTitle('ambroisie');
    const affectationLayer = getVectorLayerByTitle('affectation');
    if (!ambroisieLayer || !affectationLayer) return;

    const ambroisieFeatures = ambroisieLayer.getSource().getFeatures();
    const affectationFeatures = affectationLayer.getSource().getFeatures();
    const counts = {};

    for (let i = 0; i < ambroisieFeatures.length; i++) {
        const coord = ambroisieFeatures[i].getGeometry().getCoordinates();
        for (let j = 0; j < affectationFeatures.length; j++) {
            if (affectationFeatures[j].getGeometry().intersectsCoordinate(coord)) {
                const type = affectationFeatures[j].get('TYPE') || 'Non classé';
                counts[type] = (counts[type] || 0) + 1;
                break;
            }
        }
    }

    const chart = prepareChartDom('graphSolContainer');
    renderBarChart(chart, counts, 'Observations par affectation des sols', '#4CAF50');
}

/* ============================================================
   GRAPHIQUE – RÉPARTITION PAR ARRONDISSEMENT (PIE)
============================================================ */

function generateAmbroisieByArrondissementChart() {
    const ambroisieLayer = getVectorLayerByTitle('ambroisie');
    const arrondissementsLayer = getVectorLayerByTitle('arrondissement');
    if (!ambroisieLayer || !arrondissementsLayer) return;

    const ambroisieFeatures = ambroisieLayer.getSource().getFeatures();
    const arrFeatures = arrondissementsLayer.getSource().getFeatures();
    const counts = {};

    // Boucle optimisée
    for (let i = 0; i < ambroisieFeatures.length; i++) {
        const coord = ambroisieFeatures[i].getGeometry().getCoordinates();
        for (let j = 0; j < arrFeatures.length; j++) {
            if (arrFeatures[j].getGeometry().intersectsCoordinate(coord)) {
                const nom = arrFeatures[j].get('NOM') || 'Inconnu';
                counts[nom] = (counts[nom] || 0) + 1;
                break;
            }
        }
    }

    const chart = prepareChartDom('graphSolContainer');
    chart.setOption({
        title: {
            text: "Observations par arrondissement",
            left: 'center',
            top: 10,
            textStyle: { fontSize: 16 }
        },
        tooltip: {
            trigger: 'item',
            formatter: '{b}<br/>Nombre : {c} ({d}%)'
        },
        legend: {
            orient: 'horizontal',
            bottom: 0,
            left: 'center'
        },
        series: [{
            type: 'pie',
            radius: ['35%', '80%'], 
            center: ['50%', '50%'],
            avoidLabelOverlap: true,
            label: { show: false },
            emphasis: {
                label: { show: true, fontSize: 16, fontWeight: 'bold' }
            },
            data: Object.entries(counts).map(([name, value]) => ({ name, value }))
        }]
    });
}

/* ============================================================
   GRAPHIQUES – ÉVOLUTION TEMPORELLE
============================================================ */

function populateYearDropdown() {
    const ambroisie = getVectorLayerByTitle('ambroisie');
    if (!ambroisie) return;

    const years = new Set();
    ambroisie.getSource().getFeatures().forEach(f => {
        const dateVal = f.get('date');
        if(dateVal) {
            const y = new Date(dateVal).getFullYear();
            if (!isNaN(y)) years.add(y);
        }
    });

    const select = document.getElementById('yearSelect');
    const currentVal = select.value; 
    select.innerHTML = '';
    
    [...years].sort((a, b) => b - a).forEach(y => {
        select.innerHTML += `<option value="${y}">${y}</option>`;
    });

    if (currentVal && years.has(parseInt(currentVal))) {
        select.value = currentVal;
    } else if (years.size > 0) {
        select.value = [...years][0];
    }
}

function generateAmbroisieMonthlyChart() {
    const yearSelect = document.getElementById('yearSelect');
    if (!yearSelect) return;
    
    const year = parseInt(yearSelect.value);
    const ambroisie = getVectorLayerByTitle('ambroisie');
    if (!ambroisie || isNaN(year)) return;

    const counts = Array(12).fill(0);
    ambroisie.getSource().getFeatures().forEach(f => {
        const dateVal = f.get('date');
        if(dateVal){
            const d = new Date(dateVal);
            if (d.getFullYear() === year) counts[d.getMonth()]++;
        }
    });

    const chart = prepareChartDom('monthlyEvolutionChart');
    if (!chart) return;
    
    chart.setOption({
        title: { text: `Observations mensuelles – ${year}`, left: 'center' },
        tooltip: { trigger: 'axis' },
        grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
        xAxis: {
            type: 'category',
            data: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc']
        },
        yAxis: { type: 'value' },
        series: [{
            type: 'line',
            smooth: true,
            data: counts,
            areaStyle: { opacity: 0.2 },
            label: { show: true }
        }]
    });
}

function generateAmbroisieYearlyChart() {
    const ambroisie = getVectorLayerByTitle('ambroisie');
    if (!ambroisie) return;

    const counts = {};
    ambroisie.getSource().getFeatures().forEach(f => {
        const dateVal = f.get('date');
        if(dateVal) {
            const y = new Date(dateVal).getFullYear();
            if (!isNaN(y)) counts[y] = (counts[y] || 0) + 1;
        }
    });

    const years = Object.keys(counts).sort();
    const chart = prepareChartDom('yearlyEvolutionChart');
    if (!chart) return;

    chart.setOption({
        title: { text: 'Évolution annuelle des observations', left: 'center' },
        tooltip: { trigger: 'axis' },
        grid: { left: '3%', right: '4%', bottom: '10%', top: '15%', containLabel: true },
        xAxis: { type: 'category', data: years },
        yAxis: { type: 'value' },
        series: [{
            type: 'line',
            smooth: true,
            data: years.map(y => counts[y]),
            label: { show: true, position: 'top' },
            lineStyle: { width: 4, color: '#d9534f' },
            symbolSize: 8
        }]
    });
}

/* ============================================================
   SWITCH SOL / AFFECTATION / RÉPARTITION
============================================================ */

function renderSelectedSolChart() {
    const select = document.getElementById('graphTypeSol');
    if(!select) return;
    
    const type = select.value;
    if (type === 'sol') {
        generateAmbroisieBySolChart();
    } else if (type === 'affectation') {
        generateAmbroisieByAffectationChart();
    } else if (type === 'repartition') {
        generateAmbroisieByArrondissementChart();
    }
}

/* ============================================================
   FONCTIONNALITÉ "AUTOUR DE MOI" 
============================================================ */

// Variables globales pour "Autour de moi"
let locationLayer = null;
let mapClickListener = null;

function initDashboardAutourDeMoiTab() {
    const distanceRange = document.getElementById('dashboardDistanceRange');
    const distanceLabel = document.getElementById('dashboardDistanceLabel');
    const addressInput = document.getElementById('dashboardAddressInput');
    const suggestionsList = document.getElementById('dashboardSuggestionsList');
    const resetBtn = document.getElementById('dashboardResetBtn');
    const locateBtn = document.getElementById('dashboardLocateBtn');
    const clickMapBtn = document.getElementById('dashboardClickMapBtn');
    
    if (!distanceRange || !distanceLabel || !addressInput || !resetBtn || !locateBtn || !clickMapBtn) {
        console.error('Un élément du panneau "Autour de moi" est introuvable');
        return;
    }
    
    // Créer la liste de suggestions si elle n'existe pas
    if (!suggestionsList) {
        const newSuggestionsList = document.createElement('ul');
        newSuggestionsList.id = 'dashboardSuggestionsList';
        newSuggestionsList.className = 'list-group position-absolute';
        newSuggestionsList.style.zIndex = '1000';
        newSuggestionsList.style.width = '100%';
        addressInput.parentNode.appendChild(newSuggestionsList);
    }
    
    distanceRange.addEventListener('input', (e) => {
        distanceLabel.textContent = e.target.value;
        updateBuffer();
    });
    
    // Lancer la recherche dès 3 caractères
    addressInput.addEventListener('input', () => {
        const address = addressInput.value;
        const suggestionsListEl = document.getElementById('dashboardSuggestionsList');
        
        if (address.length < 3) {
            if (suggestionsListEl) suggestionsListEl.innerHTML = '';
            return;
        }

        const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(address)}&format=json&addressdetails=1&limit=5`;
        fetch(url)
            .then(res => res.json())
            .then(data => {
                if (!suggestionsListEl) return;
                suggestionsListEl.innerHTML = '';

                if (data.length === 0) {
                    const li = document.createElement('li');
                    li.className = 'list-group-item';
                    li.textContent = 'Aucune adresse trouvée';
                    suggestionsListEl.appendChild(li);
                    return;
                }

                data.forEach(place => {
                    const li = document.createElement('li');
                    li.className = 'list-group-item list-group-item-action';
                    li.textContent = place.display_name;
                    li.style.cursor = 'pointer';

                    li.addEventListener('click', () => {
                        const lon = parseFloat(place.lon);
                        const lat = parseFloat(place.lat);
                        const coords = ol.proj.fromLonLat([lon, lat]);

                        addressInput.value = place.display_name;
                        suggestionsListEl.innerHTML = '';
                        handleSelectedLocation(coords);
                    });

                    suggestionsListEl.appendChild(li);
                });
            })
            .catch(error => {
                console.error('Erreur lors de la recherche d\'adresse:', error);
            });
    });

    // réinitialisation des informations
    resetBtn.addEventListener('click', () => {
        addressInput.value = '';
        
        if (locationLayer) {
            locationLayer.getSource().clear();
        }
        
        if (map && map.getView()) {
            map.getView().setCenter(ol.proj.fromLonLat([-71.99, 45.4]));
            map.getView().setZoom(11.3);
        }
        
        // Effacer la jauge
        const gaugeContainer = document.getElementById('dashboardAmbroisieGauge');
        if (gaugeContainer) {
            gaugeContainer.innerHTML = '';
        }
    });

    clickMapBtn.addEventListener('click', () => {
        enableClickToSelect();
    });

    locateBtn.addEventListener('click', () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    const coords = ol.proj.fromLonLat([pos.coords.longitude, pos.coords.latitude]);
                    handleSelectedLocation(coords);
                },
                (error) => {
                    console.error('Erreur de géolocalisation:', error);
                    alert('Impossible de vous localiser. Vérifiez que la géolocalisation est activée.');
                }
            );
        } else {
            alert('La géolocalisation n\'est pas supportée par votre navigateur.');
        }
    });
}

// Gestion de clic sur la carte
function enableClickToSelect() {
    if (!map) return;
    
    map.getTargetElement().style.cursor = 'crosshair';
    if (mapClickListener) {
        map.un('click', mapClickListener);
    }

    mapClickListener = function (evt) {
        const coords = evt.coordinate;
        handleSelectedLocation(coords);
        map.getTargetElement().style.cursor = '';
        map.un('click', mapClickListener);
    };

    map.on('click', mapClickListener);
}

// Création de cercle buffer autour du point
function handleSelectedLocation(coords) {
    const distanceRange = document.getElementById('dashboardDistanceRange');
    if (!distanceRange) return;
    
    const radiusMeters = parseFloat(distanceRange.value);

    const circle = ol.geom.Polygon.fromCircle(new ol.geom.Circle(coords, radiusMeters), 64);
    const feature = new ol.Feature({ geometry: circle });

    if (!locationLayer) {
        locationLayer = new ol.layer.Vector({
            source: new ol.source.Vector(),
            style: new ol.style.Style({
                stroke: new ol.style.Stroke({ color: 'blue', width: 2 }),
                fill: new ol.style.Fill({ color: '#0000ff1a' }),
            })
        });
        map.addLayer(locationLayer);
    }

    locationLayer.getSource().clear();
    locationLayer.getSource().addFeature(feature);

    map.getView().fit(circle.getExtent(), { duration: 1000, padding: [500, 500, 500, 500] });

    // Affichage du nombre d'ambroisie dans un jauge de ECharts
    let ambroisieLayer = getVectorLayerByTitle('ambroisie');
    let ambroisieCount = 0;

    if (ambroisieLayer) {
        let features = ambroisieLayer.getSource().getFeatures();
        features.forEach(f => {
            const geom = f.getGeometry();
            if (geom) {
                const closestPoint = geom.getClosestPoint(coords);
                if (circle.intersectsCoordinate(closestPoint)) {
                    ambroisieCount++;
                }
            }
        });
    }

    const gaugeContainer = document.getElementById('dashboardAmbroisieGauge');
    if (!gaugeContainer) return;
    
    // Nettoyer le conteneur avant de créer un nouveau graphique
    gaugeContainer.innerHTML = '';
    const gaugeDiv = document.createElement('div');
    gaugeDiv.style.width = '100%';
    gaugeDiv.style.height = '100%';
    gaugeContainer.appendChild(gaugeDiv);
    
    const gaugeChart = echarts.init(gaugeDiv);

    const gaugeOption = {
        series: [
            {
                type: 'gauge',
                startAngle: 200,
                endAngle: -20,
                min: 0,
                max: 1000,
                splitNumber: 10,
                axisLine: {
                    lineStyle: {
                        width: 15,
                        color: [
                            [0.3, '#5cb85c'],
                            [0.7, '#f0ad4e'],
                            [1, '#d9534f']
                        ]
                    }
                },
                axisTick: {
                    show: false
                },
                splitLine: {
                    length: 8,
                    lineStyle: {
                        color: '#999',
                        width: 2
                    }
                },
                axisLabel: {
                    distance: 20,
                    color: '#070606ff',
                    fontSize: 9
                },
                pointer: {
                    icon: 'path://M0 -20 L4 0 L0 20 L-4 0 Z',
                    length: '60%',
                    width: 8,
                    itemStyle: {
                        color: '#3b6df0'
                    }
                },
                anchor: {
                    show: true,
                    showAbove: true,
                    size: 10,
                    itemStyle: {
                        borderWidth: 2,
                        borderColor: '#3b6df0',
                        color: '#fff'
                    }
                },
                title: {
                    show: true,
                    offsetCenter: [0, '35%'],
                    fontSize: 14,
                    color: '#0a0a0aff'
                },
                detail: {
                    valueAnimation: true,
                    fontSize: 36,
                    fontWeight: 'bold',
                    offsetCenter: [0, '60%'],
                    formatter: '{value}'
                },
                data: [
                    {
                        value: ambroisieCount,
                        name: 'Total'
                    }
                ]
            }
        ]
    };

    gaugeChart.setOption(gaugeOption);
}

// Mise à jour du buffer si on change la distance
function updateBuffer() {
    if (locationLayer && locationLayer.getSource().getFeatures().length > 0) {
        const feature = locationLayer.getSource().getFeatures()[0];
        const geometry = feature.getGeometry();
        if (geometry && geometry.getCenter) {
            const point = geometry.getCenter();
            handleSelectedLocation(point);
        }
    }
}
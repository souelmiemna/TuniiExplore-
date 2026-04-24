const discoverBtn = document.getElementById("discoverBtn");
const themeBtn = document.getElementById("themeBtn");
const message = document.getElementById("message");
const gallerySection = document.getElementById("gallerySection");
const galleryGrid = document.getElementById("galleryGrid");
const regionSection = document.getElementById("regionSection");
const regionTitle = document.getElementById("regionTitle");
const regionDescription = document.getElementById("regionDescription");
const regionGallery = document.getElementById("regionGallery");
const regionVideo = document.getElementById("regionVideo");
const budgetForm = document.getElementById("budgetForm");
const stayDaysInput = document.getElementById("stayDays");
const startDateInput = document.getElementById("startDate");
const endDateInput = document.getElementById("endDate");
const currencySelect = document.getElementById("currencySelect");
const budgetResult = document.getElementById("budgetResult");
const stayList = document.getElementById("stayList");

const places = [
    {
        title: "Sidi Bou Said",
        description: "Picturesque cliffside town famous for its blue-and-white architecture, charming streets, and seaside cafes.",
        image: "https://media.tacdn.com/media/attractions-splice-spp-674x446/12/5f/d9/53.jpg",
        gallery: [
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQ8qmOM0oBmx9KtbBJopmTzGxON_4XIb0p3g&s",
            "https://olovetunisia.com/cdn/shop/articles/sidi_bous_said_tunisia_1600x.jpg?v=1665796742",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7Y3ApRtXKethIv3AKIAZa7v0dtSmtryat7Q&s"
        ],
        video: "videos/Sidi Bou Said – The Blue Paradise.mp4",
        dailyBudget: 180,
        stays: [
            { name: "Dar Said", type: "Hotel", distance: "0.5 km du centre", description: "Maison de charme elegante ideale pour un sejour calme a pied du coeur du village.", bookingUrl: "https://tn.tunisiebooking.com/detail_hotel_496/" },
            { name: "Dar El Marsa", type: "Hotel", distance: "2.6 km du centre", description: "Hotel chic en bord de mer, tres pratique pour loger pres de Sidi Bou Said.", bookingUrl: "https://tn.tunisiebooking.com/detail_hotel_460/" },
            { name: "Airbnb Sidi Cliff House", type: "Airbnb", distance: "0.7 km du centre", description: "Appartement lumineux avec terrasse proche des cafes et du port." }
        ]
    },
    {
        title: "Carthage",
        description: "Legendary city of antiquity, where Phoenician and Roman history meets stunning coastal views.",
        image: "https://www.worldhistory.org/img/c/p/1200x627/5178.jpg",
        gallery: [
            "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/30/03/10/a8/caption.jpg?w=1200&h=-1&s=1",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Bardo_Museum_-_Carthage_room.jpg/1280px-Bardo_Museum_-_Carthage_room.jpg",
            "https://media.istockphoto.com/id/519890767/fr/photo/villa-romaine-de-carthage-tunisie.jpg?s=612x612&w=0&k=20&c=viwdzRKARVktqBPS9KeztG4el0oBcXh44m-BU919OV0="
        ],
        video: "videos/Carthage_Ancient_Power.mp4",
        dailyBudget: 170,
        stays: [
            { name: "Dar El Marsa", type: "Hotel", distance: "2.4 km du centre", description: "Option confortable en bord de mer a courte distance en voiture de Carthage.", bookingUrl: "https://tn.tunisiebooking.com/detail_hotel_460/" },
            { name: "Dar Said", type: "Hotel", distance: "4.2 km du centre", description: "Belle adresse proche de Carthage et de l'ambiance de Sidi Bou Said.", bookingUrl: "https://tn.tunisiebooking.com/detail_hotel_496/" },
            { name: "Airbnb Carthage Garden Loft", type: "Airbnb", distance: "1.3 km du centre", description: "Loft moderne avec patio, pratique pour visiter les ruines et les plages." }
        ]
    },
    {
        title: "Tozeur",
        description: "Adventure awaits in Tunisia’s sun-kissed south, from golden deserts to serene oases, where tradition and nature enchant every step.",
        image: "https://villa-romana-monastir.com/wp-content/uploads/2019/01/desert-tunisien-1024x565.jpg",
        gallery: [
            "https://i.pinimg.com/736x/9d/a8/82/9da8820f2191ef36fa427a43f8051fab.jpg",
            "https://i.pinimg.com/236x/33/4b/05/334b05efa0f29047613057d3c6b604a8.jpg",
            "https://thumbs.dreamstime.com/b/medieval-tozeur-oasis-city-southwest-tunisia-392996304.jpg"
        ],
        video: "videos/Tozeur.mp4",
        dailyBudget: 220,
        stays: [
            { name: "The Mora Sahara Tozeur", type: "Hotel", distance: "4.8 km du centre", description: "Resort haut de gamme vers le desert, parfait pour une experience oasis et excursions.", bookingUrl: "https://tn.tunisiebooking.com/detail_hotel_780/" },
            { name: "Ras El Ain Hotel", type: "Hotel", distance: "1.2 km du centre", description: "Hebergement connu proche de la palmeraie et du coeur de Tozeur.", bookingUrl: "https://tn.tunisiebooking.com/detail_hotel_227/" },
            { name: "Airbnb Palm Oasis Studio", type: "Airbnb", distance: "0.9 km du centre", description: "Studio simple et chaleureux, pratique pour explorer la medina et les jardins." }
        ]
    },
    {
        title: "Dougga",
        description: "Step back in time among grand Roman ruins, where every stone whispers stories of emperors, temples, and ancient life.",
        image: "https://www.impressivetunisia.com/wp-content/uploads/2022/03/dougga-panoramique-1.jpg",
        gallery: [
            "https://wildyness.com/uploads/0000/145/2024/03/05/view-from-temple-in-ruins-of-dougga.png",
            "https://www.impressivetunisia.com/wp-content/uploads/2023/01/1-Testour-histoire-et-culture-1.jpg",
            "https://www.ticad8.tn/images/ticad/tunisia/discover/heritage/dougga.jpg"
        ],
        video: "videos/Dougga.mp4",
        dailyBudget: 140,
        stays: [
            { name: "Dar Ismail Nour El Ain", type: "Hotel", distance: "7.5 km du centre", description: "Base confortable dans la zone voisine pour visiter le site antique de Dougga." },
            { name: "Maison d'hotes Testour", type: "Hotel", distance: "10 km du centre", description: "Petite maison d'hotes traditionnelle pratique pour une escapade culturelle." },
            { name: "Airbnb Countryside Retreat", type: "Airbnb", distance: "8.2 km du centre", description: "Logement au calme dans la campagne, ideal pour un sejour detente autour des ruines." }
        ]
    },
    {
        title: "Bizerte",
        description: "Tunisia’s northern gem, known for its scenic port, charming old town, and beautiful Mediterranean coastline perfect for sightseeing and seaside adventures..",
        image: "https://feimatravel.com/wp-content/uploads/2024/01/WhatsApp-Image-2024-01-18-at-17.41.12-e1706260942824.jpeg",
        gallery: [
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ94TYnlnSzpVpihCmSif-WLcHdBtFDg365rw&s",
            "https://i.pinimg.com/236x/5e/aa/a9/5eaaa91b45c4939176edb4bd60ef04f4.jpg",
            "https://carthagemagazine.com/wp-content/uploads/2025/12/Bizerte.jpg"
        ],
        video: "https://www.youtube.com/embed/FQf2JMdV0dQ",
        dailyBudget: 165,
        stays: [
            { name: "Hotel Nour Congress & Resort", type: "Hotel", distance: "1.6 km du centre", description: "Hotel spacieux proche du port et des principaux quartiers de Bizerte.", bookingUrl: "https://tn.tunisiebooking.com/detail_hotel_519/" },
            { name: "Bizerta Resort", type: "Hotel", distance: "2 km du centre", description: "Adresse en bord de mer avec acces facile au centre-ville.", bookingUrl: "https://tn.tunisiebooking.com/detail_hotel_513/" },
            { name: "Airbnb Vieux Port Apartment", type: "Airbnb", distance: "0.4 km du centre", description: "Appartement central a quelques minutes a pied du vieux port et des cafes." }
        ]
    },
    {
        title: "Sousse",
        description: "A vibrant coastal city, famous for its historic medina, golden beaches, and lively marina, offering a mix of culture, relaxation, and entertainment.",
        image: "https://inlingua-schools.tn/assets/images/sousse.jpg",
        gallery: [
            "https://www.infotunisie.com/wp-content/uploads/2017/08/sousse.jpg",
            "https://img-4.linternaute.com/zSU3xcwXVCxhGQmQ5qkgPCoBDmQ=/1500x/smart/16b8b4f5ec594900bc1c0c342053d1e5/ccmcms-linternaute/16441077.jpg",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTd-X7rjLHBCtc20-DdvZkr7hjuvT1qhsqAg&s"
        ],
        video: "https://www.youtube.com/embed/3q8mU4l5sG0",
        dailyBudget: 190,
        stays: [
            { name: "Sousse Pearl Marriott Resort & Spa", type: "Hotel", distance: "1.4 km du centre", description: "Hotel moderne bien situe pour combiner plage, marina et centre.", bookingUrl: "https://tn.tunisiebooking.com/detail_hotel_495/" },
            { name: "Movenpick Resort & Marine Spa", type: "Hotel", distance: "2.1 km du centre", description: "Resort confortable sur le front de mer avec acces rapide aux attractions.", bookingUrl: "https://tn.tunisiebooking.com/detail_hotel_250/" },
            { name: "Airbnb Medina Balcony Flat", type: "Airbnb", distance: "0.6 km du centre", description: "Appartement proche de la medina avec balcon et ambiance locale." }
        ]
    },
    {
        title: "Mahdia",
        description: "A coastal jewel of golden sands and historic charm, where ancient medinas meet the gentle rhythm of the Mediterranean waves.",
        image: "https://lepetitjournal.com/sites/default/files/2020-07/MAHDIA.jpg",
        gallery: [
            "https://www.leconomistemaghrebin.com/wp-content/uploads/2025/08/Que-visiter-a-mahdia-1-860x573.jpg",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXw58JLuEHJIHrHp2xKbjjaQkyanIQLWql_A&s",
            "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2d/79/44/0a/caption.jpg?w=1200&h=-1&s=1"
        ],
        video: "https://www.youtube.com/embed/xq2P8Q2nT0k",
        dailyBudget: 175,
        stays: [
            { name: "Iberostar Selection Royal El Mansour", type: "Hotel", distance: "2.3 km du centre", description: "Grand hotel balneaire avec acces facile a la medina et aux plages.", bookingUrl: "https://tn.tunisiebooking.com/detail_hotel_221/" },
            { name: "Mahdia Palace Thalasso", type: "Hotel", distance: "3.1 km du centre", description: "Option resort pour un sejour detente en bord de mer.", bookingUrl: "https://tn.tunisiebooking.com/detail_hotel_252/" },
            { name: "Airbnb Skifa Sea View", type: "Airbnb", distance: "0.8 km du centre", description: "Appartement avec vue mer pres du centre historique de Mahdia." }
        ]
    },
    {
        title: "Djerba",
        description: "An island paradise of sandy beaches, palm-lined streets, and vibrant markets, where tradition dances with turquoise waters.",
        image: "https://www.revigorate.com/images/galerie-fatma-djerba.jpg",
        gallery: [
            "https://static.verychic.com/api/seo/img/Djerba_SEO.jpg",
            "https://cdn.infolbs.com/wp-content/uploads/djerba-1.jpg",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVFGpYyWslmdWZPwW_5zKfRkrgkTekIPUU2A&s"
        ],
        video: "https://www.youtube.com/embed/XM7j0pM2H6w",
        dailyBudget: 210,
        stays: [
            { name: "Radisson Blu Palace Resort & Thalasso", type: "Hotel", distance: "6.4 km du centre", description: "Resort premium pour profiter des plages et rejoindre Houmt Souk facilement.", bookingUrl: "https://tn.tunisiebooking.com/detail_hotel_18/" },
            { name: "Dar Dhiafa", type: "Hotel", distance: "7.1 km du centre", description: "Maison de charme tres appreciee dans un cadre traditionnel.", bookingUrl: "https://tn.tunisiebooking.com/detail_hotel_673/" },
            { name: "Airbnb Houmt Souk Patio House", type: "Airbnb", distance: "0.9 km du centre", description: "Maison typique a quelques minutes du centre et des souks." }
        ]
    },
    {
        title: "Kairouen",
        description: "Kairouan is a timeless gem in Tunisia, where golden streets, rich traditions, and the iconic Great Mosque of Kairouan offer a journey into history.",
        image: "https://upload.wikimedia.org/wikipedia/commons/c/ce/Vue_a%C3%A9rienne_de_la_Grande_Mosqu%C3%A9e_de_Kairouan%2C_en_Tunisie.jpg",
        gallery: [
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBG3SvKg3jYcf73c4OKbEJxisrlCvGyBEe0w&s",
            "https://www.ferretingoutthefun.com/wp-content/uploads/2023/09/20230513_140336-2-768x1024.jpg",
            "https://us.123rf.com/450wm/siempreverde22/siempreverde221807/siempreverde22180742531/112564973-belle-architecture-du-centre-historique-de-coimbra-portugal-site-du-patrimoine-mondial-par-l.jpg?ver=6"
        ],
        video: "videos/kairouen.mp4",
        dailyBudget: 130,
        stays: [
            { name: "La Kasbah Kairouan", type: "Hotel", distance: "0.5 km du centre", description: "Hotel de charme a l'ambiance traditionnelle proche de la grande mosquee.", bookingUrl: "https://tn.tunisiebooking.com/detail_hotel_452/" },
            { name: "Hotel Continental Kairouan", type: "Hotel", distance: "1.2 km du centre", description: "Adresse pratique pour sejourner pres des monuments historiques.", bookingUrl: "https://tn.tunisiebooking.com/detail_hotel_497/" },
            { name: "Airbnb Medina Courtyard Home", type: "Airbnb", distance: "0.7 km du centre", description: "Logement typique avec patio pour vivre l'experience de la medina." }
        ]
    }
];

const messages = [
    "La section decouverte est maintenant visible avec des photos et des descriptions de la Tunisie.",
    "Tu peux cliquer encore pour revoir la galerie et faire defiler jusqu'aux cartes.",
    "Le projet combine maintenant une interaction simple et une presentation visuelle plus complete."
];

let messageIndex = 0;
let galleryRendered = false;
let selectedPlace = null;

const currencyRates = {
    TND: 1,
    EUR: 0.29,
    USD: 0.32,
    GBP: 0.25
};

const currencyLabels = {
    TND: "dinars tunisiens",
    EUR: "euros",
    USD: "dollars americains",
    GBP: "livres sterling"
};

function formatAmount(amount, currency) {
    return new Intl.NumberFormat("fr-FR", {
        style: "currency",
        currency,
        maximumFractionDigits: 2
    }).format(amount);
}

function getStayDuration() {
    const daysValue = Number.parseInt(stayDaysInput.value, 10);
    const hasValidDays = Number.isInteger(daysValue) && daysValue > 0;
    const startDate = startDateInput.value ? new Date(startDateInput.value) : null;
    const endDate = endDateInput.value ? new Date(endDateInput.value) : null;

    if (startDate && endDate) {
        const diffTime = endDate.getTime() - startDate.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays > 0) {
            stayDaysInput.value = diffDays;
            return diffDays;
        }

        return null;
    }

    if (hasValidDays) {
        return daysValue;
    }

    return null;
}

function renderBudgetResult() {
    if (!selectedPlace) {
        budgetResult.textContent = "Selectionne une region pour commencer ton estimation.";
        return;
    }

    const duration = getStayDuration();

    if (!duration) {
        budgetResult.textContent = "Entre un nombre de jours valide ou une periode correcte pour calculer le budget.";
        return;
    }

    const currency = currencySelect.value;
    const totalTnd = selectedPlace.dailyBudget * duration;
    const convertedAmount = totalTnd * currencyRates[currency];

    budgetResult.innerHTML = `
        Pour <strong>${selectedPlace.title}</strong>, prevois environ
        <strong>${formatAmount(totalTnd, "TND")}</strong> pour
        <strong>${duration} jour${duration > 1 ? "s" : ""}</strong>.
        <br>
        En <strong>${currencyLabels[currency]}</strong>, cela fait environ
        <strong>${formatAmount(convertedAmount, currency)}</strong>.
        <br>
        Budget moyen par jour: <strong>${formatAmount(selectedPlace.dailyBudget, "TND")}</strong>.
    `;
}

function renderStays(place) {
    stayList.innerHTML = "";

    place.stays.forEach((stay) => {
        const cardTag = stay.bookingUrl ? "a" : "article";
        const card = document.createElement(cardTag);
        card.className = `stay-item${stay.bookingUrl ? " stay-item--link" : ""}`;

        if (stay.bookingUrl) {
            card.href = stay.bookingUrl;
            card.target = "_blank";
            card.rel = "noopener noreferrer";
            card.title = `Reserver ${stay.name} sur Tunisie Booking`;
        }

        card.innerHTML = `
            <span class="stay-item__type">${stay.type}</span>
            <h4>${stay.name}</h4>
            <p>${stay.description}</p>
            <span class="stay-item__distance">${stay.distance}</span>
            ${stay.bookingUrl ? '<span class="stay-item__cta">Reserver sur Tunisie Booking</span>' : ""}
        `;

        stayList.appendChild(card);
    });
}

function createPlaceCard(place, index) {
    const article = document.createElement("article");
    article.className = "place-card";
    article.style.animationDelay = `${index * 0.12}s`;
    article.tabIndex = 0;

    article.innerHTML = `
        <img src="${place.image}" alt="${place.title}">
        <div class="place-card__content">
            <h3>${place.title}</h3>
            <p>${place.description}</p>
        </div>
    `;

    const openRegion = () => {
        showRegionDetails(place);
    };

    article.addEventListener("click", openRegion);
    article.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openRegion();
        }
    });

    return article;
}

function showRegionDetails(place) {
    selectedPlace = place;
    regionTitle.textContent = place.title;
    regionDescription.textContent = place.description;
    regionGallery.innerHTML = "";
    renderStays(place);

    place.gallery.forEach((image, index) => {
        const img = document.createElement("img");
        img.src = image;
        img.alt = `${place.title} photo ${index + 1}`;
        regionGallery.appendChild(img);
    });

    regionVideo.src = place.video;
    regionSection.classList.remove("region--hidden");
    budgetResult.textContent = `Tu es dans ${place.title}. Entre ta duree ou ta periode pour estimer ton budget.`;
    regionSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

discoverBtn.addEventListener("click", () => {
    if (!galleryRendered) {
        places.forEach((place, index) => {
            galleryGrid.appendChild(createPlaceCard(place, index));
        });

        galleryRendered = true;
    }

    gallerySection.classList.remove("gallery--hidden");
    message.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
    gallerySection.scrollIntoView({ behavior: "smooth", block: "start" });
});

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("theme-ocean");
});

budgetForm.addEventListener("submit", (event) => {
    event.preventDefault();
    renderBudgetResult();
});

stayDaysInput.addEventListener("input", () => {
    if (stayDaysInput.value) {
        startDateInput.value = "";
        endDateInput.value = "";
    }

    renderBudgetResult();
});

startDateInput.addEventListener("change", renderBudgetResult);
endDateInput.addEventListener("change", renderBudgetResult);
currencySelect.addEventListener("change", renderBudgetResult);

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Ouvrir le menu" : "Fermer le menu");
  navigation.classList.toggle("is-open", !isOpen);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Ouvrir le menu");
    navigation.classList.remove("is-open");
  });
});

const filterButtons = document.querySelectorAll(".filter-chip");
const placeCards = document.querySelectorAll(".place-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });

    placeCards.forEach((card) => {
      const categories = card.dataset.category.split(" ");
      card.hidden = filter !== "tout" && !categories.includes(filter);
    });
  });
});

const ideas = {
  monuments: {
    title: "Limete & son monument",
    description: "Depuis {departure}, prévois une sortie vers l’Échangeur de Limete pour découvrir ce repère historique de la capitale."
  },
  fleuve: {
    title: "Une escapade au bord du fleuve",
    description: "Depuis {departure}, renseigne-toi sur les accès aux rives et aux activités du jour. Pour Kinkole, pars tôt et vérifie le transport retour."
  },
  nature: {
    title: "Nature & bonobos",
    description: "Depuis {departure}, organise une sortie vers Lola ya Bonobo à Kimwenza. Vérifie les horaires et les modalités de visite avant le déplacement."
  }
};

const plannerForm = document.querySelector("#planner-form");
const plannerResult = document.querySelector("#planner-result");

plannerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const departure = document.querySelector("#departure").value;
  const interest = document.querySelector("#interest").value;
  const idea = ideas[interest];

  plannerResult.innerHTML = `<strong>${idea.title}</strong>${idea.description.replace("{departure}", departure)}`;
  plannerResult.hidden = false;
});

document.querySelector("#year").textContent = new Date().getFullYear();

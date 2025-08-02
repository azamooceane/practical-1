window.onload = async function () {
  try {
    const response = await fetch("cv.json"); // Charge ton fichier JSON
    if (!response.ok) throw new Error("Impossible de charger cv.json");

    const data = await response.json();
    console.log("Données JSON :", data);

    // Remplir les informations de base
    if (document.getElementById("name")) document.getElementById("name").textContent = data.name || "";
    if (document.getElementById("title")) document.getElementById("title").textContent = data.title || "";
    if (document.getElementById("contact")) document.getElementById("contact").textContent =
      `${data.contact.email || ""} | ${data.contact.phone || ""} | ${data.contact.address || ""}`;
    if (document.getElementById("profile")) document.getElementById("profile").textContent = data.profile || "";
    if (document.getElementById("photo")) document.getElementById("photo").src = data.photo || "";

    // Compétences
    if (document.getElementById("skills") && data.skills) {
      const skillsDiv = document.getElementById("skills");
      skillsDiv.innerHTML = "";
      data.skills.forEach(skill => {
        const span = document.createElement("span");
        span.className = "skill";
        span.textContent = skill;
        skillsDiv.appendChild(span);
      });
    }

    // Expérience professionnelle
    if (document.getElementById("experience") && data.experience) {
      const expDiv = document.getElementById("experience");
      expDiv.innerHTML = "";
      data.experience.forEach(job => {
        const div = document.createElement("div");
        div.innerHTML = `<h3>${job.role} - ${job.company}</h3>
                         <p>${job.date}</p>
                         <ul>${job.tasks.map(task => `<li>${task}</li>`).join("")}</ul>`;
        expDiv.appendChild(div);
      });
    }

    // Formation
    if (document.getElementById("education") && data.education) {
      const eduDiv = document.getElementById("education");
      eduDiv.innerHTML = "";
      data.education.forEach(edu => {
        const div = document.createElement("div");
        div.innerHTML = `<h3>${edu.degree} - ${edu.school}</h3><p>${edu.date}</p>`;
        eduDiv.appendChild(div);
      });
    }

    // Langues
    if (document.getElementById("languages") && data.languages) {
      const langDiv = document.getElementById("languages");
      langDiv.innerHTML = "";
      data.languages.forEach(lang => {
        const span = document.createElement("span");
        span.className = "language";
        span.textContent = lang;
        langDiv.appendChild(span);
      });
    }

    // Centres d'intérêt
    if (document.getElementById("interests") && data.interests) {
      const interestsUl = document.getElementById("interests");
      interestsUl.innerHTML = "";
      data.interests.forEach(interest => {
        const li = document.createElement("li");
        li.textContent = interest;
        interestsUl.appendChild(li);
      });
    }

  } catch (error) {
    console.error("Erreur lors du chargement du JSON :", error);
    alert("Impossible de charger les informations du CV !");
  }
};
const form = document.getElementById("profileForm");
const cardContainer = document.getElementById("cardContainer");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const bio = document.getElementById("bio").value;
  const imageUrl = document.getElementById("imageUrl").value;

  try {
    const response = await fetch("/create-profile", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name,
        bio,
        imageUrl
      })
    });

    const data = await response.json();

    if (data.success) {
      const profile = data.profile;

      cardContainer.innerHTML = `
        <div class="profile-card">
          <img src="${profile.imageUrl}" alt="${profile.name}">
          <h2>${profile.name}</h2>
          <p>${profile.bio}</p>
        </div>
      `;
    } else {
      alert(data.message);
    }
  } catch (error) {
    console.error(error);
    alert("Something went wrong.");
  }
});
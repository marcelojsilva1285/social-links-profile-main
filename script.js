const url = "https://randomuser.me/api/";
const nameDisplay = document.querySelector(".header__title");
const locationDisplay = document.querySelector(".header__subtitle");
const descriptionDisplay = document.querySelector(".header__descriptiom");
const profileImage = document.querySelector(".header__img")

async function fetchUser() {
  try {
    const resp = await fetch(url);
    const data = await resp.json();

    nameDisplay.textContent = `${data.results[0].name.first} ${data.results[0].name.last}`;
    locationDisplay.textContent = `${data.results[0].location.country}, ${data.results[0].location.state}`;
    descriptionDisplay.textContent = `"${data.results[0].location.timezone.description}"`;
    profileImage.src = data.results[0].picture.large

  } catch (error) {
    console.error("Error fetching user data:", error);
  }
}

fetchUser();

import './style.css';
const username         = document.querySelector("#username");
const bio              = document.querySelector("#bio");
const likesSpan        = document.querySelector("#likes");
const nameInput        = document.querySelector("#nameInput");
const nameError        = document.querySelector("#nameError");
const themeBtn         = document.querySelector("#themeBtn");
const toggleBioBtn     = document.querySelector("#toggleBioBtn");
const likeBtn          = document.querySelector("#likeBtn");
const resetBtn         = document.querySelector("#resetBtn");
const toggleHobbiesBtn = document.querySelector("#toggleHobbiesBtn");
const hobbiesBlock     = document.querySelector("#hobbiesBlock");
const avatar           = document.querySelector("#avatar");
const changeAvatarBtn  = document.querySelector("#changeAvatarBtn");

let likes = 0;

const avatarList = ["avatar1.png", "avatar2.png", "avatar3.png"];
let avatarIndex = 0;

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    themeBtn.textContent = isDark ? "Белая тема" : "Тёмная тема";
});

likeBtn.addEventListener("click", () => {
    likes += 1;
    likesSpan.textContent = likes;
});

nameInput.addEventListener("input", (event) => {
    const value = event.target.value.trim();

    if (value === "") {
        username.textContent = "Без имени";
        nameError.classList.remove("hidden");
        nameInput.classList.add("invalid");
    } else {
        username.textContent = value;
        nameError.classList.add("hidden");
        nameInput.classList.remove("invalid");
    }
});

toggleBioBtn.addEventListener("click", () => {
    bio.classList.toggle("hidden");
    const isHidden = bio.classList.contains("hidden");
    toggleBioBtn.textContent = isHidden ? "Показать биографию" : "Скрыть биографию";
});

toggleHobbiesBtn.addEventListener("click", () => {
    hobbiesBlock.classList.toggle("hidden");
    const isHidden = hobbiesBlock.classList.contains("hidden");
    toggleHobbiesBtn.textContent = isHidden ? "Показать хобби" : "Скрыть хобби";
});

changeAvatarBtn.addEventListener("click", () => {
    avatarIndex = (avatarIndex + 1) % avatarList.length;
    avatar.src = avatarList[avatarIndex];
});

resetBtn.addEventListener("click", () => {
    likes = 0;
    likesSpan.textContent = likes;

    username.textContent = "Имя";
    nameInput.value = "Имя";
    nameError.classList.add("hidden");
    nameInput.classList.remove("invalid");

    avatarIndex = 0;
    avatar.src = avatarList[0];
});

likeBtn.addEventListener("mouseover", () => {
    likeBtn.title = "Нажми, чтобы поставить ещё один лайк";
});

resetBtn.addEventListener("mouseover", () => {
    resetBtn.title = "Сбросить лайки, имя и фото";
});

changeAvatarBtn.addEventListener("mouseover", () => {
    changeAvatarBtn.title = "Показать следующее фото";
});

themeBtn.addEventListener("mouseover", () => {
    const isDark = document.body.classList.contains("dark");
    themeBtn.title = isDark ? "Включить светлую тему" : "Включить тёмную тему";
});
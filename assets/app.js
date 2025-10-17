
const hamBurger = document.getElementById('hamBurger');

const menuLinks = document.getElementById('menuLinks');

const closeBtn = document.getElementById('closeBtn');

hamBurger.addEventListener('click', () => {
    menuLinks.classList.toggle('active');

});

closeBtn.addEventListener('click', () => {
    menuLinks.classList.remove('active');
});


document.querySelectorAll('.like-icon').forEach(icon => {
    icon.addEventListener('click', () => {
        const liked = icon.classList.toggle('svg');
        const countSpan = icon.nextElementSibling;
        let count = parseInt(countSpan.textContent);

        countSpan.textContent = liked ? count + 1 : count - 1;
    });
});

let comments = document.querySelectorAll(".comments");

let messageIcons = document.querySelectorAll(".messageIcon");


messageIcons.forEach((icon, index) => {
    icon.addEventListener("click", () => {
        comments.forEach((post, i) => {
            if (i === index) {
                post.classList.toggle("show");
            }
        });
    });
});


const popup = document.getElementById('popup-box');

document.querySelectorAll(".post-comment").forEach(btn => {
    btn.addEventListener("click", function () {
        popup.style.display = "flex";
    });
});

window.onclick = (e) => {
    if (e.target === popup) {
        popup.style.display = 'none';
    }
};
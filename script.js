// Carrousel d'images
document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.carousel-dot');
    const prevBtn = document.querySelector('.carousel-prev');
    const nextBtn = document.querySelector('.carousel-next');
    
    let currentIndex = 0;
    const totalSlides = slides.length;
    
    function updateCarousel() {
        slides.forEach((slide, index) => {
            slide.classList.toggle('active', index === currentIndex);
        });
        
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }
    
    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
        updateCarousel();
    });
    
    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % totalSlides;
        updateCarousel();
    });
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentIndex = index;
            updateCarousel();
        });
    });
    
    let autoSlide = setInterval(() => {
        currentIndex = (currentIndex + 1) % totalSlides;
        updateCarousel();
    }, 5000);
    
    const carouselContainer = document.querySelector('.header-with-carousel');
    carouselContainer.addEventListener('mouseenter', () => {
        clearInterval(autoSlide);
    });
    
    carouselContainer.addEventListener('mouseleave', () => {
        autoSlide = setInterval(() => {
            currentIndex = (currentIndex + 1) % totalSlides;
            updateCarousel();
        }, 5000);
    });

    // Initialiser les fonctionnalités après le chargement
    initializeLikesAndComments();
});

// GESTION DES LIKES ET COMMENTAIRES
let currentArticle = null;

function initializeLikesAndComments() {
    console.log('Initialisation des likes et commentaires...');

    // Gestion des likes
    document.addEventListener('click', function(e) {
        console.log('Clic détecté:', e.target);
        
        if (e.target.classList.contains('like-btn') || e.target.closest('.like-btn')) {
            console.log('Like button cliqué');
            e.stopPropagation();
            e.preventDefault();
            
            const btn = e.target.classList.contains('like-btn') ? e.target : e.target.closest('.like-btn');
            const span = btn.querySelector('span');
            const currentLikes = parseInt(span.textContent);
            span.textContent = currentLikes + 1;
            btn.classList.add('liked');
            btn.style.color = "#e63946";
        }
    });

    // Gestion du popup de commentaires
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('comment-btn') || e.target.closest('.comment-btn')) {
            console.log('Comment button cliqué');
            e.stopPropagation();
            e.preventDefault();
            
            const btn = e.target.classList.contains('comment-btn') ? e.target : e.target.closest('.comment-btn');
            currentArticle = btn.closest('article');
            openCommentPopup(currentArticle);
        }
    });


    // Fermer le popup
    document.querySelector('.close-popup').addEventListener('click', () => {
        document.getElementById('commentPopup').style.display = 'none';
        currentArticle = null;
    });

    document.getElementById('commentPopup').addEventListener('click', (e) => {
        if (e.target === document.getElementById('commentPopup')) {
            document.getElementById('commentPopup').style.display = 'none';
            currentArticle = null;
        }
    });

    // Envoyer un nouveau commentaire
    document.querySelector('.send-popup-comment').addEventListener('click', () => {
        const textarea = document.querySelector('.popup-comment-form textarea');
        const commentText = textarea.value.trim();
        
        if (commentText !== "" && currentArticle) {
            // Ajouter au popup
            const commentsList = document.querySelector('.comments-list-popup');
            const commentItem = document.createElement('div');
            commentItem.className = 'comment-item';
            commentItem.textContent = commentText;
            commentsList.appendChild(commentItem);
            
            let articleCommentsList = currentArticle.querySelector('.comments-list');
            if (!articleCommentsList) {
                articleCommentsList = document.createElement('ul');
                articleCommentsList.className = 'comments-list';
                articleCommentsList.style.display = 'none';
                currentArticle.appendChild(articleCommentsList);
            }
            const li = document.createElement('li');
            li.textContent = commentText;
            articleCommentsList.appendChild(li);
            
            textarea.value = "";
            
            const noCommentsMsg = commentsList.querySelector('.comment-item[style*="color: #999"]');
            if (noCommentsMsg) {
                noCommentsMsg.remove();
            }
        }
    });

    // Navigation vers les articles
    document.querySelectorAll(".article-link").forEach(article => {
        article.addEventListener("click", (e) => {
            if (!e.target.closest('.like-btn') && !e.target.closest('.comment-btn')) {
                const target = article.getAttribute("href");
                window.location.href = target;
            }
        });
    });
}

// Ouvrir le popup de commentaires
function openCommentPopup(article) {
    console.log('Ouverture du popup pour:', article);
    const popup = document.getElementById('commentPopup');
    const commentsList = popup.querySelector('.comments-list-popup');
    
    // Récupérer les commentaires existants de l'article
    const existingComments = article.querySelectorAll('.comments-list li');
    
    // Vider la liste actuelle
    commentsList.innerHTML = '';
    
    // Ajouter les commentaires existants
    if (existingComments.length > 0) {
        existingComments.forEach(comment => {
            const commentItem = document.createElement('div');
            commentItem.className = 'comment-item';
            commentItem.textContent = comment.textContent;
            commentsList.appendChild(commentItem);
        });
    } else {
        const noComments = document.createElement('div');
        noComments.className = 'comment-item';
        noComments.textContent = 'Aucun commentaire pour le moment.';
        noComments.style.color = '#999';
        commentsList.appendChild(noComments);
    }
    
    // Afficher le popup
    popup.style.display = 'flex';
}

// Navigation
document.querySelectorAll('.sidebar a').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const page = e.target.getAttribute('data-page');
        window.location.href = page;
    });
});

// Header qui disparaît au scroll
let lastScroll = 0;
const header = document.querySelector(".header-with-carousel");

window.addEventListener("scroll", () => {
    let current = window.scrollY;
    if (current > lastScroll && current > 300) {
        header.style.transform = "translateY(-100%)";
    } else {
        header.style.transform = "translateY(0)";
    }
    lastScroll = current;
});

// Header qui disparaît au scroll
let lastScroll2 = 0;
const header2 = document.querySelector("header");

window.addEventListener("scroll", () => {
    let current2 = window.scrollY;
    if (current2 > lastScroll2 && current2 > 300) {
        header2.style.transform = "translateY(-100%)";
    } else {
        header2.style.transform = "translateY(0)";
    }
    lastScroll2 = current2;
});

// Témoignages automatiques
const temoignages = [
    '"Super magazine, j\'adore les articles littéraires!" – Marie',
    '"Contenu riche et agréable à lire." – Karim',
    '"J\'ai appris plein de choses sur la technologie." – Amina',
    '"Les articles scientifiques sont très accessibles." – Thomas',
    '"Un magazine qui se renouvelle constamment!" – Sophie'
];

let t = 0;
setInterval(() => {
    const txt = document.getElementById("temoignage-text");
    if (txt) {
        txt.style.opacity = 0;
        setTimeout(() => {
            t = (t + 1) % temoignages.length;
            txt.textContent = temoignages[t];
            txt.style.opacity = 1;
        }, 500);
    }
}, 4000);

// Validation du formulaire de contact
document.getElementById("contactForm").addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const msg = document.getElementById("message").value.trim();
    const formMsg = document.getElementById("formMsg");

    formMsg.textContent = "";
    formMsg.style.color = "";

    if (!name || !email || !msg) {
        formMsg.textContent = "Tous les champs sont obligatoires !";
        formMsg.style.color = "red";
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        formMsg.textContent = "Adresse email invalide.";
        formMsg.style.color = "red";
        return;
    }

    if (msg.length < 10) {
        formMsg.textContent = "Le message doit contenir au moins 10 caractères.";
        formMsg.style.color = "red";
        return;
    }

    formMsg.textContent = "Message envoyé avec succès ! Nous vous répondrons bientôt.";
    formMsg.style.color = "green";
    e.target.reset();
    
    setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 2000);
});
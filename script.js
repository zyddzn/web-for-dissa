// ==============================================
// VARIABEL GLOBAL
// ==============================================
let clickCount = 0;
let currentPage = 1;
const totalPages = 3;
// FIX: Total foto diubah menjadi 8
let currentPhoto = 0; 
const totalPhotos = 8; 

const mainWrapper = document.getElementById('mainWrapper');
const audio = document.getElementById('backgroundMusic');
const polaroidSlides = document.querySelectorAll('.polaroid-slide'); 


// ==============================================
// FUNGSI NAVIGASI HALAMAN (Antar Section)
// ==============================================

function nextPage() {
    // Play musik saat pengguna berinteraksi pertama kali (klik "BANGET LAHH")
    if (currentPage === 1) {
        audio.play().catch(error => {
            console.log("Audio play failed. Browser requires user interaction.");
        });
    }

    if (currentPage < totalPages) {
        currentPage++;
        updatePagePosition();
    }
}

function updatePagePosition() {
    const offset = (currentPage - 1) * 100;
    mainWrapper.style.transform = `translateX(-${offset}%)`;
    if (currentPage === 2) {
        updatePhotoClasses();
    }
}

// ==============================================
// FUNGSI INTERAKSI TOMBOL "BIASA AJA" (PAGE 1)
// ==============================================

function moveButton() {
    const button = document.getElementById('biasaAjaBtn');
    
    button.onclick = null; 
    clickCount++;
    
    if (clickCount === 1) {
        button.textContent = "Oooo gitu yaa"; 
        
        const randomX = Math.floor(Math.random() * 80) + 40; 
        const randomY = Math.floor(Math.random() * 80) + 40;
        
        button.style.transform = `translate(${randomX}px, ${randomY}px)`;
        
    } else if (clickCount === 2) {
        button.textContent = "PARAH BANGETT";
        
        const randomX = Math.floor(Math.random() * 150) - 75; 
        const randomY = Math.floor(Math.random() * 150) - 75; 
        
        button.style.transform = `translate(${randomX}px, ${randomY}px) rotate(${Math.random() * 30 - 15}deg)`;
        
    } else {
        button.textContent = "Udah dong sayangg"; 
        
        button.disabled = true; 
        button.style.opacity = 0.5; 
        button.style.cursor = 'default';
        button.style.transform = `none`; 
    }

    setTimeout(() => {
        if (clickCount <= 2) {
            button.onclick = moveButton;
        }
    }, 500); 
}

// ==============================================
// FUNGSI SLIDE FOTO (PAGE 2) - Disesuaikan untuk 8 Foto
// ==============================================

function updatePhotoClasses() {
    polaroidSlides.forEach((slide, index) => {
        // Hapus semua kelas tumpukan lama
        slide.classList.remove('active', 'next-1', 'next-2', 'next-3', 'next-4', 'next-5', 'next-6', 'next-7'); 
        
        if (index === currentPhoto) {
            slide.classList.add('active');
        } else {
            let distance = (index - currentPhoto + totalPhotos) % totalPhotos;

            if (distance === 1) { 
                slide.classList.add('next-1');
            } else if (distance === 2) {
                slide.classList.add('next-2');
            } else if (distance === 3) {
                slide.classList.add('next-3');
            } else if (distance === 4) {
                slide.classList.add('next-4');
            } else if (distance === 5) {
                slide.classList.add('next-5');
            } else if (distance === 6) {
                slide.classList.add('next-6');
            } else if (distance === 7) {
                slide.classList.add('next-7');
            }
        }
    });
}


function nextPhoto() {
    if (currentPhoto === totalPhotos - 1) {
        nextPage(); 
    } else {
        currentPhoto = (currentPhoto + 1) % totalPhotos; 
        updatePhotoClasses();
    }
}

function prevPhoto() {
    currentPhoto = (currentPhoto - 1 + totalPhotos) % totalPhotos; 
    updatePhotoClasses();
}

// ==============================================
// FUNGSI PENUTUP (PAGE 3)
// ==============================================

function showEndMessage() {
    audio.pause();
    audio.currentTime = 0; 

    alert("Terima kasih sudah menjadi bagian terbaik dari hidupku, Semoga sayang suka yaa sama web ini !  Ziyaad sayang banget sama Dissa ❤️");
}
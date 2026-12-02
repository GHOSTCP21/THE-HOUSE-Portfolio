(function() {
    'use strict';

    // Éléments DOM (page d'accueil)
    const followingEl = document.getElementById('followingCount');
    const followerEl = document.getElementById('followerCount');
    const toast = document.getElementById('toast');
    const toastText = document.getElementById('toastText');
    const avatar = document.getElementById('avatar');
    const profileImg = document.getElementById('profileImg');
    const bioText = document.getElementById('bioText');

    // ----- Toast -----
    function showToast(message, icon = '⚡') {
        toastText.textContent = message;
        toast.classList.add('show');
        clearTimeout(window.toastTimer);
        window.toastTimer = setTimeout(() => {
            toast.classList.remove('show');
        }, 2200);
    }

    // ----- Clic sur l'avatar -----
    if (avatar) {
        avatar.addEventListener('click', function() {
            this.style.transform = 'scale(0.92) rotate(3deg)';
            setTimeout(() => { this.style.transform = ''; }, 200);
        });
    }

    // ----- Double-clic : importer une nouvelle photo -----
    if (avatar) {
        avatar.addEventListener('dblclick', function(e) {
            e.stopPropagation();
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = 'image/*';
            input.onchange = (event) => {
                const file = event.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = (e) => {
                        profileImg.src = e.target.result;
                        showToast('✅ Logo mis à jour !', '📸');
                    };
                    reader.readAsDataURL(file);
                }
            };
            input.click();
        });
    }

    // ----- Double-clic sur la bio -----
    if (bioText) {
        bioText.addEventListener('dblclick', function() {
            const newBio = prompt('✏️ Modifier la bio :', this.textContent.trim());
            if (newBio !== null && newBio.trim().length > 0) {
                const parts = newBio.split('is a');
                if (parts.length > 1) {
                    this.innerHTML = `<strong>${parts[0].trim()}</strong> is a ${parts.slice(1).join('is a').trim()}`;
                } else {
                    this.textContent = newBio;
                }
                showToast('✅ Bio mise à jour !', '✏️');
            }
        });
    }

    // ----- Double-clic sur les stats -----
    document.querySelectorAll('.stat-item .number').forEach(el => {
        el.addEventListener('dblclick', function() {
            const current = this.textContent;
            if (current.includes('K')) {
                const val = parseFloat(current) * 1000;
                const boosted = Math.floor(val + 333);
                if (boosted >= 1000) {
                    this.textContent = (boosted / 1000).toFixed(1) + 'K';
                } else {
                    this.textContent = boosted;
                }
            } else {
                const num = parseInt(current) || 0;
                this.textContent = num + 42;
            }
            showToast('📈 Stats boostées !', '📊');
        });
    });

    // Double-clic sur "Following"
    if (followingEl) {
        followingEl.addEventListener('dblclick', function() {
            const current = parseInt(this.textContent) || 500;
            this.textContent = current + 10;
            showToast('➕ +10 Following', '📈');
        });
    }

    // Toast de bienvenue
    setTimeout(() => {
        showToast('⚡ THE HOUSE — Nou La !!', '👾');
    }, 400);
})();
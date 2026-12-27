document.addEventListener('DOMContentLoaded', () => {
    // 1. Navbar scroll effect & Hamburger Menu
    const navbar = document.getElementById('navbar');
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navLinks = document.getElementById('nav-links');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    if (hamburgerBtn && navLinks) {
        hamburgerBtn.addEventListener('click', () => {
            hamburgerBtn.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburgerBtn.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // 2. Countdown Timer (Target: 26 Jun 2027 20:30 Madrid)
    // Month is 0-indexed in JS Date constructor (0 = Jan, 5 = June)
    const weddingDate = new Date(2027, 5, 26, 20, 30, 0).getTime();

    function updateCountdown() {
        const now = new Date().getTime();
        const difference = weddingDate - now;

        const elDays = document.getElementById('cd-days');
        const elHours = document.getElementById('cd-hours');
        const elMinutes = document.getElementById('cd-minutes');
        const elSeconds = document.getElementById('cd-seconds');

        if (difference > 0) {
            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);

            if (elDays) elDays.textContent = String(days).padStart(2, '0');
            if (elHours) elHours.textContent = String(hours).padStart(2, '0');
            if (elMinutes) elMinutes.textContent = String(minutes).padStart(2, '0');
            if (elSeconds) elSeconds.textContent = String(seconds).padStart(2, '0');
        } else {
            if (elDays) elDays.textContent = '00';
            if (elHours) elHours.textContent = '00';
            if (elMinutes) elMinutes.textContent = '00';
            if (elSeconds) elSeconds.textContent = '00';
        }
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);

    // 3. Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
    animatedElements.forEach(el => observer.observe(el));

    // 4. Gifts Modal Logic
    const modal = document.getElementById('modal-regalos');
    const btnOpenModal = document.getElementById('btn-open-modal');
    const btnCloseModal = document.getElementById('btn-close-modal');
    const btnCopyIban = document.getElementById('btn-copy-iban');
    const ibanText = document.getElementById('iban-text');
    const copyToast = document.getElementById('copy-toast');

    if (btnOpenModal && modal) {
        btnOpenModal.addEventListener('click', () => {
            modal.classList.add('active');
            modal.setAttribute('aria-hidden', 'false');
        });
    }

    if (btnCloseModal && modal) {
        btnCloseModal.addEventListener('click', () => {
            modal.classList.remove('active');
            modal.setAttribute('aria-hidden', 'true');
        });
    }

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                modal.setAttribute('aria-hidden', 'true');
            }
        });
    }

    if (btnCopyIban && ibanText) {
        btnCopyIban.addEventListener('click', () => {
            const cleanIban = ibanText.textContent.replace(/\s+/g, '');
            navigator.clipboard.writeText(cleanIban).then(() => {
                if (copyToast) {
                    copyToast.style.display = 'block';
                    setTimeout(() => {
                        copyToast.style.display = 'none';
                    }, 2500);
                }
            }).catch(err => {
                console.error('Error al copiar IBAN: ', err);
            });
        });
    }

    const btnCopyIbanPage = document.getElementById('btn-copy-iban-page');
    const ibanTextPage = document.getElementById('iban-text-page');
    const copyToastPage = document.getElementById('copy-toast-page');

    if (btnCopyIbanPage && ibanTextPage) {
        btnCopyIbanPage.addEventListener('click', () => {
            const cleanIban = ibanTextPage.textContent.replace(/\s+/g, '');
            navigator.clipboard.writeText(cleanIban).then(() => {
                if (copyToastPage) {
                    copyToastPage.style.display = 'block';
                    setTimeout(() => {
                        copyToastPage.style.display = 'none';
                    }, 2500);
                }
            }).catch(err => {
                console.error('Error al copiar IBAN: ', err);
            });
        });
    }

    document.querySelectorAll('.btn-copy-bizum').forEach((btn) => {
        btn.addEventListener('click', () => {
            const phone = btn.getAttribute('data-copy');
            if (!phone) return;
            navigator.clipboard.writeText(phone).then(() => {
                const orig = btn.textContent;
                btn.textContent = '✅ ¡Copiado!';
                setTimeout(() => {
                    btn.textContent = orig;
                }, 2000);
            }).catch(err => {
                console.error('Error al copiar Bizum: ', err);
            });
        });
    });

    // 6. Native Canvas Confetti Generator (Fiesta!)
    function launchConfetti() {
        const canvas = document.createElement('canvas');
        canvas.style.position = 'fixed';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100vw';
        canvas.style.height = '100vh';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '9999';
        document.body.appendChild(canvas);
        
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        const particles = [];
        const colors = ['#F43F5E', '#D4AF37', '#8B5CF6', '#3B82F6', '#10B981', '#F59E0B', '#EC4899'];
        
        for (let i = 0; i < 120; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height * 0.5 - canvas.height * 0.2,
                size: Math.random() * 8 + 4,
                color: colors[Math.floor(Math.random() * colors.length)],
                speedY: Math.random() * 5 + 3,
                speedX: Math.random() * 4 - 2,
                rotation: Math.random() * 360,
                rotSpeed: Math.random() * 10 - 5
            });
        }
        
        function render() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            let active = false;
            particles.forEach(p => {
                p.y += p.speedY;
                p.x += p.speedX;
                p.rotation += p.rotSpeed;
                if (p.y < canvas.height) active = true;
                
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate((p.rotation * Math.PI) / 180);
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
                ctx.restore();
            });
            
            if (active) {
                requestAnimationFrame(render);
            } else {
                canvas.remove();
            }
        }
        render();
    }

    // Party Button Floating Trigger
    const btnParty = document.getElementById('btn-party-toggle');
    if (btnParty) {
        btnParty.addEventListener('click', () => {
            launchConfetti();
        });
    }

    const btnHeroRsvp = document.getElementById('btn-hero-rsvp');
    if (btnHeroRsvp) {
        btnHeroRsvp.addEventListener('click', () => {
            launchConfetti();
        });
    }

    // Trigger confetti on page load after short delay for party vibe
    setTimeout(launchConfetti, 800);

    // 5. RSVP Form Handling with Transparent Google Sheets Integration + LocalStorage Fallback
    const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyfL5Dx_IzVqgsICeuDE2yF-tsehxpbEF8NCw7DcsSXbdp6ziVF9KpTvQtfjfdAXbjV/exec';
    const rsvpForm = document.getElementById('rsvp-form');
    const rsvpSuccess = document.getElementById('rsvp-success');
    const plusoneInput = document.getElementById('plusone');
    const companionsWrapper = document.getElementById('companions-wrapper');
    const companionsList = document.getElementById('companions-list');

    function syncCompanionFields() {
        if (!plusoneInput || !companionsWrapper || !companionsList) return;
        let count = parseInt(plusoneInput.value, 10);
        if (isNaN(count) || count < 0) count = 0;
        if (count > 30) {
            count = 30;
            plusoneInput.value = '30';
        }

        const existingValues = Array.from(companionsList.querySelectorAll('.companion-name-input')).map(el => el.value);
        companionsList.innerHTML = '';

        if (count === 0) {
            companionsWrapper.style.display = 'none';
            return;
        }

        companionsWrapper.style.display = 'block';
        for (let i = 0; i < count; i++) {
            const input = document.createElement('input');
            input.type = 'text';
            input.className = 'companion-name-input';
            input.required = true;
            input.placeholder = `Nombre completo del acompañante ${i + 1}`;
            input.value = existingValues[i] || '';
            input.style.cssText = 'width: 100%; padding: 12px 14px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.18); background: rgba(9,9,11,0.7); color: #fff; font-size: 0.95rem;';
            companionsList.appendChild(input);
        }
    }

    if (plusoneInput) {
        plusoneInput.addEventListener('input', syncCompanionFields);
        plusoneInput.addEventListener('change', syncCompanionFields);
    }

    // Check if user already submitted before
    const existingSubmission = localStorage.getItem('wedding_rsvp');
    if (existingSubmission && rsvpForm && rsvpSuccess) {
        rsvpForm.style.display = 'none';
        rsvpSuccess.style.display = 'block';
    }

    if (rsvpForm) {
        rsvpForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const submitBtn = rsvpForm.querySelector('button[type="submit"]');
            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true;

            const name = document.getElementById('name').value;
            const attendance = document.getElementById('attendance').value;
            const plusone = document.getElementById('plusone').value;
            const companions = companionsList
                ? Array.from(companionsList.querySelectorAll('.companion-name-input'))
                    .map(el => el.value.trim())
                    .filter(Boolean)
                    .join(', ')
                : '';
            const transportEl = document.getElementById('transport');
            const transport = transportEl ? transportEl.value : 'Aún no lo sé';
            const diet = document.getElementById('diet').value;
            const song = document.getElementById('song').value;

            const formData = { type: 'rsvp', name, attendance, plusone, companions, transport, diet, song, timestamp: new Date().toISOString() };

            try {
                if (GOOGLE_SCRIPT_URL) {
                    await fetch(GOOGLE_SCRIPT_URL, {
                        method: 'POST',
                        mode: 'no-cors',
                        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                        body: JSON.stringify(formData)
                    });
                }
            } catch (err) {
                console.warn('No se pudo sincronizar RSVP con Google Sheets:', err);
            }

            localStorage.setItem('wedding_rsvp', JSON.stringify(formData));
            submitBtn.textContent = '🎉 ¡Enviar y que empiece la fiesta!';
            submitBtn.disabled = false;
            rsvpForm.style.display = 'none';
            if (rsvpSuccess) {
                rsvpSuccess.style.display = 'block';
            }
            launchConfetti();
        });
    }

    const btnRsvpAnother = document.getElementById('btn-rsvp-another');
    if (btnRsvpAnother && rsvpForm && rsvpSuccess) {
        btnRsvpAnother.addEventListener('click', () => {
            rsvpForm.reset();
            if (plusoneInput) plusoneInput.value = '0';
            syncCompanionFields();
            const submitBtn = rsvpForm.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.textContent = '🎉 ¡Enviar y que empiece la fiesta!';
                submitBtn.disabled = false;
            }
            rsvpSuccess.style.display = 'none';
            rsvpForm.style.display = 'block';
        });
    }

    // 7. Quiz Interactivo ("¿Cuánto conoces a Maqui & Alex?")
    let quizScore = 0;
    let currentQ = 1;

    function initQuiz() {
        const quizBtns = document.querySelectorAll('.quiz-btn');
        quizBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const card = btn.closest('.quiz-card');
                if (!card || card.classList.contains('answered')) return;
                
                card.classList.add('answered');
                const isCorrect = btn.getAttribute('data-correct') === 'true';
                
                if (isCorrect) {
                    btn.classList.add('correct');
                    quizScore++;
                } else {
                    btn.classList.add('incorrect');
                    // Highlight correct option
                    const correctBtn = card.querySelector('[data-correct="true"]');
                    if (correctBtn) correctBtn.classList.add('correct');
                }

                setTimeout(() => {
                    card.style.display = 'none';
                    currentQ++;
                    const nextQ = document.getElementById(`quiz-q${currentQ}`);
                    if (nextQ) {
                        nextQ.style.display = 'block';
                    } else {
                        // End of Quiz
                        const quizResult = document.getElementById('quiz-result');
                        const scoreText = document.getElementById('quiz-score-text');
                        if (quizResult && scoreText) {
                            quizResult.style.display = 'block';
                            scoreText.textContent = `¡Has acertado ${quizScore} de 3 preguntas! ` + 
                                (quizScore === 3 ? '¡Eres un auténtico VIP de Maqui & Alex! 🔥' : '¡Casi perfecto! Nos vemos en la pista.');
                            if (quizScore >= 2) launchConfetti();
                        }
                    }
                }, 1200);
            });
        });

        const retryBtn = document.getElementById('btn-quiz-retry');
        if (retryBtn) {
            retryBtn.addEventListener('click', () => {
                quizScore = 0;
                currentQ = 1;
                document.getElementById('quiz-result').style.display = 'none';
                document.querySelectorAll('.quiz-card').forEach((card, idx) => {
                    card.classList.remove('answered');
                    card.style.display = idx === 0 ? 'block' : 'none';
                    card.querySelectorAll('.quiz-btn').forEach(b => b.classList.remove('correct', 'incorrect'));
                });
            });
        }
    }
    initQuiz();

    // 8. Libro de Visitas Digital (Guestbook)
    const gbForm = document.getElementById('guestbook-form');
    const gbWall = document.getElementById('guestbook-wall');

    function loadLocalGuestbook() {
        const savedMessages = JSON.parse(localStorage.getItem('wedding_guestbook') || '[]');
        savedMessages.forEach(msg => {
            addGuestbookCard(msg.author, msg.text, msg.date, false);
        });
    }

    function loadLocalPhotos() {
        const savedPhotos = JSON.parse(localStorage.getItem('wedding_user_photos') || '[]');
        if (savedPhotos.length > 0) {
            savedPhotos.forEach(p => renderGuestPhoto(p.author, p.caption, p.dataUrl, p.dateStr, false));
        }
    }

    if (GOOGLE_SCRIPT_URL) {
        fetch(GOOGLE_SCRIPT_URL)
            .then(res => res.json())
            .then(data => {
                if (data && Array.isArray(data.messages) && data.messages.length > 0) {
                    data.messages.forEach(msg => {
                        addGuestbookCard(msg.author, msg.text, msg.date || 'Recientemente', false);
                    });
                } else {
                    loadLocalGuestbook();
                }

                if (data && Array.isArray(data.photos) && data.photos.length > 0) {
                    data.photos.forEach(p => {
                        renderGuestPhoto(p.author, p.caption, p.dataUrl, p.dateStr || 'En la fiesta 🪩', false);
                    });
                } else {
                    loadLocalPhotos();
                }
            })
            .catch(() => {
                loadLocalGuestbook();
                loadLocalPhotos();
            });
    } else {
        loadLocalGuestbook();
    }

    function addGuestbookCard(author, text, dateStr, prepend = true) {
        if (!gbWall) return;
        const emptyMsg = document.getElementById('gb-empty-msg');
        if (emptyMsg) emptyMsg.style.display = 'none';
        const card = document.createElement('div');
        card.className = 'gb-card';
        card.innerHTML = `
            <div class="gb-author">${escapeHtml(author)}</div>
            <div class="gb-text">${escapeHtml(text)}</div>
            <div class="gb-date">${dateStr}</div>
        `;
        if (prepend) {
            gbWall.insertBefore(card, gbWall.firstChild);
        } else {
            gbWall.appendChild(card);
        }
    }

    function escapeHtml(str) {
        return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }

    if (gbForm) {
        gbForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const author = document.getElementById('gb-name').value.trim();
            const text = document.getElementById('gb-message').value.trim();
            const submitBtn = gbForm.querySelector('button[type="submit"]');

            if (author && text) {
                if (submitBtn) {
                    submitBtn.disabled = true;
                    submitBtn.textContent = 'Publicando...';
                }

                const dateStr = 'Justo ahora';
                addGuestbookCard(author, text, dateStr, true);

                // Save to localStorage
                const currentMsgs = JSON.parse(localStorage.getItem('wedding_guestbook') || '[]');
                currentMsgs.unshift({ author, text, date: 'Recientemente' });
                localStorage.setItem('wedding_guestbook', JSON.stringify(currentMsgs));

                try {
                    if (GOOGLE_SCRIPT_URL) {
                        await fetch(GOOGLE_SCRIPT_URL, {
                            method: 'POST',
                            mode: 'no-cors',
                            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                            body: JSON.stringify({ type: 'guestbook', author, text })
                        });
                    }
                } catch (err) {
                    console.warn('No se pudo guardar el mensaje en Google Sheets:', err);
                }

                // Reset form & trigger confetti
                gbForm.reset();
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = '💬 Publicar Mensaje';
                }
                launchConfetti();
            }
        });
    }

    // 9. Photo Uploader Logic (Guests Photo Album)
    const photoModal = document.getElementById('modal-upload-foto');
    const btnOpenUploadModal = document.getElementById('btn-open-upload-modal');
    const btnCloseUploadModal = document.getElementById('btn-close-upload-modal');
    const photoForm = document.getElementById('photo-upload-form');
    const photoFileInput = document.getElementById('photo-file');
    const photoPreviewContainer = document.getElementById('photo-preview-container');
    const photoPreviewImg = document.getElementById('photo-preview-img');
    const guestPhotosGrid = document.getElementById('guest-photos-grid');
    const emptyPhotosMsg = document.getElementById('empty-photos-msg');

    if (btnOpenUploadModal && photoModal) {
        btnOpenUploadModal.addEventListener('click', () => {
            photoModal.classList.add('active');
            photoModal.setAttribute('aria-hidden', 'false');
        });
    }

    if (btnCloseUploadModal && photoModal) {
        btnCloseUploadModal.addEventListener('click', () => {
            photoModal.classList.remove('active');
            photoModal.setAttribute('aria-hidden', 'true');
        });
    }

    if (photoModal) {
        photoModal.addEventListener('click', (e) => {
            if (e.target === photoModal) {
                photoModal.classList.remove('active');
                photoModal.setAttribute('aria-hidden', 'true');
            }
        });
    }

    // Preview photo on file select
    if (photoFileInput) {
        photoFileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (evt) => {
                    if (photoPreviewImg && photoPreviewContainer) {
                        photoPreviewImg.src = evt.target.result;
                        photoPreviewContainer.style.display = 'block';
                    }
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // Render polaroid cards
    const angles = [-3, 2, -2, 4, -4, 3];
    let angleIndex = 0;

    function renderGuestPhoto(author, caption, dataUrl, dateStr, prepend = true) {
        if (!guestPhotosGrid) return;
        if (emptyPhotosMsg) emptyPhotosMsg.style.display = 'none';

        const rot = angles[angleIndex % angles.length];
        angleIndex++;

        const card = document.createElement('div');
        card.className = 'polaroid-card';
        card.style.setProperty('--rotation', `${rot}deg`);
        card.innerHTML = `
            <div class="polaroid-img-wrapper">
                <img src="${dataUrl}" alt="Foto de ${escapeHtml(author)}">
            </div>
            <div class="polaroid-info">
                <div class="polaroid-author">${escapeHtml(author)}</div>
                ${caption ? `<div class="polaroid-caption">"${escapeHtml(caption)}"</div>` : ''}
                <div class="polaroid-date">${dateStr}</div>
            </div>
        `;

        if (prepend) {
            guestPhotosGrid.insertBefore(card, guestPhotosGrid.firstChild);
        } else {
            guestPhotosGrid.appendChild(card);
        }
    }

    // Load saved guest photos from localStorage when Google Script is not configured
    if (!GOOGLE_SCRIPT_URL) {
        loadLocalPhotos();
    }

    function compressPhotoDataUrl(rawDataUrl, maxSide = 1000, quality = 0.78) {
        return new Promise((resolve) => {
            const img = new Image();
            img.onload = () => {
                let width = img.width;
                let height = img.height;
                if (width > maxSide || height > maxSide) {
                    if (width >= height) {
                        height = Math.round((height * maxSide) / width);
                        width = maxSide;
                    } else {
                        width = Math.round((width * maxSide) / height);
                        height = maxSide;
                    }
                }
                const canvas = document.createElement('canvas');
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);
                resolve(canvas.toDataURL('image/jpeg', quality));
            };
            img.onerror = () => resolve(rawDataUrl);
            img.src = rawDataUrl;
        });
    }

    if (photoForm) {
        photoForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const author = document.getElementById('photo-author').value.trim();
            const caption = document.getElementById('photo-caption').value.trim();
            const file = photoFileInput.files[0];

            if (author && file) {
                const submitBtn = photoForm.querySelector('button[type="submit"]');
                submitBtn.textContent = 'Subiendo...';
                submitBtn.disabled = true;

                const reader = new FileReader();
                reader.onload = async (evt) => {
                    const dataUrl = await compressPhotoDataUrl(evt.target.result);
                    const dateStr = 'En la fiesta 🪩';

                    renderGuestPhoto(author, caption, dataUrl, dateStr, true);

                    // Save to localStorage (limiting max 10 compressed photos for storage safety)
                    try {
                        const currentPhotos = JSON.parse(localStorage.getItem('wedding_user_photos') || '[]');
                        currentPhotos.unshift({ author, caption, dataUrl, dateStr });
                        if (currentPhotos.length > 10) currentPhotos.pop();
                        localStorage.setItem('wedding_user_photos', JSON.stringify(currentPhotos));
                    } catch (err) {
                        console.warn('Storage limit exceeded:', err);
                    }

                    // Sync shared photo to Google Drive + Google Sheets when configured
                    try {
                        if (GOOGLE_SCRIPT_URL) {
                            await fetch(GOOGLE_SCRIPT_URL, {
                                method: 'POST',
                                mode: 'no-cors',
                                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                                body: JSON.stringify({
                                    type: 'photo',
                                    author,
                                    caption,
                                    imageData: dataUrl
                                })
                            });
                        }
                    } catch (err) {
                        console.warn('No se pudo subir la foto a Google Drive:', err);
                    }

                    // Reset form & close modal
                    photoForm.reset();
                    if (photoPreviewContainer) photoPreviewContainer.style.display = 'none';
                    submitBtn.textContent = '🚀 Publicar Foto en el Álbum';
                    submitBtn.disabled = false;
                    photoModal.classList.remove('active');
                    photoModal.setAttribute('aria-hidden', 'true');

                    launchConfetti();
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // 10. Apple Calendar / Outlook iCal Download (.ics)
    window.downloadIcsFile = function() {
        const icsContent = [
            'BEGIN:VCALENDAR',
            'VERSION:2.0',
            'PRODID:-//Boda Maqui y Alex//ES',
            'CALSCALE:GREGORIAN',
            'METHOD:PUBLISH',
            'BEGIN:VEVENT',
            'SUMMARY:🎉 Boda Fiesta - Maqui & Alex',
            'DESCRIPTION:¡Nos casamos y se viene fiestón! Cóctel cena gourmet, música en directo, DJ y recena en la terraza al aire libre del Centro Nacional de Golf.\\n\\nInfo web: https://alexanderarmentia.com/boda',
            'LOCATION:Centro Nacional de Golf, Calle Arroyo del Monte 5, 28049 Madrid',
            'DTSTART:20270626T183000Z',
            'DTEND:20270627T023000Z',
            'STATUS:CONFIRMED',
            'END:VEVENT',
            'END:VCALENDAR'
        ].join('\r\n');

        const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8;' });
        const link = document.createElement('a');
        const url = window.URL.createObjectURL(blob);
        link.href = url;
        link.setAttribute('download', 'Boda-Maqui-y-Alex.ics');
        document.body.appendChild(link);
        link.click();
        setTimeout(() => {
            if (link.parentNode) {
                document.body.removeChild(link);
            }
            window.URL.revokeObjectURL(url);
        }, 100);
    };

    const btnDownloadIcs = document.getElementById('btn-download-ics');
    if (btnDownloadIcs) {
        btnDownloadIcs.addEventListener('click', window.downloadIcsFile);
    }

    // 11. VIP Pass Modal Logic
    const vipModal = document.getElementById('modal-vip-pass');
    const btnOpenVipModal = document.getElementById('btn-open-vip-modal');
    const btnCloseVipModal = document.getElementById('btn-close-vip-modal');

    if (btnOpenVipModal && vipModal) {
        btnOpenVipModal.addEventListener('click', () => {
            vipModal.classList.add('active');
            vipModal.setAttribute('aria-hidden', 'false');
            launchConfetti();
        });
    }

    if (btnCloseVipModal && vipModal) {
        btnCloseVipModal.addEventListener('click', () => {
            vipModal.classList.remove('active');
            vipModal.setAttribute('aria-hidden', 'true');
        });
    }

    if (vipModal) {
        vipModal.addEventListener('click', (e) => {
            if (e.target === vipModal) {
                vipModal.classList.remove('active');
                vipModal.setAttribute('aria-hidden', 'true');
            }
        });
    }

    window.generateVipTicketImage = function() {
        const guestNameInput = document.getElementById('vip-guest-name');
        const guestName = (guestNameInput && guestNameInput.value.trim()) ? guestNameInput.value.trim() : 'INVITADO VIP';

        const canvas = document.createElement('canvas');
        canvas.width = 700;
        canvas.height = 1050;
        const ctx = canvas.getContext('2d');

        function drawTicket(bgImg) {
            if (bgImg) {
                const scale = Math.max(700 / bgImg.width, 1050 / bgImg.height);
                const dw = bgImg.width * scale;
                const dh = bgImg.height * scale;
                ctx.drawImage(bgImg, (700 - dw) / 2, (1050 - dh) / 2, dw, dh);
                const shade = ctx.createLinearGradient(0, 0, 0, 1050);
                shade.addColorStop(0, 'rgba(10, 6, 18, 0.72)');
                shade.addColorStop(0.5, 'rgba(10, 6, 18, 0.45)');
                shade.addColorStop(1, 'rgba(5, 3, 12, 0.85)');
                ctx.fillStyle = shade;
                ctx.fillRect(0, 0, 700, 1050);
            } else {
                const grad = ctx.createLinearGradient(0, 0, 700, 1050);
                grad.addColorStop(0, '#2a0845');
                grad.addColorStop(0.5, '#120726');
                grad.addColorStop(1, '#05030d');
                ctx.fillStyle = grad;
                ctx.fillRect(0, 0, 700, 1050);
            }

            const ribbonGrad = ctx.createLinearGradient(20, 20, 680, 78);
            ribbonGrad.addColorStop(0, '#f59e0b');
            ribbonGrad.addColorStop(0.5, '#ec4899');
            ribbonGrad.addColorStop(1, '#8b5cf6');
            ctx.fillStyle = ribbonGrad;
            ctx.fillRect(20, 20, 660, 56);

            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 6;
            if (ctx.roundRect) {
                ctx.beginPath();
                ctx.roundRect(20, 20, 660, 1010, 32);
                ctx.stroke();
            } else {
                ctx.strokeRect(20, 20, 660, 1010);
            }

            ctx.textAlign = 'center';
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 18px sans-serif';
            ctx.fillText('OFFICIAL FESTIVAL PASS • EDITION 2027', 350, 55);

            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 50px serif';
            ctx.fillText('MAQUI & ALEX FEST', 350, 165);

            ctx.fillStyle = '#fde047';
            ctx.font = 'bold 19px sans-serif';
            ctx.fillText('MAIN STAGE • 26 JUNIO 2027 • 20:30 H', 350, 206);

            ctx.fillStyle = 'rgba(10, 6, 18, 0.72)';
            ctx.fillRect(70, 250, 560, 195);
            ctx.strokeStyle = 'rgba(251, 191, 36, 0.75)';
            ctx.lineWidth = 2;
            ctx.strokeRect(70, 250, 560, 195);

            ctx.fillStyle = '#fbbf24';
            ctx.font = 'bold 17px sans-serif';
            ctx.fillText('TITULAR DEL PASE BACKSTAGE VIP', 350, 290);

            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 36px sans-serif';
            ctx.fillText(guestName.toUpperCase(), 350, 347);

            ctx.fillStyle = 'rgba(236, 72, 153, 0.35)';
            ctx.fillRect(90, 380, 240, 42);
            ctx.strokeStyle = '#f472b6';
            ctx.strokeRect(90, 380, 240, 42);
            ctx.fillStyle = '#fdf2f8';
            ctx.font = 'bold 15px sans-serif';
            ctx.fillText('BACKSTAGE & ALL STAGES', 210, 407);

            ctx.fillStyle = 'rgba(251, 191, 36, 0.28)';
            ctx.fillRect(370, 380, 240, 42);
            ctx.strokeStyle = '#fbbf24';
            ctx.strokeRect(370, 380, 240, 42);
            ctx.fillStyle = '#fef3c7';
            ctx.font = 'bold 15px sans-serif';
            ctx.fillText('MÚSICA EN VIVO & RECENA', 490, 407);

            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 23px sans-serif';
            ctx.fillText('CENTRO NACIONAL DE GOLF • MADRID', 350, 495);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
            ctx.font = '17px sans-serif';
            ctx.fillText('Calle Arroyo del Monte, 5 • Apertura de Puertas 20:30 H', 350, 528);

            ctx.fillStyle = 'rgba(10, 6, 18, 0.78)';
            ctx.fillRect(70, 565, 560, 156);
            ctx.strokeStyle = 'rgba(251, 191, 36, 0.5)';
            ctx.strokeRect(70, 565, 560, 156);
            ctx.fillStyle = '#fde047';
            ctx.font = 'bold 19px sans-serif';
            ctx.fillText('LINE-UP & SET TIMES', 350, 598);
            ctx.fillStyle = '#ffffff';
            ctx.font = '17px sans-serif';
            ctx.fillText('20:30 H  •  Cóctel Cena Gourmet & Brindis', 350, 630);
            ctx.fillText('23:15 H  •  Grupo en Directo: Pop Español', 350, 658);
            ctx.fillText('00:45 H  •  DJ Session: Música Remember', 350, 686);
            ctx.fillText('02:30 H  •  Recena de Medianoche', 350, 712);

            ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
            ctx.setLineDash([10, 8]);
            ctx.beginPath();
            ctx.moveTo(45, 752);
            ctx.lineTo(655, 752);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.fillStyle = '#05030c';
            ctx.beginPath(); ctx.arc(20, 752, 18, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(680, 752, 18, 0, Math.PI * 2); ctx.fill();

            let hash = 5381;
            const upperName = guestName.toUpperCase();
            for (let h = 0; h < upperName.length; h++) {
                hash = ((hash << 5) + hash) + upperName.charCodeAt(h);
                hash = hash & 0x7fffffff;
            }
            const passCode = 'MA27-' + hash.toString(36).toUpperCase().padStart(6, '0').slice(0, 6);

            ctx.fillStyle = '#ffffff';
            let startX = 115;
            let seed = hash || 13579;
            while (startX < 580) {
                seed = (seed * 1103515245 + 12345) & 0x7fffffff;
                const w = 2 + (seed % 7);
                const gap = 3 + ((seed >> 4) % 5);
                if (startX + w <= 585) {
                    ctx.fillRect(startX, 780, w, 90);
                }
                startX += w + gap;
            }

            ctx.fillStyle = 'rgba(255,255,255,0.68)';
            ctx.font = '16px monospace';
            ctx.fillText('* ' + passCode + ' *', 350, 900);

            ctx.fillStyle = '#fde047';
            ctx.font = 'bold 18px sans-serif';
            ctx.fillText('¡NOS VEMOS EN LA PISTA DE BAILE! 🪩', 350, 980);

            const image = canvas.toDataURL('image/png');
            const link = document.createElement('a');
            const cleanFilenameName = guestName.replace(/[^a-zA-Z0-9]/g, '-');
            link.download = `Pase-VIP-Boda-${cleanFilenameName}.png`;
            link.href = image;
            document.body.appendChild(link);
            link.click();
            setTimeout(() => {
                if (link.parentNode) document.body.removeChild(link);
            }, 100);
        }

        const bgImg = new Image();
        bgImg.onload = () => drawTicket(bgImg);
        bgImg.onerror = () => drawTicket(null);
        bgImg.src = 'festival-bg.jpg?v=1';
    };

    const btnDownloadPassImg = document.getElementById('btn-download-pass-img');
    if (btnDownloadPassImg) {
        btnDownloadPassImg.addEventListener('click', (e) => {
            e.preventDefault();
            window.generateVipTicketImage();
        });
    }

    const btnVipAppleWallet = document.getElementById('btn-vip-apple-wallet');
    if (btnVipAppleWallet) {
        btnVipAppleWallet.addEventListener('click', (e) => {
            e.preventDefault();
            window.downloadIcsFile();
        });
    }

    // 12. Ruleta Fiestera de Retos Logic
    const btnSpinRoulette = document.getElementById('btn-spin-roulette');
    const rouletteResult = document.getElementById('roulette-result');
    const rouletteIcon = document.getElementById('roulette-icon');

    const fiestaChallenges = [
        { icon: '🎸', text: '¡Hacer un solo de guitarra invisible cuando suene la canción de rock de la noche!' },
        { icon: '🥂', text: '¡Dar un gran brinco y brindar en la terraza con los novios!' },
        { icon: '💃', text: '¡Sacar a bailar a la persona más animada que veas en la pista!' },
        { icon: '🍔', text: '¡Ser el/la primero/a en la cola de las mini hamburguesas de la recena a las 02:30 h!' },
        { icon: '🕶️', text: '¡Bailar al menos un temazo con gafas de sol puestas aunque sea de noche!' },
        { icon: '🔊', text: '¡Cantar a pleno pulmón el estribillo de la siguiente canción que ponga el DJ!' },
        { icon: '📸', text: '¡Hacer una foto divertida en grupo y subirla al instante a Google Drive!' },
        { icon: '🍸', text: '¡Pedir tu cóctel favorito y brindar con todo el mundo por Maqui & Alex!' }
    ];

    if (btnSpinRoulette && rouletteResult && rouletteIcon) {
        btnSpinRoulette.addEventListener('click', () => {
            btnSpinRoulette.disabled = true;
            let counter = 0;
            const spinInterval = setInterval(() => {
                const randomItem = fiestaChallenges[Math.floor(Math.random() * fiestaChallenges.length)];
                rouletteIcon.textContent = randomItem.icon;
                rouletteResult.textContent = 'Girando ruleta... 🎲';
                rouletteIcon.style.transform = `rotate(${counter * 90}deg)`;
                counter++;
                if (counter > 12) {
                    clearInterval(spinInterval);
                    const finalChallenge = fiestaChallenges[Math.floor(Math.random() * fiestaChallenges.length)];
                    rouletteIcon.textContent = finalChallenge.icon;
                    rouletteIcon.style.transform = 'rotate(0deg)';
                    rouletteResult.textContent = `🎯 TU RETO: "${finalChallenge.text}"`;
                    btnSpinRoulette.disabled = false;
                    launchConfetti();
                }
            }, 100);
        });
    }

    // 13. Photocall Modal Logic
    const photocallModal = document.getElementById('modal-photocall');
    const btnOpenPhotocallModal = document.getElementById('btn-open-photocall-modal');
    const btnClosePhotocallModal = document.getElementById('btn-close-photocall-modal');

    window.openPhotocallModalDirectly = function() {
        if (photocallModal) {
            photocallModal.classList.add('active');
            photocallModal.setAttribute('aria-hidden', 'false');
        }
    };

    window.closePhotocallModalDirectly = function() {
        if (photocallModal) {
            photocallModal.classList.remove('active');
            photocallModal.setAttribute('aria-hidden', 'true');
        }
    };

    if (btnOpenPhotocallModal) {
        btnOpenPhotocallModal.addEventListener('click', window.openPhotocallModalDirectly);
    }
    if (btnClosePhotocallModal) {
        btnClosePhotocallModal.addEventListener('click', window.closePhotocallModalDirectly);
    }
    if (photocallModal) {
        photocallModal.addEventListener('click', (e) => {
            if (e.target === photocallModal) window.closePhotocallModalDirectly();
        });
    }

    // 14. Party Mode Toggle Function
    window.togglePartyMode = function() {
        document.body.classList.toggle('party-mode-active');
        const icon = document.getElementById('party-toggle-icon');
        const text = document.getElementById('party-toggle-text');
        if (document.body.classList.contains('party-mode-active')) {
            if (icon) icon.textContent = '✨';
            if (text) text.textContent = 'Modo Relax';
            if (typeof launchConfetti === 'function') launchConfetti();
        } else {
            if (icon) icon.textContent = '🪩';
            if (text) text.textContent = 'Modo Fiesta';
        }
    };

    // 15. Hero Parallax & Scroll Progress Bar (GPU-friendly)
    const heroSection = document.querySelector('.hero');
    const scrollProgressBar = document.getElementById('scroll-progress');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let scrollTicking = false;

    function updateScrollEffects() {
        const scrollY = window.scrollY || window.pageYOffset;

        if (scrollProgressBar) {
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;
            scrollProgressBar.style.width = pct + '%';
        }

        if (heroSection && !prefersReducedMotion) {
            const clampedY = Math.min(scrollY, window.innerHeight);
            heroSection.style.setProperty('--parallax-y', clampedY + 'px');
        }

        scrollTicking = false;
    }

    window.addEventListener('scroll', () => {
        if (!scrollTicking) {
            window.requestAnimationFrame(updateScrollEffects);
            scrollTicking = true;
        }
    }, { passive: true });
    updateScrollEffects();

    // 16. Close active modals with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal-overlay.active').forEach((m) => {
                m.classList.remove('active');
                m.setAttribute('aria-hidden', 'true');
            });
        }
    });
});





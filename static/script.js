document.addEventListener('DOMContentLoaded', function() {
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('fileInput');
    const previewContainer = document.getElementById('previewContainer');
    const previewImage = document.getElementById('previewImage');
    const removeBtn = document.getElementById('removeBtn');
    const analyzeBtn = document.getElementById('analyzeBtn');
    const resultsSection = document.getElementById('resultsSection');
    const topResult = document.getElementById('topResult');
    const topResultIcon = document.getElementById('topResultIcon');
    const topResultLabel = document.getElementById('topResultLabel');
    const topResultConfidence = document.getElementById('topResultConfidence');
    const allResults = document.getElementById('allResults');
    const newAnalysisBtn = document.getElementById('newAnalysisBtn');
    const notification = document.getElementById('notification');
    const particles = document.getElementById('particles');

    const uploadSound = document.getElementById('uploadSound');
    const successSound = document.getElementById('successSound');
    const clickSound = document.getElementById('clickSound');

    let currentFile = null;

    const labelTranslations = {
        "Broken Roads": "طرق مكسورة",
        "Speed Bumps": "مطبات السرعة",
        "Traffic Jam": "ازدحام مروري",
        "Car Accidents": "حوادث سيارات",
        "Safe Streets": "شوارع آمنة",
        "Street Trash": "نفايات الشارع"
    };

    const labelIcons = {
        "Broken Roads": "fa-road-circle-exclamation",
        "Speed Bumps": "fa-car",
        "Traffic Jam": "fa-traffic-light",
        "Car Accidents": "fa-car-burst",
        "Safe Streets": "fa-road",
        "Street Trash": "fa-trash"
    };

    function createParticles() {
        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 15 + 's';
            particle.style.animationDuration = (15 + Math.random() * 10) + 's';
            particles.appendChild(particle);
        }
    }
    createParticles();

    function playSound(sound) {
        if (sound) {
            sound.currentTime = 0;
            sound.volume = 0.3;
            sound.play().catch(() => {});
        }
    }

    function showNotification(message, type = 'success') {
        const icon = notification.querySelector('.notification-icon');
        const msg = notification.querySelector('.notification-message');
        
        notification.className = 'notification ' + type;
        msg.textContent = message;
        
        if (type === 'success') {
            icon.className = 'notification-icon fas fa-check-circle';
        } else if (type === 'error') {
            icon.className = 'notification-icon fas fa-times-circle';
        } else {
            icon.className = 'notification-icon fas fa-exclamation-circle';
        }
        
        notification.classList.add('show');
        
        setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
    }

    function createRipple(event, element) {
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = event.clientX - rect.left - size / 2 + 'px';
        ripple.style.top = event.clientY - rect.top - size / 2 + 'px';
        
        element.appendChild(ripple);
        
        ripple.addEventListener('animationend', () => {
            ripple.remove();
        });
    }

    uploadArea.addEventListener('click', () => {
        playSound(clickSound);
        fileInput.click();
    });

    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('dragover');
    });

    uploadArea.addEventListener('dragleave', () => {
        uploadArea.classList.remove('dragover');
    });

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFile(files[0]);
        }
    });

    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFile(e.target.files[0]);
        }
    });

    function handleFile(file) {
        if (!file.type.startsWith('image/')) {
            showNotification('يرجى اختيار ملف صورة صالح', 'error');
            return;
        }

        currentFile = file;
        playSound(uploadSound);

        const reader = new FileReader();
        reader.onload = (e) => {
            previewImage.src = e.target.result;
            uploadArea.style.display = 'none';
            previewContainer.style.display = 'block';
            analyzeBtn.disabled = false;
            
            showNotification('تم تحميل الصورة بنجاح', 'success');
        };
        reader.readAsDataURL(file);
    }

    removeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        playSound(clickSound);
        resetUpload();
    });

    function resetUpload() {
        currentFile = null;
        fileInput.value = '';
        previewImage.src = '';
        uploadArea.style.display = 'block';
        previewContainer.style.display = 'none';
        analyzeBtn.disabled = true;
        resultsSection.style.display = 'none';
    }

    analyzeBtn.addEventListener('click', async (e) => {
        createRipple(e, analyzeBtn);
        playSound(clickSound);
        
        if (!currentFile) return;

        const btnContent = analyzeBtn.querySelector('.btn-content');
        const btnLoader = analyzeBtn.querySelector('.btn-loader');
        
        btnContent.style.display = 'none';
        btnLoader.style.display = 'flex';
        analyzeBtn.disabled = true;

        try {
            const formData = new FormData();
            formData.append('file', currentFile);

            const response = await fetch('/api/predict', {
                method: 'POST',
                body: formData
            });

            if (!response.ok) {
                throw new Error('فشل في تحليل الصورة');
            }

            const data = await response.json();
            
            playSound(successSound);
            displayResults(data);
            
        } catch (error) {
            console.error('Error:', error);
            showNotification('حدث خطأ أثناء تحليل الصورة', 'error');
        } finally {
            btnContent.style.display = 'flex';
            btnLoader.style.display = 'none';
            analyzeBtn.disabled = false;
        }
    });

    function displayResults(data) {
        resultsSection.style.display = 'block';
        
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

        const top = data.top_prediction;
        topResultIcon.innerHTML = `<i class="fas ${labelIcons[top.label] || 'fa-road'}"></i>`;
        topResultIcon.style.background = `linear-gradient(135deg, ${top.color}, ${adjustColor(top.color, -20)})`;
        topResultLabel.textContent = labelTranslations[top.label] || top.label;
        topResultConfidence.textContent = top.percentage + '%';

        allResults.innerHTML = '';
        
        data.all_predictions.forEach((result, index) => {
            const item = document.createElement('div');
            item.className = 'result-item';
            item.style.animationDelay = (index * 0.1) + 's';
            
            item.innerHTML = `
                <div class="result-icon" style="background: ${result.color}">
                    <i class="fas ${labelIcons[result.label] || 'fa-road'}"></i>
                </div>
                <div class="result-info">
                    <div class="result-label">${labelTranslations[result.label] || result.label}</div>
                    <div class="result-bar">
                        <div class="result-bar-fill" style="width: 0%; background: ${result.color}"></div>
                    </div>
                </div>
                <div class="result-percentage" style="color: ${result.color}">${result.percentage}%</div>
            `;
            
            allResults.appendChild(item);

            setTimeout(() => {
                const barFill = item.querySelector('.result-bar-fill');
                barFill.style.width = result.percentage + '%';
            }, 100 + index * 100);
        });

        showNotification('تم التحليل بنجاح', 'success');
    }

    function adjustColor(color, amount) {
        const clamp = (num) => Math.min(255, Math.max(0, num));
        
        let hex = color.replace('#', '');
        let r = parseInt(hex.substr(0, 2), 16);
        let g = parseInt(hex.substr(2, 2), 16);
        let b = parseInt(hex.substr(4, 2), 16);
        
        r = clamp(r + amount);
        g = clamp(g + amount);
        b = clamp(b + amount);
        
        return '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
    }

    newAnalysisBtn.addEventListener('click', (e) => {
        createRipple(e, newAnalysisBtn);
        playSound(clickSound);
        resetUpload();
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            btn.style.transform = btn.style.transform || '';
        });
    });

    async function checkHealth() {
        try {
            const response = await fetch('/api/health');
            const data = await response.json();
            if (data.model_loaded) {
                console.log('Model loaded and ready!');
            } else {
                console.warn('Model not loaded yet');
            }
        } catch (error) {
            console.error('Health check failed:', error);
        }
    }
    checkHealth();
});

document.addEventListener("DOMContentLoaded", () => {

    // Storage
    const Storage = {
        getMoods() {
            return JSON.parse(localStorage.getItem("moods")) || [];
        },
        saveMood(entry) {
            const moods = this.getMoods();
            moods.unshift(entry);
            localStorage.setItem("moods", JSON.stringify(moods));
        }
    };

    let selectedMood = "😐";
    let stressLevel = 5;

    // ====================== Mood Selection ======================
    const moodItems = document.querySelectorAll(".mood-item");

    moodItems.forEach(item => {
        item.addEventListener("click", () => {
            moodItems.forEach(i => i.classList.remove("active-mood"));
            item.classList.add("active-mood");

            selectedMood = item.dataset.mood;
            showAdvice();
        });
    });

    // ====================== Stress Bar ======================
    const bar = document.querySelector(".stress-bar");
    const fill = document.querySelector(".stress-fill");
    const num = document.querySelector(".stress-num");

    function updateStress(clientX) {
        const rect = bar.getBoundingClientRect();
        let percentage = (clientX - rect.left) / rect.width;
        percentage = Math.max(0, Math.min(1, percentage));

        stressLevel = Math.max(1, Math.round(percentage * 10));

        fill.style.width = `${stressLevel * 10}%`;
        num.textContent = `${stressLevel} / 10`;

        showAdvice();
    }

    // Click
    bar.addEventListener("click", e => updateStress(e.clientX));

    // Mouse Drag
    let isDragging = false;
    bar.addEventListener("mousedown", () => isDragging = true);
    document.addEventListener("mouseup", () => isDragging = false);
    document.addEventListener("mousemove", e => {
        if (isDragging) updateStress(e.clientX);
    });

    // Touch Support (للموبايل)
    bar.addEventListener("touchstart", e => {
        isDragging = true;
        updateStress(e.touches[0].clientX);
    });
    bar.addEventListener("touchmove", e => {
        if (isDragging) {
            e.preventDefault();
            updateStress(e.touches[0].clientX);
        }
    });
    document.addEventListener("touchend", () => isDragging = false);

    // ====================== AI Advice ======================
    function getAdvice(mood, stress) {
        if (stress >= 8) return "🚨 توترك عالي جدًا.. خد بريك فوري وتنفس بعمق.";
        if ((mood === "😣" || mood === "😔") && stress >= 6) return "💙 يبان إنك مش كويس. حاول تتكلم مع حد أو تكتب اللي جواك.";
        if (mood === "😐" && stress >= 5) return "🧠 جرب تعمل حاجة بتحبها حتى لو 10 دقايق بس.";
        if (mood === "🙂") return "✨ مزاجك جيد! حافظ على الطاقة دي.";
        if (mood === "😄") return "🔥 طاقة رائعة! استغلها في إنجاز حاجة مهمة.";
        return "💡 التوازن هو سر الاستمرار. خد وقت لنفسك.";
    }

    function showAdvice() {
        document.getElementById("aiAdvice").innerHTML = `
            <strong>نصيحة اليوم:</strong><br>
            ${getAdvice(selectedMood, stressLevel)}
        `;
    }

    // ====================== Save & Render ======================
    window.saveMood = function() {
        const entry = {
            mood: selectedMood,
            stress: stressLevel,
            date: new Date().toLocaleString('ar-EG', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            })
        };

        Storage.saveMood(entry);
        renderMoods();
        showAdvice();

        // Feedback جميل
        const btn = document.querySelector('.main-btn');
        const original = btn.textContent;
        btn.textContent = "✅ تم الحفظ بنجاح";
        btn.style.background = "#4ade80";

        setTimeout(() => {
            btn.textContent = original;
            btn.style.background = "";
        }, 1800);
    };

    function renderMoods() {
        const list = document.getElementById("journalList");
        const moods = Storage.getMoods();

        list.innerHTML = "";

        if (moods.length === 0) {
            list.innerHTML = `<p style="text-align:center; opacity:0.7;">مفيش متابعات لسه...</p>`;
            return;
        }

        moods.slice(0, 6).forEach(entry => {
            const div = document.createElement('div');
            div.className = "journal-item";
            div.innerHTML = `
                <span>${entry.mood} <strong>(${entry.stress}/10)</strong></span>
                <small>${entry.date}</small>
            `;
            list.appendChild(div);
        });
    }

    // ====================== Start ======================
    renderMoods();
    showAdvice();
});
import flask  # pyright: ignore
import flask_cors  # pyright: ignore
import re

app = flask.Flask(__name__)
flask_cors.CORS(app, resources={r"/*": {"origins": "*"}})

# ================= 🧠 قاعدة بيانات =================
SYMPTOMS = {
    "heart": {
        "words": ["chest pain","chest","heart","صدر","ألم صدر","ألم الصدر"],
        "doctor": "قلب",
        "level": 3
    },
    "lungs": {
        "words": ["cough","breath","shortness","كحة","سعال","نهجان"],
        "doctor": "صدر",
        "level": 2
    },
    "bones": {
        "words": ["back","bone","joint","ظهر","مفاصل","عظام"],
        "doctor": "عظام",
        "level": 1
    },
    "neuro": {
        "words": ["headache","dizziness","migraine","صداع","دوخة"],
        "doctor": "مخ وأعصاب",
        "level": 1
    }
}

AR_NAMES = {
    "heart": "القلب",
    "lungs": "الصدر",
    "bones": "العظام",
    "neuro": "الأعصاب"
}

# ================= تنظيف =================
def clean(text):
    text = (text or "").lower()
    text = re.sub(r'[^\w\s\u0600-\u06FF]', ' ', text)
    text = re.sub(r'\s+', ' ', text).strip()
    return text

# ================= تحليل =================
def analyze(text):
    text = clean(text)
    
    # دمج النص + الـ chips
    full_text = text.lower()

    scores = {}
    doctors = {}

    for key, data in SYMPTOMS.items():
        for w in data["words"]:
            w_clean = clean(w).strip().lower()
            if w_clean in full_text or w_clean.replace(" ", "") in full_text.replace(" ", ""):
                scores[key] = scores.get(key, 0) + data["level"]
                doctors[data["doctor"]] = doctors.get(data["doctor"], 0) + 1

    # لو لسة مفيش نتيجة، نحاول نبحث عن كلمات معروفة
    if not scores:
        important_words = ["صدر", "قلب", "chest", "heart", "نهجان", "كحة", "صداع", "دوخة"]
        for word in important_words:
            if word in full_text:
                # لو لقينا "صدر" أو "قلب" → heart
                if "صدر" in full_text or "قلب" in full_text or "chest" in full_text:
                    scores["heart"] = 3
                    doctors["قلب"] = 1
                break

    if not scores:
        return "لم يتم تحديد أعراض واضحة", "low", "عام"

    # أفضل نتيجة
    top = max(scores, key=scores.get)
    level_map = {1:"low", 2:"medium", 3:"high"}
    level = level_map.get(SYMPTOMS[top]["level"], "low")

    result = " | ".join([f"{AR_NAMES.get(k)} ({v})" for k,v in scores.items()])

    doctor = max(doctors, key=doctors.get) if doctors else "عام"

    return result, level, doctor

# ================= API =================

@app.route("/analyze", methods=["POST"])
def analyze_api():
    data = flask.request.json or {}

    text = data.get("symptoms","")
    selected = " ".join(data.get("selected",[]))
    duration = data.get("duration","")

    # 👇 دمج كل المدخلات
    full = f"{text} {selected} {duration}"

    result, level, doctor = analyze(full)

    return flask.jsonify({
        "result": result,
        "level": level,
        "doctor": doctor
    })


@app.route("/chat", methods=["POST"])
def chat():
    data = flask.request.json or {}
    msg = data.get("message","")

    result, level, doctor = analyze(msg)

    reply = f"""🧠 تحليل:
{result}

⚠️ الخطورة: {level}
👨‍⚕️ التخصص: {doctor}
"""

    return flask.jsonify({
        "reply": reply,
        "level": level,
        "doctor": doctor
    })


if __name__ == "__main__":
    app.run(debug=True)
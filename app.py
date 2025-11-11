import os
import warnings
from flask import Flask, render_template, request, jsonify
import numpy as np
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing import image
import traceback
from werkzeug.utils import secure_filename
from datetime import datetime
from rembg import remove
from PIL import Image

# Приховуємо warnings TensorFlow
warnings.filterwarnings("ignore")
import tensorflow as tf
tf.get_logger().setLevel('ERROR')

# Абсолютний шлях до папки проекту
BASE_DIR = r"D:\MKR_style"

# Ініціалізація Flask
app = Flask(
    __name__,
    template_folder=BASE_DIR,                   # тут index.html
    static_folder=os.path.join(BASE_DIR, "static")  # тут css, js, images
)

# Папка для збереження оброблених фотографій
PROCESSED_FOLDER = os.path.join(BASE_DIR, "processed_photo")
os.makedirs(PROCESSED_FOLDER, exist_ok=True)

# Шлях до HDF5 моделі
MODEL_PATH = os.path.join(BASE_DIR, "model.h5")


# Назви класів українською
CLASS_NAMES = [
    'Буковина',
    'Гуцульщина',
    'Наддніпрянщина',
    'Опілля',
    'Поділля',
    'Покуття',
    'Полісся',
    'Причорномор’я',
    'Слобожанщина'
]

# Спроба завантажити модель
model = None
try:
    model = load_model(MODEL_PATH)
    print(f"Модель успішно завантажена з {MODEL_PATH}")
except Exception as e:
    print("Помилка при завантаженні моделі!")
    traceback.print_exc()

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/predict', methods=['POST'])
def predict():
    if model is None:
        return jsonify({'error': 'Модель не завантажена'}), 500

    file = request.files.get('file')
    if not file:
        return jsonify({'error': 'Файл не обрано'}), 400

    try:
        # Отримуємо поточну дату
        today_str = datetime.now().strftime("%d.%m.%Y")
        day_folder = os.path.join(PROCESSED_FOLDER, today_str)
        os.makedirs(day_folder, exist_ok=True)

        # Безпечна назва файлу
        filename = secure_filename(file.filename)
        filepath = os.path.join(day_folder, filename)
        file.save(filepath)

        # ==========================
        # 🔹 1. Відкриваємо зображення і видаляємо фон
        # ==========================
        with Image.open(filepath) as img:
            img = img.convert("RGBA")           # додаємо альфа-канал
            no_bg = remove(img)                 # видаляємо фон (rembg)

            # Білий фон замість прозорого
            white_bg = Image.new("RGB", no_bg.size, (255, 255, 255))
            white_bg.paste(no_bg, mask=no_bg.split()[3])  # використовуємо альфа-канал як маску

            # Обрізаємо/масштабуємо до 224×224
            white_bg = white_bg.resize((224, 224))

            # Зберігаємо у JPG
            jpg_filename = os.path.splitext(filename)[0] + ".jpg"
            save_path = os.path.join(day_folder, jpg_filename)
            white_bg.save(save_path, "JPEG", quality=95)

        # ==========================
        # 🔹 2. Завантажуємо та готуємо для моделі
        # ==========================
        img = image.load_img(save_path, target_size=(224, 224), color_mode='rgb')
        img_array = image.img_to_array(img)
        img_array = np.expand_dims(img_array, axis=0) / 255.0
        

        # Прогноз
        preds = model.predict(img_array)
        print("Preds:", preds)  # Лог для відлагодження

        class_index = int(np.argmax(preds[0]))
        confidence = float(np.max(preds[0]))
        label = CLASS_NAMES[class_index]

        print("Прогноз:", label, "Впевненість:", confidence)

        return jsonify({'label': label, 'confidence': round(confidence, 3)})

    except Exception as e:
        print("Помилка при прогнозі:")
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)

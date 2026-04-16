from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import os
import numpy as np

app = Flask(__name__)
CORS(app)

# Load models and vectorizer
MODELS_DIR = 'models'
models = {}
vectorizer = None

def load_resources():
    global vectorizer
    try:
        if os.path.exists(os.path.join(MODELS_DIR, 'vectorizer.joblib')):
            vectorizer = joblib.load(os.path.join(MODELS_DIR, 'vectorizer.joblib'))
            
            model_names = ['logistic_regression', 'naive_bayes', 'random_forest', 'svm']
            for name in model_names:
                path = os.path.join(MODELS_DIR, f'{name}.joblib')
                if os.path.exists(path):
                    models[name] = joblib.load(path)
        else:
            print("Models not found. Please run train_models.py first.")
    except Exception as e:
        print(f"Error loading models: {e}")

load_resources()

@app.route('/api/analyze', methods=['POST'])
def analyze():
    if not vectorizer or not models:
        return jsonify({"error": "Models not initialized"}), 500
    
    data = request.json
    text = data.get('text', '')
    
    if not text:
        return jsonify({"error": "No text provided"}), 400
    
    # Transform text
    text_tfidf = vectorizer.transform([text])
    
    results = {}
    for name, model in models.items():
        prediction = int(model.predict(text_tfidf)[0])
        probabilities = model.predict_proba(text_tfidf)[0].tolist()
        
        # Map labels
        label_map = {0: "Neutral", 1: "Insult/Hate", 2: "Threat"}
        results[name] = {
            "prediction": label_map.get(prediction, "Unknown"),
            "confidence": max(probabilities),
            "probabilities": {label_map[i]: prob for i, prob in enumerate(probabilities)}
        }
    
    return jsonify({
        "text": text,
        "models": results
    })

@app.route('/api/health', methods=['GET'])
def health():
    return jsonify({"status": "healthy", "models_loaded": list(models.keys())})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=3000)

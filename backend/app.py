from flask import Flask, request, jsonify
from flask_cors import CORS
from models import CyberbullyingModels
import os

app = Flask(__name__)
CORS(app)

# Initialize models
cb_models = CyberbullyingModels()
models_loaded = cb_models.load()

@app.route('/api/analyze', methods=['POST'])
def analyze():
    if not models_loaded:
        return jsonify({
            "error": "Models not trained or loaded. Please run training script.",
            "status": "error"
        }), 500

    data = request.json
    text = data.get('text', '')
    
    if not text:
        return jsonify({"error": "No text provided"}), 400

    results = cb_models.predict(text)
    
    # Map numeric labels to human-readable ones
    # 0: Neutral, 1: Toxic
    label_map = {0: "Non-Bullying", 1: "Cyberbullying"}
    
    formatted_results = {}
    for model_name, data in results.items():
        formatted_results[model_name] = {
            "label": label_map.get(data['prediction'], "Unknown"),
            "confidence": data['confidence'],
            "is_toxic": data['prediction'] == 1
        }

    return jsonify({
        "text": text,
        "results": formatted_results,
        "summary": {
            "toxic_votes": sum(1 for m in formatted_results.values() if m['is_toxic']),
            "total_models": len(formatted_results)
        }
    })

@app.route('/api/train', methods=['POST'])
def train():
    # Simple training endpoint for demonstration
    # In a real app, you'd use a proper dataset
    X = [
        "I love this!", "Great job", "You are amazing", "Have a nice day",
        "I hate you", "You are stupid", "Go kill yourself", "Loser",
        "Shut up", "Nobody likes you", "You're ugly", "Trash"
    ]
    y = [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1]
    
    cb_models.train(X, y)
    cb_models.save()
    global models_loaded
    models_loaded = True
    
    return jsonify({"message": "Models trained and saved successfully"})

if __name__ == '__main__':
    # Use port 3000 if running as the main server
    port = int(os.environ.get('PORT', 3000))
    app.run(host='0.0.0.0', port=port)

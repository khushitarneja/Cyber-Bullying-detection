# Sentinel - Cyberbullying Detection Backend

This backend implements traditional Machine Learning models for cyberbullying detection.

## Models Included
- Logistic Regression
- Naive Bayes (MultinomialNB)
- Random Forest
- Support Vector Machine (SVM)

## Setup Instructions

### 1. Install Dependencies
Run the following command to install all required Python packages:
```bash
pip install flask flask-cors scikit-learn pandas numpy joblib
```

### 2. Train the Models
Before running the server, you need to train the models. Run:
```bash
python backend/train_models.py
```
This will create a `models/` directory with the trained `.joblib` files.

### 3. Run the Server
Start the Flask API:
```bash
python backend/app.py
```
The server will start on `http://localhost:3000` (or the port specified in the environment).

## API Endpoints

### POST `/api/analyze`
Analyzes text using all 4 models.
**Request Body:**
```json
{
  "text": "Your message here"
}
```

### POST `/api/train`
Triggers a quick training session with sample data.

## Integration with Frontend
The React frontend is configured to use Gemini AI for advanced multilingual analysis, but it can be extended to call this Python API for traditional model comparisons.

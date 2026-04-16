import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.naive_bayes import MultinomialNB
from sklearn.ensemble import RandomForestClassifier
from sklearn.svm import SVC
from sklearn.metrics import accuracy_score
import joblib
import os

# Create directory for models
if not os.path.exists('models'):
    os.makedirs('models')

def generate_synthetic_data():
    """Generates a synthetic dataset for cyberbullying detection."""
    # 0: Neutral, 1: Toxic
    data = {
        'text': [
            # Neutral / Positive
            "I love you so much!", "You are a great person.", "Have a wonderful day.",
            "This is a beautiful sunset.", "I'm so happy for you.", "Let's go for a walk.",
            "The weather is nice today.", "I enjoyed the movie.", "Thank you for your help.",
            "You are doing a great job.", "What a lovely morning.", "I appreciate your kindness.",
            "That's a very interesting point.", "I hope you have a great weekend.", "You're very talented.",
            "I'm glad we met.", "This food is delicious.", "I like your style.", "You're a good friend.",
            "Keep up the good work.",
            # Toxic / Bullying
            "I hate you!", "You are so stupid.", "Go away, nobody likes you.",
            "You are a loser.", "I hope you fail.", "You look terrible today.",
            "Shut up, you're annoying.", "You're the worst person ever.", "I can't stand you.",
            "You are a complete idiot.", "You're so ugly.", "Nobody wants you here.",
            "You're a failure.", "I wish you were never born.", "You're pathetic.",
            "Stop talking, you're embarrassing yourself.", "You're a waste of space.", "I'm better than you.",
            "You'll never amount to anything.", "You're disgusting."
        ],
        'label': [
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1
        ]
    }
    df = pd.DataFrame(data)
    # Add some random variations to make it more realistic
    df = pd.concat([df] * 20, ignore_index=True)
    return df

def train_and_save_models():
    df = generate_synthetic_data()
    
    X_train, X_test, y_train, y_test = train_test_split(df['text'], df['label'], test_size=0.2, random_state=42)
    
    vectorizer = TfidfVectorizer(max_features=5000)
    X_train_tfidf = vectorizer.fit_transform(X_train)
    X_test_tfidf = vectorizer.transform(X_test)
    
    joblib.dump(vectorizer, 'models/vectorizer.joblib')
    
    models = {
        'logistic_regression': LogisticRegression(max_iter=1000),
        'naive_bayes': MultinomialNB(),
        'random_forest': RandomForestClassifier(n_estimators=100),
        'svm': SVC(probability=True)
    }
    
    for name, model in models.items():
        model.fit(X_train_tfidf, y_train)
        y_pred = model.predict(X_test_tfidf)
        acc = accuracy_score(y_test, y_pred)
        print(f"{name} Accuracy: {acc:.2f}")
        joblib.dump(model, f'models/{name}.joblib')

if __name__ == "__main__":
    train_and_save_models()

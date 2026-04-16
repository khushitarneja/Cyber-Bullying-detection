import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.naive_bayes import MultinomialNB
from sklearn.ensemble import RandomForestClassifier
from sklearn.svm import SVC
from sklearn.feature_extraction.text import TfidfVectorizer
import joblib
import os

class CyberbullyingModels:
    def __init__(self):
        self.models = {
            'logistic_regression': LogisticRegression(max_iter=1000),
            'naive_bayes': MultinomialNB(),
            'random_forest': RandomForestClassifier(n_estimators=100),
            'svm': SVC(probability=True)
        }
        self.vectorizer = TfidfVectorizer(max_features=5000)
        self.is_trained = False

    def train(self, X, y):
        X_tfidf = self.vectorizer.fit_transform(X)
        for name, model in self.models.items():
            model.fit(X_tfidf, y)
        self.is_trained = True

    def predict(self, text):
        if not self.is_trained:
            return None
        
        X_tfidf = self.vectorizer.transform([text])
        results = {}
        for name, model in self.models.items():
            pred = model.predict(X_tfidf)[0]
            prob = model.predict_proba(X_tfidf)[0]
            results[name] = {
                'prediction': int(pred),
                'confidence': float(np.max(prob)),
                'probabilities': prob.tolist()
            }
        return results

    def save(self, directory='models'):
        if not os.path.exists(directory):
            os.makedirs(directory)
        joblib.dump(self.vectorizer, os.path.join(directory, 'vectorizer.joblib'))
        for name, model in self.models.items():
            joblib.dump(model, os.path.join(directory, f'{name}.joblib'))

    def load(self, directory='models'):
        try:
            self.vectorizer = joblib.load(os.path.join(directory, 'vectorizer.joblib'))
            for name in self.models.keys():
                self.models[name] = joblib.load(os.path.join(directory, f'{name}.joblib'))
            self.is_trained = True
            return True
        except:
            return False

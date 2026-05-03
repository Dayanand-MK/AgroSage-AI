import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
import joblib
import os

def train_and_save_model():
    BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    dataset_path = os.path.join(BASE_DIR, "crop_recommendation.csv")
    model_path = os.path.join(BASE_DIR, "ml", "rf_model.joblib")
    
    if not os.path.exists(dataset_path):
        print(f"Dataset {dataset_path} not found. Generating dummy data for demonstration.")
        # Generate some dummy data with the expected features
        data = {
            'N': [90, 85, 60, 74, 78],
            'P': [42, 58, 55, 35, 42],
            'K': [43, 41, 44, 40, 42],
            'temperature': [20.8, 21.7, 23.0, 26.4, 20.1],
            'humidity': [82.0, 80.3, 82.3, 80.1, 81.6],
            'ph': [6.5, 7.0, 7.8, 6.9, 7.6],
            'rainfall': [202.9, 226.6, 263.9, 242.8, 262.7],
            'label': ['rice', 'rice', 'rice', 'rice', 'rice']
        }
        df = pd.DataFrame(data)
    else:
        df = pd.read_csv(dataset_path)

    X = df[['N', 'P', 'K', 'temperature', 'humidity', 'ph', 'rainfall']]
    y = df['label']

    # For dummy data we might not be able to split properly if it's too small
    if len(df) > 10:
        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    else:
        X_train, y_train = X, y

    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)

    os.makedirs(os.path.dirname(model_path), exist_ok=True)
    joblib.dump(model, model_path)
    print(f"Model trained and saved to {model_path}")

if __name__ == "__main__":
    train_and_save_model()

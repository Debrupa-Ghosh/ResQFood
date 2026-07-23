import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.ensemble import RandomForestRegressor, GradientBoostingRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
import joblib
import json
import os
from datetime import datetime

def train_model():
    print("Starting model training pipeline...")
    data_path = 'c:/Users/DEBRUPA/web-dev/ResQFood/ml-service/data/donation_dataset.csv'
    df = pd.read_csv(data_path)
    
    # Check nulls
    df = df.dropna()
    
    # Feature Engineering
    max_dist = df['distance_km'].max()
    df['distance_score'] = 1 - (df['distance_km'] / max_dist)
    df['capacity_ratio'] = df['ngo_remaining_capacity'] / df['ngo_capacity']
    df['urgency_score'] = 1 / (df['expiry_hours'] + 1)
    max_q = df['quantity_kg'].max()
    df['quantity_normalized'] = df['quantity_kg'] / max_q
    
    encoders = {}
    le_food = LabelEncoder()
    df['food_type_encoded'] = le_food.fit_transform(df['food_type'])
    encoders['food_type'] = le_food
    
    le_rest = LabelEncoder()
    df['restaurant_type_encoded'] = le_rest.fit_transform(df['restaurant_type'])
    encoders['restaurant_type'] = le_rest
    
    features = ['distance_km', 'food_type_encoded', 'quantity_kg', 'expiry_hours', 
                'ngo_capacity', 'ngo_remaining_capacity', 'ngo_acceptance_rate', 
                'donor_reliability_score', 'ngo_availability', 'food_type_match']
                
    X = df[features]
    y = df['recommendation_score']
    
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)
    
    X_train, X_test, y_train, y_test = train_test_split(X_scaled, y, test_size=0.2, random_state=42)
    
    rf = RandomForestRegressor(n_estimators=200, max_depth=15, random_state=42, n_jobs=-1)
    rf.fit(X_train, y_train)
    rf_preds = rf.predict(X_test)
    
    gb = GradientBoostingRegressor(random_state=42)
    gb.fit(X_train, y_train)
    gb_preds = gb.predict(X_test)
    
    def evaluate(model_name, y_true, y_pred):
        print(f"\nEvaluating {model_name}:")
        mae = mean_absolute_error(y_true, y_pred)
        mse = mean_squared_error(y_true, y_pred)
        rmse = np.sqrt(mse)
        r2 = r2_score(y_true, y_pred)
        print(f"MAE: {mae:.4f} | MSE: {mse:.4f} | RMSE: {rmse:.4f} | R2: {r2:.4f}")
        return r2
        
    rf_r2 = evaluate("Random Forest", y_test, rf_preds)
    gb_r2 = evaluate("Gradient Boosting", y_test, gb_preds)
    
    best_model = rf if rf_r2 >= gb_r2 else gb
    best_name = "Random Forest" if rf_r2 >= gb_r2 else "Gradient Boosting"
    print(f"\nSelected best model: {best_name}")
    
    if isinstance(best_model, RandomForestRegressor):
        importances = best_model.feature_importances_
        indices = np.argsort(importances)[::-1]
        print("\nFeature ranking:")
        for f in range(X.shape[1]):
            print(f"{f + 1}. feature {features[indices[f]]} ({importances[indices[f]]:.4f})")
    
    save_dir = 'c:/Users/DEBRUPA/web-dev/ResQFood/ml-service/saved_models'
    os.makedirs(save_dir, exist_ok=True)
    
    joblib.dump(best_model, os.path.join(save_dir, 'ngo_matcher_rf.pkl'))
    joblib.dump(encoders, os.path.join(save_dir, 'label_encoders.pkl'))
    joblib.dump(scaler, os.path.join(save_dir, 'scaler.pkl'))
    
    metadata = {
        'training_date': datetime.now().isoformat(),
        'dataset_size': len(df),
        'metrics': {'r2': rf_r2 if best_name == "Random Forest" else gb_r2},
        'feature_names': features
    }
    with open(os.path.join(save_dir, 'model_metadata.json'), 'w') as f:
        json.dump(metadata, f, indent=4)
        
    print("\nModel training complete!")

if __name__ == "__main__":
    train_model()

import os
import joblib
import numpy as np
import json

SAVE_DIR = 'c:/Users/DEBRUPA/web-dev/ResQFood/ml-service/saved_models'

def load_model():
    model_path = os.path.join(SAVE_DIR, 'ngo_matcher_rf.pkl')
    encoders_path = os.path.join(SAVE_DIR, 'label_encoders.pkl')
    scaler_path = os.path.join(SAVE_DIR, 'scaler.pkl')
    meta_path = os.path.join(SAVE_DIR, 'model_metadata.json')
    
    if not (os.path.exists(model_path) and os.path.exists(encoders_path) and os.path.exists(scaler_path)):
        return None, None, None, None
        
    model = joblib.load(model_path)
    encoders = joblib.load(encoders_path)
    scaler = joblib.load(scaler_path)
    
    with open(meta_path, 'r') as f:
        metadata = json.load(f)
        
    return model, encoders, scaler, metadata

def preprocess_input(donation, ngo, encoders, scaler, feature_names):
    food_encoded = encoders['food_type'].transform([donation['food_type']])[0] if donation['food_type'] in encoders['food_type'].classes_ else 0
    food_match = 1 if donation['food_type'] in ngo.get('accepted_foods', []) else 0
    
    feature_dict = {
        'distance_km': ngo.get('distance_km', 0),
        'food_type_encoded': food_encoded,
        'quantity_kg': donation['quantity_kg'],
        'expiry_hours': donation['expiry_hours'],
        'ngo_capacity': ngo['capacity'],
        'ngo_remaining_capacity': ngo['remaining_capacity'],
        'ngo_acceptance_rate': ngo['acceptance_rate'],
        'donor_reliability_score': donation.get('donor_reliability_score', 85),
        'ngo_availability': ngo.get('availability', 1),
        'food_type_match': food_match
    }
    
    arr = [feature_dict[f] for f in feature_names]
    scaled_arr = scaler.transform([arr])
    return scaled_arr

def generate_reasons(donation, ngo, score):
    reasons = []
    if ngo.get('distance_km', 0) < 5:
        reasons.append("NGO is very close to the donation location.")
    if ngo['remaining_capacity'] >= donation['quantity_kg'] * 3:
        reasons.append("NGO has high remaining capacity.")
    if donation['food_type'] in ngo.get('accepted_foods', []):
        reasons.append(f"NGO directly accepts {donation['food_type']}.")
    if ngo['acceptance_rate'] > 0.85:
        reasons.append("NGO has a high historical acceptance rate.")
    if not reasons:
        reasons.append("Good overall match based on historical data.")
    return reasons

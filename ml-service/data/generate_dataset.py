import pandas as pd
import numpy as np
import random
import math
import os

def haversine(lat1, lon1, lat2, lon2):
    R = 6371 # km
    dlat = math.radians(lat2 - lat1)
    dlon = math.radians(lon2 - lon1)
    a = math.sin(dlat/2) * math.sin(dlat/2) + math.cos(math.radians(lat1)) \
        * math.cos(math.radians(lat2)) * math.sin(dlon/2) * math.sin(dlon/2)
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1-a))
    return R * c

def generate_dataset(num_records=1000):
    np.random.seed(42)
    random.seed(42)

    cities = ['Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Hyderabad', 'Chennai', 'Kolkata', 'Ahmedabad']
    city_coords = {
        'Mumbai': (19.0760, 72.8777), 'Delhi': (28.7041, 77.1025),
        'Bangalore': (12.9716, 77.5946), 'Pune': (18.5204, 73.8567),
        'Hyderabad': (17.3850, 78.4867), 'Chennai': (13.0827, 80.2707),
        'Kolkata': (22.5726, 88.3639), 'Ahmedabad': (23.0225, 72.5714)
    }

    # Restaurants
    rest_types = ['restaurant', 'hotel', 'bakery', 'supermarket', 'cafeteria', 'event']
    restaurants = []
    for i in range(50):
        city = random.choice(cities)
        base_lat, base_lon = city_coords[city]
        restaurants.append({
            'id': f'REST{i+1:03d}',
            'name': f'Restaurant_{i+1}',
            'type': random.choice(rest_types),
            'city': city,
            'lat': base_lat + random.uniform(-0.1, 0.1),
            'lon': base_lon + random.uniform(-0.1, 0.1),
            'reliability': np.clip(np.random.normal(85, 10), 50, 100)
        })

    # NGOs
    ngo_names = ['Feeding India Foundation', 'Roti Bank Mumbai', 'Akshaya Patra', 'Robin Hood Army', 'Annakshetra', 'Maitri Foundation']
    food_options = ['cooked', 'raw', 'bakery', 'dairy', 'fruits', 'vegetables', 'packaged', 'beverages']
    ngos = []
    for i in range(20):
        city = random.choice(cities)
        base_lat, base_lon = city_coords[city]
        ngos.append({
            'id': f'NGO{i+1:03d}',
            'name': random.choice(ngo_names) + f" {city}",
            'city': city,
            'lat': base_lat + random.uniform(-0.15, 0.15),
            'lon': base_lon + random.uniform(-0.15, 0.15),
            'capacity': random.randint(50, 500),
            'acceptance_rate': np.clip(np.random.beta(8, 2), 0.5, 0.99),
            'accepted_foods': random.sample(food_options, k=random.randint(3, 8))
        })

    records = []
    for i in range(num_records):
        rest = random.choice(restaurants)
        ngo = random.choice(ngos)
        
        dist = haversine(rest['lat'], rest['lon'], ngo['lat'], ngo['lon'])
        
        food_types = ['cooked', 'raw', 'bakery', 'dairy', 'fruits', 'vegetables', 'packaged', 'beverages']
        weights = [0.35, 0.10, 0.15, 0.05, 0.10, 0.10, 0.10, 0.05]
        food = random.choices(food_types, weights=weights)[0]
        
        if food in ['bakery', 'fruits', 'vegetables']:
            veg_nonveg = random.choices(['veg', 'nonveg'], weights=[0.9, 0.1])[0]
        elif food in ['cooked', 'dairy']:
            veg_nonveg = random.choices(['veg', 'nonveg'], weights=[0.6, 0.4])[0]
        else:
            veg_nonveg = random.choices(['veg', 'nonveg'], weights=[0.7, 0.3])[0]
            
        if rest['type'] == 'event': q = random.uniform(50, 200)
        elif rest['type'] == 'supermarket': q = random.uniform(20, 100)
        elif rest['type'] == 'hotel': q = random.uniform(10, 60)
        elif rest['type'] == 'restaurant': q = random.uniform(5, 40)
        elif rest['type'] == 'bakery': q = random.uniform(3, 25)
        else: q = random.uniform(5, 30)
        
        meals = int(q * random.uniform(2, 5))
        
        exp_ranges = {'cooked': (2,8), 'raw': (12,48), 'bakery': (6,24), 'dairy': (4,12), 
                      'fruits': (24,72), 'vegetables': (12,36), 'packaged': (48,168), 'beverages': (24,72)}
        exp_h = random.uniform(*exp_ranges[food])
        
        rem_cap = ngo['capacity'] * random.uniform(0.1, 0.9)
        hours_match = random.choices([0, 1], weights=[0.1, 0.9])[0]
        
        dist_score = max(0, 1 - dist/30)
        cap_score = min(1, rem_cap / (q * 3))
        food_match_score = 1 if food in ngo['accepted_foods'] else 0.2
        avail_score = random.choices([0, 1], weights=[0.15, 0.85])[0]
        
        rec_score = (dist_score * 0.25 + cap_score * 0.20 + food_match_score * 0.15 + 
                     hours_match * 0.15 + ngo['acceptance_rate'] * 0.10 + 
                     (rest['reliability']/100) * 0.10 + avail_score * 0.05) * 100
        rec_score += np.random.normal(0, 3)
        rec_score = np.clip(rec_score, 0, 100)
        
        del_status = random.choices(['completed', 'cancelled', 'expired'], weights=[0.75, 0.15, 0.10])[0]
        del_time = dist * 3 + random.uniform(5, 15)
        
        records.append({
            'donation_id': f'DON{i+1:05d}',
            'restaurant_id': rest['id'],
            'restaurant_name': rest['name'],
            'restaurant_type': rest['type'],
            'restaurant_city': rest['city'],
            'ngo_id': ngo['id'],
            'ngo_name': ngo['name'],
            'ngo_city': ngo['city'],
            'distance_km': round(dist, 2),
            'food_type': food,
            'food_category(veg/nonveg)': veg_nonveg,
            'veg_nonveg': veg_nonveg,
            'quantity_kg': round(q, 2),
            'meals': meals,
            'expiry_hours': round(exp_h, 2),
            'ngo_capacity': ngo['capacity'],
            'ngo_current_load': round(ngo['capacity'] - rem_cap, 2),
            'ngo_remaining_capacity': round(rem_cap, 2),
            'ngo_acceptance_rate': round(ngo['acceptance_rate'], 3),
            'ngo_availability': avail_score,
            'food_type_match': 1 if food in ngo['accepted_foods'] else 0,
            'hours_match': hours_match,
            'donor_reliability_score': round(rest['reliability'], 2),
            'delivery_status': del_status,
            'delivery_time_min': round(del_time, 2),
            'recommendation_score': round(rec_score, 2)
        })
        
    df = pd.DataFrame(records)
    os.makedirs(os.path.dirname('c:/Users/DEBRUPA/web-dev/ResQFood/ml-service/data/donation_dataset.csv'), exist_ok=True)
    df.to_csv('c:/Users/DEBRUPA/web-dev/ResQFood/ml-service/data/donation_dataset.csv', index=False)
    print("Dataset generated and saved.")
    print(df.describe())

if __name__ == "__main__":
    generate_dataset()

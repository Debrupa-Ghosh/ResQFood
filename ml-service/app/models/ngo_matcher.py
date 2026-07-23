from app.utils.preprocessing import load_model, preprocess_input, generate_reasons

class NgoMatcher:
    def __init__(self):
        self.model, self.encoders, self.scaler, self.metadata = load_model()
        self.ready = self.model is not None

    def predict(self, donation, ngos):
        if not self.ready:
            raise Exception("Model not loaded. Please train the model first.")
            
        features = self.metadata['feature_names']
        recommendations = []
        
        for ngo in ngos:
            X = preprocess_input(donation, ngo, self.encoders, self.scaler, features)
            score = self.model.predict(X)[0]
            reasons = generate_reasons(donation, ngo, score)
            
            recommendations.append({
                'ngo_id': ngo['id'],
                'ngo_name': ngo.get('name', 'Unknown'),
                'score': float(score),
                'reasons': reasons
            })
            
        recommendations.sort(key=lambda x: x['score'], reverse=True)
        return recommendations[:3]

# ResQFood ML Service

This is the machine learning microservice for ResQFood, an AI-powered food donation platform. It provides recommendations for matching food donations from restaurants with the best suited NGOs.

## Setup Instructions

1. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

2. **Generate Synthetic Dataset:**
   Generate the 1000-record dataset simulating food donation matching data:
   ```bash
   python data/generate_dataset.py
   ```

3. **Train Model:**
   Train the Random Forest Regressor on the generated dataset and save it:
   ```bash
   python train.py
   ```

4. **Run FastAPI Service:**
   Start the microservice:
   ```bash
   uvicorn app.main:app --reload --port 8000
   ```

## Endpoints
- `GET /`: Health check.
- `GET /api/model-info`: Returns metadata about the trained model.
- `POST /api/match`: Accepts a donation and a list of NGOs, returns top 3 recommended matches.

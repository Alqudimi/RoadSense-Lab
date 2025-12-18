import os
import numpy as np
from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.responses import HTMLResponse, FileResponse
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
import io
import tensorflow as tf

app = FastAPI(title="Street Classifier API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

LABELS = [
    "Broken Roads",
    "Speed Bumps", 
    "Traffic Jam",
    "Car Accidents",
    "Safe Streets",
    "Street Trash"
]

LABEL_ICONS = {
    "Broken Roads": "fa-road-circle-exclamation",
    "Speed Bumps": "fa-car-bump",
    "Traffic Jam": "fa-traffic-light",
    "Car Accidents": "fa-car-burst",
    "Safe Streets": "fa-road",
    "Street Trash": "fa-trash"
}

LABEL_COLORS = {
    "Broken Roads": "#e74c3c",
    "Speed Bumps": "#f39c12",
    "Traffic Jam": "#9b59b6",
    "Car Accidents": "#c0392b",
    "Safe Streets": "#27ae60",
    "Street Trash": "#8e44ad"
}

model = None

def load_model():
    global model
    if model is None:
        model_path = "model/best_model.keras"
        if os.path.exists(model_path):
            model = tf.keras.models.load_model(model_path)
            print("Model loaded successfully!")
        else:
            raise FileNotFoundError(f"Model not found at {model_path}")
    return model

def preprocess_image(image_bytes):
    img = Image.open(io.BytesIO(image_bytes))
    if img.mode != 'RGB':
        img = img.convert('RGB')
    img = img.resize((224, 224))
    img_array = np.array(img) / 255.0
    img_array = np.expand_dims(img_array, axis=0)
    return img_array

@app.on_event("startup")
async def startup_event():
    try:
        load_model()
    except Exception as e:
        print(f"Warning: Could not load model on startup: {e}")

@app.get("/", response_class=HTMLResponse)
async def root():
    return FileResponse("static/index.html")

@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "model_loaded": model is not None}

@app.get("/api/labels")
async def get_labels():
    return {
        "labels": LABELS,
        "icons": LABEL_ICONS,
        "colors": LABEL_COLORS
    }

@app.post("/api/predict")
async def predict(file: UploadFile = File(...)):
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image")
    
    try:
        contents = await file.read()
        img_array = preprocess_image(contents)
        
        loaded_model = load_model()
        predictions = loaded_model.predict(img_array, verbose=0)
        
        results = []
        for i, (label, prob) in enumerate(zip(LABELS, predictions[0])):
            results.append({
                "label": label,
                "probability": float(prob),
                "percentage": round(float(prob) * 100, 2),
                "icon": LABEL_ICONS[label],
                "color": LABEL_COLORS[label]
            })
        
        results.sort(key=lambda x: x["probability"], reverse=True)
        
        top_prediction = results[0]
        
        return {
            "success": True,
            "top_prediction": top_prediction,
            "all_predictions": results,
            "filename": file.filename
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

app.mount("/static", StaticFiles(directory="static"), name="static")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=5000)

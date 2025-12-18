# 🛣️ Street Classifier - RoadSense Lab

> **AI-Powered Street Image Classification System**  
> *Intelligent analysis of street conditions using deep learning*

[![GitHub](https://img.shields.io/badge/GitHub-Alqudimi-181717?style=flat-square&logo=github)](https://github.com/Alqudimi/RoadSense-Lab)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)
[![Python](https://img.shields.io/badge/Python-3.11+-blue?style=flat-square&logo=python)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.125+-009688?style=flat-square&logo=fastapi)](https://fastapi.tiangeo.com/)
[![TensorFlow](https://img.shields.io/badge/TensorFlow-2.20+-FF6F00?style=flat-square&logo=tensorflow)](https://www.tensorflow.org/)

---

## 📋 Table of Contents

- [About](#-about)
- [Features](#-features)
- [Categories](#-categories)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Installation](#-installation)
- [Usage](#-usage)
- [API Documentation](#-api-documentation)
- [Screenshots](#-screenshots)
- [Development](#-development)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)

---

## 📖 About

**Street Classifier** is an advanced AI-powered system designed to analyze and classify street images into six distinct categories. Using a trained convolutional neural network (CNN), it provides real-time predictions about street conditions with high accuracy.

The application features a modern, intuitive web interface with Arabic language support, smooth animations, and professional UI/UX design. Perfect for urban management, traffic monitoring, and infrastructure analysis.

### 🎯 Key Objective
To provide an intelligent, automated solution for classifying street conditions, enabling city planners and traffic authorities to make data-driven decisions about infrastructure maintenance and safety improvements.

---

## ✨ Features

- 🤖 **AI-Powered Classification** - Deep learning model trained on 1000+ street images
- 🌍 **Arabic Language Support** - Full RTL (Right-to-Left) interface
- 🎨 **Modern UI Design** - Glassmorphism design with smooth animations
- 📱 **Responsive Layout** - Works seamlessly on desktop, tablet, and mobile
- 🎵 **Audio Feedback** - Interactive sound effects for better UX
- 📊 **Confidence Scores** - View prediction confidence for all categories
- 🖼️ **Drag & Drop Upload** - Easy image selection interface
- ⚡ **Real-Time Analysis** - Instant predictions with progress indicators
- 🎭 **Animated Background** - Floating shapes and particle effects
- 📈 **Visual Confidence Bars** - Animated bar charts showing predictions
- 🌐 **Zero Framework Dependencies** - Pure HTML, CSS, JavaScript frontend
- 🔄 **Model Hot Loading** - No restart needed for updates

---

## 🏷️ Categories

The model classifies street images into six categories:

| Category | Icon | Color | Description |
|----------|------|-------|-------------|
| 🛣️ **Broken Roads** | ⚠️ | Red (#e74c3c) | Damaged pavement and potholes |
| 🚗 **Speed Bumps** | 🚧 | Orange (#f39c12) | Speed reduction structures |
| 🚦 **Traffic Jam** | 🚗 | Purple (#9b59b6) | Congestion and heavy traffic |
| 💥 **Car Accidents** | ⛔ | Dark Red (#c0392b) | Accident scenes and debris |
| ✅ **Safe Streets** | ✓ | Green (#27ae60) | Well-maintained roads |
| 🗑️ **Street Trash** | 🗑️ | Violet (#8e44ad) | Debris and litter |

---

## 🛠️ Tech Stack

### Backend
- **Framework**: [FastAPI](https://fastapi.tiangeo.com/) - Modern, fast web framework
- **Server**: [Uvicorn](https://www.uvicorn.org/) - ASGI server
- **ML**: [TensorFlow](https://www.tensorflow.org/) - Deep learning library
- **Image Processing**: [Pillow](https://python-pillow.org/) - Python imaging library
- **Language**: Python 3.11+

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with animations
- **JavaScript (ES6+)** - Interactive functionality
- **No Frameworks** - Pure vanilla implementation

### Model
- **Type**: Convolutional Neural Network (CNN)
- **Framework**: Keras (TensorFlow)
- **Input Size**: 224x224 pixels (RGB)
- **Output**: 6-class probability distribution
- **Format**: .keras (Keras native format)

---

## 📁 Project Structure

```
RoadSense-Lab/
├── 📄 main.py                    # FastAPI application entry point
├── 📁 model/
│   └── best_model.keras          # Trained Keras model (224x224 RGB)
├── 📁 static/
│   ├── index.html                # Frontend HTML (Arabic RTL)
│   ├── styles.css                # Modern CSS with animations
│   └── script.js                 # Interactive JavaScript
├── 📁 notebook/
│   └── Street_Classifier.ipynb   # Model training notebook
├── 📄 label.csv                  # Training data with labels
├── 📄 requirements.txt           # Python dependencies
├── 📄 README.md                  # This file
├── 📄 CONTRIBUTING.md            # Contribution guidelines
├── 📄 CODE_OF_CONDUCT.md        # Community guidelines
├── 📄 CHANGELOG.md              # Version history
├── 📄 LICENSE                    # MIT License
└── 📄 .gitignore                # Git ignore patterns
```

---

## 🚀 Installation

### Prerequisites
- Python 3.11 or higher
- pip or uv package manager
- 2GB free disk space (for model)

### Quick Start

1. **Clone the Repository**
```bash
git clone https://github.com/Alqudimi/RoadSense-Lab.git
cd RoadSense-Lab
```

2. **Create Virtual Environment** (Optional but recommended)
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. **Install Dependencies**
```bash
pip install -r requirements.txt
```

Or using uv:
```bash
uv add -r requirements.txt
```

4. **Run the Application**
```bash
python main.py
```

5. **Access the Application**
Open your browser and navigate to:
```
http://localhost:5000
```

---

## 💻 Usage

### Web Interface

1. **Open the Application**
   - Navigate to `http://localhost:5000`

2. **Upload an Image**
   - Click the upload area or drag & drop a street image
   - Supported formats: JPG, PNG, JPEG

3. **Analyze**
   - Click the "تحليل الصورة" (Analyze Image) button
   - Wait for the AI to process the image

4. **View Results**
   - See the top prediction with confidence score
   - View all predictions with visual bars
   - Click "تحليل صورة جديدة" (Analyze New Image) to restart

### Python API Usage

```python
import requests
from pathlib import Path

# Upload an image
image_path = Path("path/to/street_image.jpg")
with open(image_path, "rb") as f:
    files = {"file": f}
    response = requests.post("http://localhost:5000/api/predict", files=files)

# Get results
result = response.json()
print(f"Top Prediction: {result['top_prediction']['label']}")
print(f"Confidence: {result['top_prediction']['percentage']}%")
print("\nAll Predictions:")
for pred in result['all_predictions']:
    print(f"  {pred['label']}: {pred['percentage']}%")
```

---

## 📡 API Documentation

### Health Check
**GET** `/api/health`

Check if the API is running and model is loaded.

**Response:**
```json
{
  "status": "healthy",
  "model_loaded": true
}
```

---

### Get Labels
**GET** `/api/labels`

Retrieve all available classification labels with icons and colors.

**Response:**
```json
{
  "labels": [
    "Broken Roads",
    "Speed Bumps",
    "Traffic Jam",
    "Car Accidents",
    "Safe Streets",
    "Street Trash"
  ],
  "icons": {
    "Broken Roads": "fa-road-circle-exclamation",
    "Speed Bumps": "fa-car-bump",
    ...
  },
  "colors": {
    "Broken Roads": "#e74c3c",
    "Speed Bumps": "#f39c12",
    ...
  }
}
```

---

### Predict
**POST** `/api/predict`

Analyze an uploaded street image and get classification predictions.

**Request:**
```bash
curl -X POST "http://localhost:5000/api/predict" \
  -H "Content-Type: multipart/form-data" \
  -F "file=@path/to/image.jpg"
```

**Response:**
```json
{
  "success": true,
  "filename": "image.jpg",
  "top_prediction": {
    "label": "Broken Roads",
    "probability": 0.87,
    "percentage": 87.0,
    "icon": "fa-road-circle-exclamation",
    "color": "#e74c3c"
  },
  "all_predictions": [
    {
      "label": "Broken Roads",
      "probability": 0.87,
      "percentage": 87.0,
      "icon": "fa-road-circle-exclamation",
      "color": "#e74c3c"
    },
    ...
  ]
}
```

---

## 📸 Screenshots

### 🖥️ Desktop Interface
- Modern glassmorphism design
- Animated floating background shapes
- Interactive upload area with drag & drop
- Real-time result display with animated bars

### 📱 Mobile Interface
- Fully responsive layout
- Touch-friendly interface
- Optimized for smaller screens
- All features accessible on mobile

---

## 👨‍💻 Development

### Prerequisites
- Python 3.11+
- Git
- Basic understanding of FastAPI and TensorFlow

### Setting Up Development Environment

1. **Clone and Install**
```bash
git clone https://github.com/Alqudimi/RoadSense-Lab.git
cd RoadSense-Lab
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

2. **Run in Development Mode**
```bash
python main.py
```

3. **Access Development Server**
```
http://localhost:5000
```

### Project Architecture

```
Request Flow:
┌─────────────────┐
│  User Browser   │
│  (HTML/CSS/JS)  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  FastAPI Server │
│  (Port 5000)    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  TensorFlow     │
│  Keras Model    │
└─────────────────┘
```

### Key Files to Understand

- **main.py** - FastAPI routes and model loading
- **static/index.html** - Frontend structure
- **static/styles.css** - UI styling and animations
- **static/script.js** - Frontend interactivity
- **model/best_model.keras** - Trained classification model

---

## 🤝 Contributing

We welcome contributions from the community! Please follow these guidelines:

### How to Contribute

1. **Fork the Repository**
```bash
git clone https://github.com/YOUR_USERNAME/RoadSense-Lab.git
```

2. **Create a Feature Branch**
```bash
git checkout -b feature/amazing-feature
```

3. **Make Your Changes**
- Follow PEP 8 for Python code
- Use meaningful commit messages
- Add comments for complex logic

4. **Test Your Changes**
- Test locally before committing
- Ensure API endpoints work correctly

5. **Commit Your Changes**
```bash
git commit -m "Add amazing feature: description"
```

6. **Push to Your Fork**
```bash
git push origin feature/amazing-feature
```

7. **Open a Pull Request**
- Describe your changes clearly
- Link relevant issues
- Include any related screenshots

See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines.

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2025 Abdulaziz Alqudimi

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files...
```

---

## 📞 Contact & Support

### Developer
**Abdulaziz Alqudimi**

- 📧 Email: [eng7mi@gmail.com](mailto:eng7mi@gmail.com)
- 🐙 GitHub: [@Alqudimi](https://github.com/Alqudimi)
- 🌐 Repository: [RoadSense-Lab](https://github.com/Alqudimi/RoadSense-Lab)

### Support

- 🐛 **Found a Bug?** - [Open an Issue](https://github.com/Alqudimi/RoadSense-Lab/issues)
- 💡 **Have a Suggestion?** - [Create a Discussion](https://github.com/Alqudimi/RoadSense-Lab/discussions)
- 📚 **Need Help?** - Check [Discussions](https://github.com/Alqudimi/RoadSense-Lab/discussions)

---

## 📊 Dataset Source

Training Dataset: [Street Data Collection](https://drive.google.com/file/d/1nRdMx0svtTu2HbTttwvqsnV6s4x3Wa9a/view?usp=drivesdk)

---

## 🙏 Acknowledgments

- 🎓 TensorFlow and Keras teams for excellent ML frameworks
- 🚀 FastAPI for the amazing web framework
- 🎨 Font Awesome for beautiful icons
- 📱 Community members for feedback and contributions

---

## 📈 Roadmap

- [ ] Model optimization and quantization
- [ ] Mobile app (React Native/Flutter)
- [ ] Real-time video stream analysis
- [ ] Advanced analytics dashboard
- [ ] Multi-language support expansion
- [ ] Model versioning and updates
- [ ] Batch processing API
- [ ] Confidence threshold adjustments

---

## 📄 Additional Resources

- 📖 [FastAPI Documentation](https://fastapi.tiangeo.com/)
- 🧠 [TensorFlow Documentation](https://www.tensorflow.org/)
- 🐍 [Python Best Practices](https://pep8.org/)
- 🎨 [CSS Animations Guide](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Animations)

---

<div align="center">

### ⭐ If you found this project helpful, please consider giving it a star! ⭐

**Happy Coding!** 🚀

</div>

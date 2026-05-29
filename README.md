\# Backend - AI Document Classifier



This is the backend part of the AI Document Classifier project.  

It is built using FastAPI and Machine Learning to classify uploaded documents into predefined categories.



\---



\## Backend Features



\- Accept document uploads

\- Supports PDF, DOCX, and TXT files

\- Extract text from documents

\- Preprocess text data

\- Load trained machine learning model

\- Predict document category

\- Return prediction result and confidence score

\- Store classification history using SQLite



\---



\## Backend Tech Stack



\- Python

\- FastAPI

\- Uvicorn

\- scikit-learn

\- Pandas

\- NumPy

\- Joblib

\- PyMuPDF

\- python-docx

\- SQLite

\- SQLAlchemy



\---



\## Backend Folder Structure



```txt

backend/

│

├── app/

│   ├── routes/

│   │   ├── predict\_routes.py

│   │   ├── upload\_routes.py

│   │   └── history\_routes.py

│   │

│   ├── services/

│   │   ├── text\_extractor.py

│   │   ├── prediction\_service.py

│   │   └── history\_service.py

│   │

│   ├── models/

│   │   └── history\_model.py

│   │

│   ├── database/

│   │   ├── db.py

│   │   └── document\_history.db

│   │

│   ├── schemas/

│   │   └── prediction\_schema.py

│   │

│   └── main.py

│

├── ml/

│   ├── dataset/

│   │   └── documents.csv

│   │

│   ├── notebooks/

│   │   └── document\_classifier\_training.ipynb

│   │

│   ├── trained\_models/

│   │   ├── document\_classifier.pkl

│   │   └── vectorizer.pkl

│   │

│   ├── train\_model.py

│   ├── evaluate\_model.py

│   └── preprocessing.py

│

├── uploads/

├── requirements.txt

└── README.md


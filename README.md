# NanoPredict AI

**Research Title:** *AI-Enhanced Biomaterials for Cancer Therapy: A Machine Learning-Based Predictive Framework for Analysing Off-Target Nanoparticle Accumulation and Biodistribution.*

NanoPredict AI is a dual-module biomedical AI research dashboard featuring two **completely independent** machine learning models trained on real peer-reviewed open-science datasets:

1. **Module A — Tissue Image Classification (MobileNetV2 Transfer Learning)**
   - Upload H&E histopathology images (JPG/PNG) or test held-out patches directly in the browser.
   - Binary classification: **Normal Tissue (`NORM`)** vs **Tumour Tissue (`TUM`)**.
   - Real held-out evaluation metrics, interactive Plotly confusion matrix, ROC curve, and epoch convergence plots.
   - Dataset: **MedMNIST v2 — PathMNIST** (derived from `NCT-CRC-HE-100K`, Kather et al., 2019, *PLOS Medicine*; Yang et al., 2023, *Scientific Data*).

2. **Module B — Nanoparticle Biodistribution Prediction (Random Forest Regression)**
   - Input descriptors: **particle size (nm)**, **surface charge / zeta potential (mV)**, **shape**, **composition**, **surface coating**, and **targeting ligand**.
   - Predicts **tumour tissue accumulation**, **normal tissue accumulation**, and **potential off-target accumulation** with tree-ensemble P10–P90 uncertainty intervals.
   - Includes side-by-side formulation comparison, sensitivity sweeps, MDI & permutation feature importance, empirical dataset charts, and CSV/JSON export.
   - Dataset: **Nano-Tumor Database (Version 2023)** (`UFPBPK/Nano-Tumor-Database-Version2023` — *"Meta-Analysis of Nanoparticle Distribution in Tumors and Major Organs in Tumor-Bearing Mice"*).

> **Important Scientific Disclaimer:** NanoPredict AI is a computational research prototype and **is not clinically validated**. Predictions must not be used for medical diagnosis, clinical decision-making, or therapeutic dosing.

---

## Quick Launch (Single Command — Beginner Friendly)

Double-click **`start.bat`**, or run in PowerShell from the project root:

```powershell
.\start.bat
```

Or run the backend server directly (serves both the FastAPI API and the built React frontend):

```powershell
cd backend
.\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

Then open: **http://127.0.0.1:8000**

Interactive API docs (Swagger): **http://127.0.0.1:8000/docs**

---

## Developer Mode (Optional: Separate React Dev Server)

Terminal 1 (Backend):
```powershell
cd backend
.\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

Terminal 2 (Frontend):
```powershell
cd frontend
npm.cmd run dev
```

Frontend dev URL: **http://localhost:5173**

---

## Re-running Model Training Independently

```powershell
cd backend
.\.venv\Scripts\python.exe training\prepare_and_train_biodist.py
.\.venv\Scripts\python.exe training\prepare_and_train_tissue.py
```

Both scripts save independent artifacts in `backend/models/`:
- Module A: `tissue_mobilenetv2.keras`, `tissue_metrics.json`
- Module B: `biodist_rf.joblib`, `biodist_metrics.json`

---

## Project Layout

```
NanoPredict_AI/
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI app + SPA static serving
│   │   ├── schemas.py           # Pydantic API models
│   │   └── services/
│   │       ├── tissue_model.py  # Independent MobileNetV2 service
│   │       └── biodist_model.py # Independent Random Forest service
│   ├── training/
│   │   ├── prepare_and_train_tissue.py
│   │   └── prepare_and_train_biodist.py
│   ├── data/                    # Raw open-science datasets, curated CSV, held-out test samples
│   ├── models/                  # Trained .keras, .joblib, and real metrics JSON
│   └── requirements.txt
├── frontend/
│   ├── src/                     # React 18 + Tailwind + Plotly dashboard
│   └── dist/                    # Pre-built production bundle served by FastAPI
├── start.bat
└── README.md
```

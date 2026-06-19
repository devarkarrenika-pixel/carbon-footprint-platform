from fastapi import FastAPI
import numpy as np
from sklearn.linear_model import LinearRegression

app = FastAPI()

X = np.array([[1],[2],[3],[4]])
y = np.array([60,55,50,45])

model = LinearRegression().fit(X,y)

@app.get("/predict")
def predict(week:int):
    return {"prediction": float(model.predict([[week]])[0])}
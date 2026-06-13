import pandas as pd
from sklearn.preprocessing import LabelEncoder
from sklearn.linear_model import LinearRegression
import pickle

data = pd.read_csv("crops.csv")

encoder = LabelEncoder()
data["Crop_Encoded"] = encoder.fit_transform(data["Crop"])

X = data[["Crop_Encoded"]]
y = data["Price"]

model = LinearRegression()
model.fit(X, y)

pickle.dump(model, open("model.pkl", "wb"))
pickle.dump(encoder, open("encoder.pkl", "wb"))

print("MODEL TRAINED SUCCESSFULLY")
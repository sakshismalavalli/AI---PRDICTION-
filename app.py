from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle

app = Flask(__name__)
CORS(app)

model = pickle.load(open("model.pkl", "rb"))
encoder = pickle.load(open("encoder.pkl", "rb"))

@app.route("/predict", methods=["POST"])
def predict():
    crop = request.json["crop"]

    crop_encoded = encoder.transform([crop])[0]
    prediction = model.predict([[crop_encoded]])[0]

    return jsonify({
        "crop": crop,
        "predicted_price": round(prediction, 2)
    })

if __name__ == "__main__":
    app.run(debug=True)
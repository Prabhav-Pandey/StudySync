from flask import Flask, request, jsonify
from flask_cors import CORS

from sklearn.metrics.pairwise import cosine_similarity

import numpy as np

app = Flask(__name__)

CORS(app)

@app.route("/match", methods=["POST"])
def match_users():

    data = request.json

    current_user = data["currentUser"]
    target_user = data["targetUser"]

    current_vector = np.array([[
        current_user["studyHours"],
        current_user["groupStudy"],
        current_user["consistency"],
        current_user["nightOwl"],
        current_user["competitive"]
    ]])

    target_vector = np.array([[
        target_user["studyHours"],
        target_user["groupStudy"],
        target_user["consistency"],
        target_user["nightOwl"],
        target_user["competitive"]
    ]])

    similarity = cosine_similarity(
        current_vector,
        target_vector
    )[0][0]

    percentage = round(similarity * 100)

    return jsonify({
        "matchPercentage": percentage
    })

if __name__ == "__main__":

    app.run(
        host="0.0.0.0",
        port=5000
    )
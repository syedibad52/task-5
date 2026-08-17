from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS so the Node.js frontend can communicate


@app.route("/")
def home():
    return jsonify({
        "message": "Flask Backend is Running!",
        "status": "healthy",
        "endpoints": {
            "POST /submit": "Submit form data (name, email, message)"
        }
    })


@app.route("/submit", methods=["POST"])
def submit():
    data = request.get_json()

    name = data.get("name", "").strip()
    email = data.get("email", "").strip()
    message = data.get("message", "").strip()

    # Validate input
    if not name or not email or not message:
        return jsonify({
            "success": False,
            "error": "All fields (name, email, message) are required."
        }), 400

    # Process the form data
    print(f"Received submission - Name: {name}, Email: {email}, Message: {message}")

    return jsonify({
        "success": True,
        "message": "Form submitted successfully!",
        "data": {
            "name": name,
            "email": email,
            "message": message
        }
    })


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)

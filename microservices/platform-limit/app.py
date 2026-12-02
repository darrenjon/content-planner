from flask import Flask, request

app = Flask(__name__)

PORT = 5003

PLATFORM_LIMITS = {
    "x": 280,
    "threads": 500,
    "linkedin": 3000,
    "instagram": 2200,
    "facebook": 63206,
}


def error(message):
    return {"status": "error", "message": message}, 400


@app.route("/check", methods=["POST"])
def check():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return error('Request body must be a JSON object like {"text": "...", "platform": "x"}.')

    text = data.get("text")
    platform = data.get("platform")
    if not isinstance(text, str):
        return error('The "text" field must be a string.')
    if not isinstance(platform, str) or platform.lower() not in PLATFORM_LIMITS:
        return error("Unknown platform. Supported: " + ", ".join(PLATFORM_LIMITS))

    platform = platform.lower()
    limit = PLATFORM_LIMITS[platform]
    remaining = limit - len(text)
    return {
        "status": "success",
        "platform": platform,
        "limit": limit,
        "characters": len(text),
        "remaining": remaining,
        "within_limit": remaining >= 0,
    }


if __name__ == "__main__":
    app.run(port=PORT)
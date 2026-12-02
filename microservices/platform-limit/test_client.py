import requests

URL = "http://127.0.0.1:5003/check"


def post(body):
    return requests.post(URL, json=body)


res = post({"text": "new blog post!", "platform": "x"})
assert res.json() == {
    "status": "success",
    "platform": "x",
    "limit": 280,
    "characters": 14,
    "remaining": 266,
    "within_limit": True,
}

res = post({"text": "a" * 281, "platform": "x"})
assert res.status_code == 200
assert res.json()["remaining"] == -1
assert res.json()["within_limit"] is False

res = post({"text": "hi", "platform": "LinkedIn"})
assert res.json()["platform"] == "linkedin"

res = post({"text": "hi", "platform": "tiktok"})
assert res.status_code == 400

res = post({"text": 123, "platform": "x"})
assert res.status_code == 400

print("All tests passed")
# platform_limit

A microservice that checks a text against a social media platform's character limit.

## Requirements

* Python 3
* Flask
* requests (only for `test_client.py`)

## Setup

Create and activate a virtual environment, then install Flask and run the service:

```
python3 -m venv .venv
source .venv/bin/activate
pip install flask
python app.py
```

Runs at `http://localhost:5003`.

To run the test client, open a second terminal, activate the same environment and run:

```
pip install requests
python test_client.py
```

If you use uv: `uv sync`, then `uv run python app.py`.

## How to REQUEST data

Send an HTTP POST request to `/check` with a JSON body.

* `text`: the text to check (string)
* `platform`: one of `x`, `threads`, `linkedin`, `instagram`, `facebook` (not case-sensitive)

```
import requests

response = requests.post(
    "http://localhost:5003/check",
    json={"text": "new blog post!", "platform": "x"},
)
```

## How to RECEIVE data

The service returns JSON.

```
data = response.json()
print(data["remaining"])
```

Example response (200):

```
{
  "status": "success",
  "platform": "x",
  "limit": 280,
  "characters": 14,
  "remaining": 266,
  "within_limit": true
}
```

If the text is over the limit, `remaining` is negative and `within_limit` is `false`. This is not an error.

Invalid input returns 400 with `{"status": "error", "message": "..."}`.
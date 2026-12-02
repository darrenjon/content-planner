"""HTTP calls to the microservices. The only place that knows their URLs."""

import httpx

DATETIME_URL = "http://127.0.0.1:5001/datetime"
TEXT_STATS_URL = "http://127.0.0.1:8000/text_stats"
PLATFORM_LIMIT_URL = "http://127.0.0.1:5003/check"
TIME_AGO_URL = "http://127.0.0.1:5004/time_ago"

client = httpx.Client(timeout=1)


def call(method: str, url: str, **kwargs) -> dict | None:
    """Return the response JSON, or None on any failure."""
    print(f"--> {method} {url} {kwargs.get('params') or kwargs.get('json')}")
    try:
        res = client.request(method, url, **kwargs)
        print(f"<-- {res.status_code} {res.text.strip()}")
        return res.json() if res.status_code == 200 else None
    except (httpx.HTTPError, ValueError) as e:
        print(f"<-- failed: {e!r}")
        return None


def format_date(iso: str) -> str | None:
    data = call("GET", DATETIME_URL, params={"value": iso})
    return data.get("readable") if data else None


def text_stats(text: str) -> dict | None:
    data = call("POST", TEXT_STATS_URL, json={"text": text})
    return {"characters": data["characters"], "words": data["words"]} if data else None


def check_limit(text: str, platform: str) -> dict | None:
    data = call("POST", PLATFORM_LIMIT_URL, json={"text": text, "platform": platform})
    keys = ("platform", "limit", "remaining", "within_limit")
    return {key: data[key] for key in keys} if data else None


def time_ago(iso: str) -> str | None:
    data = call("POST", TIME_AGO_URL, json={"timestamp": iso})
    return data.get("time_ago") if data else None

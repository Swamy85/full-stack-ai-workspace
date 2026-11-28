# app.py
import requests

def fetch_ip_info():
    """Fetches public IP details using the requests package."""
    url = "https://httpbin.org/ip"
    try:
        response = requests.get(url, timeout=5)
        response.raise_for_status()
        data = response.json()
        print(f"Success! Your public IP address is: {data.get('origin')}")
    except requests.RequestException as error:
        print(f"Failed to fetch IP details: {error}")

if __name__ == "__main__":
    fetch_ip_info()
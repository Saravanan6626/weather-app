import requests
from django.conf import settings
from django.http import HttpResponse, JsonResponse

API_KEY = settings.OPENWEATHER_API_KEY

def home(request):
    return HttpResponse("Hello! my weather backend is running.")

def about(request):
    return HttpResponse("Hello! I'am Saravanan.")


def get_weather(request):
    city = request.GET.get('city', 'Chennai')

    url = "https://api.openweathermap.org/data/2.5/weather"
    params = {
        "q": city,
        "appid": API_KEY,
        "units": "metric",
    }

    response = requests.get(url, params=params)
    data = response.json()

    if response.status_code != 200:
        return JsonResponse({"error": data.get("message", "Something went wrong")},
                            status=response.status_code)

    result = {
        "city": data["name"],
        "temperature": data["main"]["temp"],
        "feels_like": data["main"]["feels_like"],
        "humidity": data["main"]["humidity"],
        "description": data["weather"][0]["description"],
        "wind_speed": data["wind"]["speed"],
        "country": data["sys"]["country"],
        
    }

    return JsonResponse(result)

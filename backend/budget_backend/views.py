from django.http import HttpResponse

def home(request):
    return HttpResponse("<h1>Budget Backend is Running! 🚀</h1><p>Go to <a href='http://localhost:5173'>http://localhost:5173</a> to use the app.</p><p>API is at <a href='/api/'>/api/</a></p>")

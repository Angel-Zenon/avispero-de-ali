
from django.contrib import admin
from django.urls import path
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)


urlpatterns = [
    path('admin/', admin.site.urls),
    #Endpoint para Login. Recibe {username, password} -> Devuelve {access, refresh}
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    
    # Endpoint para Refresh. Recibe {refresh} -> Devuelve un nuevo {access}
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]

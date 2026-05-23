
from django.contrib import admin
from django.urls import path, include
from rest_framework_simplejwt.views import (
    TokenRefreshView,
)
from apps.users.views import CustomTokenObtainPairView



urlpatterns = [
    path('admin/', admin.site.urls),
    #Endpoint para Login. Recibe {username, password} -> Devuelve {access, refresh}
    path('api/token/', CustomTokenObtainPairView.as_view(), name='token_obtain_pair'),
    
    # Endpoint para Refresh. Recibe {refresh} -> Devuelve un nuevo {access}
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    # Endpoint para consultar app de users
    path('api/users/', include('apps.users.urls')),
    # Endpoint para app de pays
    path('api/pays/', include('apps.pays.urls')),
    # Endpoint para app de asistencias:
    path('api/asistencias/', include('apps.asistencias.urls')),
]

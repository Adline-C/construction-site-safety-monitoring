from django.urls import path
from .views import (
    LoginView, DashboardView, WorkerView, WorkerDetailView,
    EquipmentView, ProjectView, IncidentView, AIDetectView
)

urlpatterns = [
    path('login', LoginView.as_view(), name='login'),
    path('dashboard', DashboardView.as_view(), name='dashboard'),
    path('workers', WorkerView.as_view(), name='workers'),
    path('workers/<int:pk>', WorkerDetailView.as_view(), name='worker-detail'),
    path('equipment', EquipmentView.as_view(), name='equipment'),
    path('projects', ProjectView.as_view(), name='projects'),
    path('incidents', IncidentView.as_view(), name='incidents'),
    path('ai/detect', AIDetectView.as_view(), name='ai-detect'),
]
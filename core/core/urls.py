from django.urls import path
from mainapp import views

urlpatterns = [
    path('', views.home),
    path('verify/', views.verify, name='verify'),
    path('user-info/', views.user_info),
    path('dashboard/', views.dashboard, name='dashboard'),
    path('virtual-doctor/', views.virtual_doctor),
    path('skin/', views.skin),
    path('hair/', views.hair),
    path('period-care/', views.period_care),
    path('pcod-care/', views.pcod_care),
    path('gym-diet/', views.gym_diet),
    path('api/save-consultation/', views.save_consultation, name='save_consultation'),
    path('api/get-consultations/', views.get_consultations, name='get_consultations'),
    path('api/delete-consultation/<int:consultation_id>/', views.delete_consultation, name='delete_consultation'),
    path('api/clear-all-consultations/', views.clear_all_consultations, name='clear_all_consultations'),
    path('api/update-status/<int:consultation_id>/', views.update_consultation_status, name='update_status'),
    path('kids-health/', views.kids_health, name='kids_health'),
    path('download-health-report/', views.generate_health_report, name='health_report'),
]

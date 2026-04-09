from django.db import models
from django.utils import timezone

class UserConsultation(models.Model):
    """Store user consultations with date/time and status"""
    CONSULTATION_TYPES = [
        ('skin', 'Skin Care'),
        ('hair', 'Hair Care'),
        ('doctor', 'Virtual Doctor'),
        ('period', 'Period Care'),
        ('pcod', 'PCOD Care'),
        ('gym', 'Gym & Diet'),
    ]
    
    STATUS_CHOICES = [
        ('pending', 'Pending Review'),
        ('improving', 'Improving'),
        ('same', 'Same'),
        ('worsening', 'Worsening'),
    ]
    
    user_name = models.CharField(max_length=255)
    user_gender = models.CharField(max_length=20)
    user_age = models.IntegerField(null=True, blank=True)
    consultation_type = models.CharField(max_length=20, choices=CONSULTATION_TYPES)
    concern = models.TextField()
    advice = models.TextField()
    language = models.CharField(max_length=10, default='en')
    image_data = models.TextField(null=True, blank=True)  # Base64 encoded image
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')  # Track if it worked
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user_name} - {self.consultation_type} - {self.created_at}"

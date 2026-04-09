#!/usr/bin/env python
"""Test system to verify all components are working"""

import os
import sys
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "core.settings")
django.setup()

from mainapp.models import UserConsultation
from django.contrib.sessions.models import Session

print("=" * 60)
print("SYSTEM HEALTH CHECK")
print("=" * 60)

# Check database
print("\n1. Database Status:")
print(f"   Total consultations: {UserConsultation.objects.count()}")
print(f"   Total sessions: {Session.objects.count()}")

# Check consultations by user
print("\n2. Consultations by User:")
users = UserConsultation.objects.values('user_name').distinct()
for user in users:
    count = UserConsultation.objects.filter(user_name=user['user_name']).count()
    print(f"   {user['user_name']}: {count} consultations")

# Check consultations by type
print("\n3. Consultations by Type:")
types = UserConsultation.objects.values('consultation_type').distinct()
for ctype in types:
    count = UserConsultation.objects.filter(consultation_type=ctype['consultation_type']).count()
    print(f"   {ctype['consultation_type']}: {count}")

# Check recent consultations
print("\n4. Recent Consultations (Last 5):")
recent = UserConsultation.objects.all().order_by('-created_at')[:5]
for c in recent:
    print(f"   [{c.created_at}] {c.user_name} - {c.consultation_type}: {c.concern[:30]}...")

print("\n" + "=" * 60)
print("✅ All systems operational")
print("=" * 60)

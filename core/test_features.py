#!/usr/bin/env python
"""
Quick Test Script for FaceRecognizer App
Tests all new features implemented
"""

import os
import sys
import django

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
django.setup()

from mainapp.models import UserConsultation
from django.utils import timezone

def test_database():
    """Test database model"""
    print("\n✅ Testing Database Model...")
    
    # Create test consultation
    consultation = UserConsultation.objects.create(
        user_name="Test User",
        user_gender="male",
        user_age=25,
        consultation_type="skin",
        concern="acne",
        advice="Keep your face clean and avoid oily food.",
        language="en"
    )
    
    print(f"   ✓ Consultation saved with ID: {consultation.id}")
    print(f"   ✓ Created at: {consultation.created_at}")
    print(f"   ✓ User: {consultation.user_name}")
    print(f"   ✓ Type: {consultation.consultation_type}")
    
    # Verify retrieval
    retrieved = UserConsultation.objects.get(id=consultation.id)
    print(f"   ✓ Retrieved: {retrieved}")
    
    return True

def test_files():
    """Check if all required files exist"""
    print("\n✅ Checking Required Files...")
    
    files_to_check = [
        'core/templates/skin.html',
        'core/templates/hair.html',
        'core/templates/virtual_doctor.html',
        'core/templates/user_info.html',
        'core/static/js/skin.js',
        'core/static/js/hair.js',
        'core/static/js/doctor.js',
        'core/static/js/common.js',
        'mainapp/models.py',
        'mainapp/views.py',
        'core/urls.py',
    ]
    
    base_path = os.getcwd()
    
    for file_path in files_to_check:
        full_path = os.path.join(base_path, file_path)
        if os.path.exists(full_path):
            size = os.path.getsize(full_path)
            print(f"   ✓ {file_path} ({size} bytes)")
        else:
            print(f"   ❌ {file_path} - NOT FOUND")
            return False
    
    return True

def test_models():
    """Test model creation"""
    print("\n✅ Testing Model Fields...")
    
    model_fields = {
        'user_name': 'CharField',
        'user_gender': 'CharField',
        'user_age': 'IntegerField',
        'consultation_type': 'CharField',
        'concern': 'TextField',
        'advice': 'TextField',
        'language': 'CharField',
        'image_data': 'TextField',
        'created_at': 'DateTimeField',
        'updated_at': 'DateTimeField',
    }
    
    model = UserConsultation
    
    for field_name, field_type in model_fields.items():
        try:
            field = model._meta.get_field(field_name)
            print(f"   ✓ {field_name} ({field.__class__.__name__})")
        except Exception as e:
            print(f"   ❌ {field_name} - ERROR: {e}")
            return False
    
    return True

def main():
    print("\n" + "="*60)
    print("🏥 FaceRecognizer App - Feature Test")
    print("="*60)
    
    tests = [
        ("File Check", test_files),
        ("Model Fields", test_models),
        ("Database", test_database),
    ]
    
    results = []
    
    for test_name, test_func in tests:
        try:
            result = test_func()
            results.append((test_name, result))
        except Exception as e:
            print(f"\n❌ {test_name} FAILED: {e}")
            results.append((test_name, False))
    
    # Summary
    print("\n" + "="*60)
    print("📊 Test Summary")
    print("="*60)
    
    passed = sum(1 for _, result in results if result)
    total = len(results)
    
    for test_name, result in results:
        status = "✅ PASSED" if result else "❌ FAILED"
        print(f"{test_name}: {status}")
    
    print(f"\n🎯 Overall: {passed}/{total} tests passed")
    
    if passed == total:
        print("\n✅ All tests passed! App is ready to run.")
        print("\n🚀 To start server:")
        print("   python manage.py runserver")
    else:
        print("\n⚠️  Some tests failed. Please check the errors above.")
    
    print("\n" + "="*60)

if __name__ == '__main__':
    main()

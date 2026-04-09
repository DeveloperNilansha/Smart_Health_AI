from django.shortcuts import render, redirect
from django.http import HttpResponse, JsonResponse
from django.views.decorators.http import require_http_methods
from datetime import datetime
from .models import UserConsultation
import json
import os

from django.conf import settings

from reportlab.platypus import SimpleDocTemplate, Paragraph, Table, Image, Spacer, PageBreak
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.lib.pagesizes import letter
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt


# ================= HOME =================
def home(request):
    return render(request, 'index.html')


# ================= VERIFY =================
def verify(request):
    return render(request, 'verify.html')


# ================= USER INFO =================
def user_info(request):

    if request.method == 'POST':

        request.session['name'] = request.POST.get('name')
        request.session['gender'] = request.POST.get('gender')
        request.session['age'] = request.POST.get('age')
        request.session['age_group'] = request.POST.get('age_group')

        # NEW DATA
        request.session['height'] = request.POST.get('height')
        request.session['weight'] = request.POST.get('weight')

        if 'history' not in request.session:
            request.session['history'] = []

        return redirect('dashboard')

    return render(request, 'user_info.html')


# ================= DASHBOARD =================
def dashboard(request):

    name = request.session.get('name')
    gender = request.session.get('gender')
    age = request.session.get('age')

    height = float(request.session.get("height",170))
    weight = float(request.session.get("weight",60))

    bmi = round(weight / ((height/100)**2),2)

    consultations = UserConsultation.objects.filter(user_name=name)

    health_score = calculate_health_score(bmi, consultations)

    context = {
        'name': name,
        'gender': gender,
        'age': age,
        'bmi': bmi,
        'health_score': health_score,
        'consult_count': consultations.count(),
        'history': request.session.get('history', [])
    }

    return render(request,'dashboard.html',context)


# ================= MODULE PAGES =================
def virtual_doctor(request):
    return render(request,'virtual_doctor.html')


def skin(request):
    return render(request,'skin.html')


def hair(request):
    return render(request,'hair.html')


def period_care(request):
    return render(request,'period.html')


def pcod_care(request):
    return render(request,'pcod.html')


def gym_diet(request):
    return render(request,'gym_diet.html')


def kids_health(request):
    return render(request,"kids_health.html")


# ================= SAVE CONSULTATION =================
@require_http_methods(["POST"])
def save_consultation(request):

    try:

        data = json.loads(request.body)

        user_name = request.session.get('name', 'User')

        consultation = UserConsultation.objects.create(

            user_name=user_name,
            user_gender=request.session.get('gender', ''),
            user_age=request.session.get('age'),

            consultation_type=data.get('consultation_type', ''),
            concern=data.get('concern', ''),
            advice=data.get('advice', ''),

            language=data.get('language', 'en'),
            image_data=data.get('image_data', '')
        )

        return JsonResponse({
            'status': 'success',
            'id': consultation.id,
            'timestamp': consultation.created_at.isoformat()
        })

    except Exception as e:

        return JsonResponse({
            'status': 'error',
            'message': str(e)
        }, status=400)


# ================= GET CONSULTATIONS =================
@require_http_methods(["GET"])
def get_consultations(request):

    try:

        user_name = request.session.get('name', 'User')

        consultations = UserConsultation.objects.filter(
            user_name=user_name
        ).order_by('-created_at')

        data_list = []

        for c in consultations:

            data_list.append({
                'id': c.id,
                'consultation_type': c.consultation_type,
                'concern': c.concern,
                'advice': c.advice,
                'status': c.status,
                'created_at': c.created_at.isoformat()
            })

        return JsonResponse({
            'status': 'success',
            'consultations': data_list
        })

    except Exception as e:

        return JsonResponse({
            'status': 'error',
            'message': str(e)
        })


# ================= DELETE CONSULTATION =================
@require_http_methods(["DELETE"])
def delete_consultation(request, consultation_id):

    try:

        consultation = UserConsultation.objects.get(id=consultation_id)

        consultation.delete()

        return JsonResponse({
            "status": "success",
            "message": "Consultation deleted successfully"
        })

    except UserConsultation.DoesNotExist:

        return JsonResponse({
            "status": "error",
            "message": "Consultation not found"
        }, status=404)


# ================= CLEAR ALL =================
@require_http_methods(["DELETE"])
def clear_all_consultations(request):

    user_name = request.session.get('name','')

    UserConsultation.objects.filter(user_name=user_name).delete()

    return JsonResponse({
        "status":"success",
        "message":"All consultations cleared"
    })


# ================= UPDATE STATUS =================
@require_http_methods(["PUT"])
def update_consultation_status(request, consultation_id):

    data=json.loads(request.body)

    consultation=UserConsultation.objects.get(id=consultation_id)

    consultation.status=data.get("status","pending")

    consultation.save()

    return JsonResponse({
        "status":"success"
    })


# ================= HEALTH SCORE =================
def calculate_health_score(bmi, consultations):

    score=100

    if bmi<18.5 or bmi>30:
        score-=20

    if consultations.count()>5:
        score-=10

    if score<0:
        score=0

    return score


# ================= CHART =================
def generate_chart():

    data={
        "Skin":80,
        "Hair":70,
        "Fitness":75,
        "Nutrition":65
    }

    labels=list(data.keys())
    values=list(data.values())

    plt.figure(figsize=(4,4))
    plt.pie(values,labels=labels,autopct='%1.1f%%')

    media_path=os.path.join(settings.BASE_DIR,"media")

    if not os.path.exists(media_path):
        os.makedirs(media_path)

    chart_path=os.path.join(media_path,"health_chart.png")

    plt.savefig(chart_path)
    plt.close()

    return chart_path


# ================= HEALTH REPORT =================
# ================= HEALTH REPORT =================
# ================= HEALTH REPORT =================
def generate_health_report(request):

    name = request.session.get("name")
    age = request.session.get("age")
    gender = request.session.get("gender")

    height = float(request.session.get("height",170))
    weight = float(request.session.get("weight",60))

    bmi = round(weight/((height/100)**2),2)

    consultations = UserConsultation.objects.filter(user_name=name)

    health_score = calculate_health_score(bmi, consultations)

    chart_path = generate_chart()

    media = os.path.join(settings.BASE_DIR,"media")

    if not os.path.exists(media):
        os.makedirs(media)

    file = os.path.join(media,"health_report.pdf")

    styles = getSampleStyleSheet()

    elements = []

    # ===== TITLE =====
    elements.append(Paragraph("Smart Health Assistant Report", styles['Title']))
    elements.append(Spacer(1,20))

    # ===== PROFILE TABLE =====
    profile = [
        ["Name", name],
        ["Age", age],
        ["Gender", gender],
        ["Height", str(height)],
        ["Weight", str(weight)],
        ["BMI", str(bmi)],
        ["Health Score", str(health_score) + "/100"]
    ]

    profile_table = Table(profile, colWidths=[150,250])
    elements.append(profile_table)

    elements.append(Spacer(1,25))

    # ===== CHART =====
    elements.append(Image(chart_path, width=220, height=220))
    elements.append(Spacer(1,25))

    # ===== CONSULTATION SUMMARY =====
    elements.append(Paragraph("Consultation Summary", styles['Heading2']))
    elements.append(Spacer(1,10))

    history = [["Type","Concern","Advice"]]

    for c in consultations[:5]:

        history.append([
            Paragraph(str(c.consultation_type), styles['Normal']),
            Paragraph(str(c.concern), styles['Normal']),
            Paragraph(str(c.advice), styles['Normal'])
        ])

    history_table = Table(history, colWidths=[120,160,260])

    elements.append(history_table)

    elements.append(Spacer(1,25))

    # ===== DIET PLAN =====
    elements.append(Paragraph("Diet Plan", styles['Heading2']))
    elements.append(Spacer(1,10))

    diet = [
        ["Time","Meal","Food"],
        ["7AM","Morning","Warm lemon water"],
        ["8:30AM","Breakfast","Oats fruits milk"],
        ["1:30PM","Lunch","Dal roti vegetables"],
        ["5PM","Evening","Green tea"],
        ["8PM","Dinner","Light meal"]
    ]

    diet_table = Table(diet, colWidths=[120,120,300])

    elements.append(diet_table)

    # ===== BUILD PDF =====
    doc = SimpleDocTemplate(file, pagesize=letter)
    doc.build(elements)

    with open(file,"rb") as pdf:

        response = HttpResponse(pdf.read(), content_type="application/pdf")
        response['Content-Disposition'] = "attachment; filename=health_report.pdf"

        return response
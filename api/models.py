from django.db import models

class User(models.Model):
    id = models.BigAutoField(primary_key=True)
    full_name = models.CharField(max_length=255)
    email = models.EmailField(unique=True)
    password = models.CharField(max_length=255)
    role = models.CharField(max_length=50)
    phone = models.CharField(max_length=20, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'users'

    def __str__(self):
        return self.full_name


class Project(models.Model):
    id = models.BigAutoField(primary_key=True)
    project_name = models.CharField(max_length=255)
    location = models.CharField(max_length=255)
    start_date = models.DateField()
    end_date = models.DateField()
    status = models.CharField(max_length=50)

    class Meta:
        db_table = 'projects'

    def __str__(self):
        return self.project_name


class Worker(models.Model):
    id = models.BigAutoField(primary_key=True)
    employee_id = models.CharField(max_length=50, unique=True)
    name = models.CharField(max_length=255)
    designation = models.CharField(max_length=100)
    phone = models.CharField(max_length=20)
    ppe_status = models.CharField(max_length=50)
    project_id = models.ForeignKey(Project, on_delete=models.CASCADE, db_column='project_id')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'workers'

    def __str__(self):
        return f"{self.name} ({self.employee_id})"


class Equipment(models.Model):
    id = models.BigAutoField(primary_key=True)
    equipment_id = models.CharField(max_length=50, unique=True)
    name = models.CharField(max_length=255)
    category = models.CharField(max_length=100)
    operator = models.CharField(max_length=255)
    status = models.CharField(max_length=50)
    maintenance_date = models.DateField()

    class Meta:
        db_table = 'equipment'

    def __str__(self):
        return f"{self.name} - {self.equipment_id}"


class Incident(models.Model):
    id = models.BigAutoField(primary_key=True)
    worker_id = models.ForeignKey(Worker, on_delete=models.SET_NULL, null=True, blank=True, db_column='worker_id')
    equipment_id = models.ForeignKey(Equipment, on_delete=models.SET_NULL, null=True, blank=True, db_column='equipment_id')
    incident_type = models.CharField(max_length=100)
    severity = models.CharField(max_length=50)
    description = models.TextField()
    image = models.CharField(max_length=255, blank=True, null=True)
    status = models.CharField(max_length=50)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'incidents'


class AIDetection(models.Model):
    id = models.BigAutoField(primary_key=True)
    image = models.CharField(max_length=255)
    helmet_detected = models.BooleanField(default=False)
    vest_detected = models.BooleanField(default=False)
    person_detected = models.BooleanField(default=False)
    confidence = models.FloatField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'ai_detections'


class Notification(models.Model):
    id = models.BigAutoField(primary_key=True)
    title = models.CharField(max_length=255)
    message = models.TextField()
    status = models.CharField(max_length=50)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'notifications'
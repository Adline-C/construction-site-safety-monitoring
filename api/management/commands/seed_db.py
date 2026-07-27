from django.core.management.base import BaseCommand
from api.models import User, Project, Worker, Equipment

class Command(BaseCommand):
    help = 'Seeds initial Caterpillar site data'

    def handle(self, *args, **kwargs):
        # 1. Create Default Admin
        if not User.objects.filter(email='admin@safesite.ai').exists():
            User.objects.create(
                email='admin@safesite.ai',
                password='adminpassword',
                full_name='CAT Safety Lead',
                role='Admin',
                phone='+1234567890'
            )
            self.stdout.write(self.style.SUCCESS('Admin user created.'))

        # 2. Create Project
        proj, created = Project.objects.get_or_create(
            project_name='CAT Mining Quarry Alpha',
            defaults={
                'location': 'Peoria, IL',
                'start_date': '2026-01-01',
                'end_date': '2026-12-31',
                'status': 'Active'
            }
        )
        if created:
            self.stdout.write(self.style.SUCCESS('Project created.'))

        # 3. Create Worker (Using 'project_id' to match models.py)
        worker, created = Worker.objects.get_or_create(
            employee_id='EMP-1001',
            defaults={
                'name': 'John Doe',
                'designation': 'Heavy Machinery Operator',
                'phone': '+1987654321',
                'ppe_status': 'Compliant',
                'project_id': proj  # <-- Matches the field name in models.py
            }
        )
        if created:
            self.stdout.write(self.style.SUCCESS('Worker created.'))

        # 4. Create Equipment
        equip, created = Equipment.objects.get_or_create(
            equipment_id='CAT-797F',
            defaults={
                'name': 'Caterpillar 797F Haul Truck',
                'category': 'Haul Trucks',
                'operator': 'John Doe',
                'status': 'Operational',
                'maintenance_date': '2026-08-01'
            }
        )
        if created:
            self.stdout.write(self.style.SUCCESS('Equipment created.'))

        self.stdout.write(self.style.SUCCESS('Successfully seeded database!'))
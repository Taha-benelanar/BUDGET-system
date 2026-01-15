from django.db import models

class Budget(models.Model):
    salary = models.DecimalField(max_digits=10, decimal_places=2)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Budget {self.id} - {self.salary}"

class Expense(models.Model):
    TYPE_CHOICES = [
        ('FIXED', 'Fixed Amount'),
        ('PERCENT', 'Percentage'),
    ]
    budget = models.ForeignKey(Budget, related_name='expenses', on_delete=models.CASCADE)
    name = models.CharField(max_length=100)
    category = models.CharField(max_length=50, blank=True) # e.g. Rent, Food
    expense_type = models.CharField(max_length=10, choices=TYPE_CHOICES, default='FIXED')
    value = models.DecimalField(max_digits=10, decimal_places=2)

    def __str__(self):
        return f"{self.name} ({self.value})"

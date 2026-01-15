from django.contrib import admin
from .models import Budget, Expense

class ExpenseInline(admin.TabularInline):
    model = Expense
    extra = 1

@admin.register(Budget)
class BudgetAdmin(admin.ModelAdmin):
    list_display = ['id', 'salary', 'created_at']
    list_filter = ['created_at']
    inlines = [ExpenseInline]

@admin.register(Expense)
class ExpenseAdmin(admin.ModelAdmin):
    list_display = ['name', 'budget', 'category', 'expense_type', 'value']
    list_filter = ['expense_type', 'category']
    search_fields = ['name', 'category']

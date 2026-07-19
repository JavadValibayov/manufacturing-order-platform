from django.db import models
from django.contrib.auth.models import User

class Order(models.Model):
    MATERIAL_CHOICES = [
        ('PLA', 'PLA Plastic'),
        ('RESIN', 'Standard Resin'),
        ('TOUGH_RESIN', 'Tough Resin'),
        ('NYLON', 'Nylon'),
        ('TPU', 'Flexible TPU'),
    ]
    STATUS_CHOICES = [
        ('pending', 'Pending Review'),
        ('quoted', 'Quote Sent'),
        ('in_progress', 'In Progress'),
        ('completed', 'Completed'),
        ('cancelled', 'Cancelled'),
    ]

    user        = models.ForeignKey(User, on_delete=models.CASCADE, related_name='orders')
    title       = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    material    = models.CharField(max_length=20, choices=MATERIAL_CHOICES)
    quantity    = models.PositiveIntegerField()
    file        = models.FileField(upload_to='order_files/', null=True, blank=True)
    status      = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    quote_price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    notes       = models.TextField(blank=True)
    created_at  = models.DateTimeField(auto_now_add=True)
    updated_at  = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"Order #{self.id} - {self.title} ({self.user.username})"

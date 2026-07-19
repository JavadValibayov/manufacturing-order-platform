from rest_framework import serializers
from .models import Order

class OrderSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    material_display = serializers.CharField(source='get_material_display', read_only=True)

    class Meta:
        model = Order
        fields = ['id', 'username', 'title', 'description', 'material',
                  'material_display', 'quantity', 'file', 'status',
                  'status_display', 'quote_price', 'notes', 'created_at', 'updated_at']
        read_only_fields = ['id', 'status', 'quote_price', 'created_at', 'updated_at']

class OrderStatusUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Order
        fields = ['status', 'quote_price', 'notes']

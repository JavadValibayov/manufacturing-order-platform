from django.test import TestCase
from django.contrib.auth.models import User
from rest_framework.test import APIClient
from rest_framework import status
from .models import Order

class OrderAPITest(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.user = User.objects.create_user(username='testuser', password='testpass123')
        self.client.force_authenticate(user=self.user)

    def test_create_order(self):
        data = {'title': 'Test Part', 'material': 'PLA', 'quantity': 5, 'description': 'Test'}
        response = self.client.post('/api/orders/', data)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Order.objects.count(), 1)
        self.assertEqual(Order.objects.first().user, self.user)

    def test_list_orders_only_own(self):
        other_user = User.objects.create_user(username='other', password='pass123')
        Order.objects.create(user=self.user, title='Mine', material='PLA', quantity=1)
        Order.objects.create(user=other_user, title='Theirs', material='RESIN', quantity=2)
        response = self.client.get('/api/orders/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)

    def test_order_stats(self):
        Order.objects.create(user=self.user, title='A', material='PLA', quantity=1, status='pending')
        Order.objects.create(user=self.user, title='B', material='PLA', quantity=1, status='completed')
        response = self.client.get('/api/orders/stats/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['total'], 2)
        self.assertEqual(response.data['completed'], 1)

    def test_unauthenticated_blocked(self):
        self.client.force_authenticate(user=None)
        response = self.client.get('/api/orders/')
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

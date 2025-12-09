from django.contrib import admin
from .models import Product, Category, Cart, CartItem, Order, OrderItem, User
admin.site.register([Product, Category, Cart, CartItem, Order, OrderItem, User])

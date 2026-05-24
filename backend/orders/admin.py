from django.contrib import admin

from .models import Order, OrderItem


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'full_name',
        'phone',
        'delivery_service',
        'payment_method',
        'status',
        'total_price',
        'created_at',
    )

    list_filter = (
        'status',
        'delivery_service',
        'payment_method',
    )

    search_fields = (
        'full_name',
        'phone',
        'email',
        'city',
    )

    inlines = [
        OrderItemInline,
    ]


@admin.register(OrderItem)
class OrderItemAdmin(admin.ModelAdmin):
    list_display = (
        'order',
        'product',
        'quantity',
        'price',
    )
from django.db import models
from django.utils.translation import gettext_lazy as _

from products.models import Product


class Order(models.Model):
    STATUS_CHOICES = [
        ('new', 'Нове'),
        ('confirmed', 'Підтверджено'),
        ('processing', 'В обробці'),
        ('shipped', 'Відправлено'),
        ('delivered', 'Доставлено'),
        ('cancelled', 'Скасовано'),
    ]

    PAYMENT_CHOICES = [
        ('online', 'Онлайн-оплата'),
        ('cod', 'Оплата при отриманні'),
        ('invoice', 'Оплата за рахунком'),
    ]

    DELIVERY_CHOICES = [
        ('nova_poshta', 'Нова пошта'),
        ('ukrposhta', 'Укрпошта'),
        ('pickup', 'Самовивіз'),
    ]

    full_name = models.CharField(
        _('Імʼя та прізвище'),
        max_length=255,
    )

    phone = models.CharField(
        _('Телефон'),
        max_length=50,
    )

    email = models.EmailField(
        _('Email'),
        blank=True,
    )

    city = models.CharField(
        _('Місто'),
        max_length=255,
        blank=True,
    )

    delivery_service = models.CharField(
        _('Служба доставки'),
        max_length=50,
        choices=DELIVERY_CHOICES,
        default='nova_poshta',
    )

    delivery_address = models.CharField(
        _('Адреса або відділення'),
        max_length=255,
        blank=True,
    )

    payment_method = models.CharField(
        _('Спосіб оплати'),
        max_length=50,
        choices=PAYMENT_CHOICES,
        default='cod',
    )

    status = models.CharField(
        _('Статус замовлення'),
        max_length=50,
        choices=STATUS_CHOICES,
        default='new',
    )

    total_price = models.DecimalField(
        _('Сума замовлення'),
        max_digits=10,
        decimal_places=2,
        default=0,
    )

    comment = models.TextField(
        _('Коментар'),
        blank=True,
    )

    created_at = models.DateTimeField(
        _('Створено'),
        auto_now_add=True,
    )

    updated_at = models.DateTimeField(
        _('Оновлено'),
        auto_now=True,
    )

    class Meta:
        verbose_name = 'Замовлення'
        verbose_name_plural = 'Замовлення'
        ordering = ['-created_at']

    def __str__(self):
        return f'Замовлення #{self.id} - {self.full_name}'


class OrderItem(models.Model):
    order = models.ForeignKey(
        Order,
        verbose_name=_('Замовлення'),
        on_delete=models.CASCADE,
        related_name='items',
    )

    product = models.ForeignKey(
        Product,
        verbose_name=_('Товар'),
        on_delete=models.PROTECT,
    )

    quantity = models.PositiveIntegerField(
        _('Кількість'),
        default=1,
    )

    price = models.DecimalField(
        _('Ціна за одиницю'),
        max_digits=10,
        decimal_places=2,
    )

    class Meta:
        verbose_name = 'Товар у замовленні'
        verbose_name_plural = 'Товари у замовленні'

    def __str__(self):
        return f'{self.product.name} x {self.quantity}'
from django.db import models
from django.utils.translation import gettext_lazy as _


class Category(models.Model):
    name = models.CharField(
        _('Назва категорії'),
        max_length=255,
    )

    slug = models.SlugField(
        _('Slug'),
        max_length=255,
        unique=True,
    )

    is_active = models.BooleanField(
        _('Активна'),
        default=True,
    )

    class Meta:
        verbose_name = 'Категорія'
        verbose_name_plural = 'Категорії'
        ordering = ['name']

    def __str__(self):
        return self.name


class Product(models.Model):
    category = models.ForeignKey(
        Category,
        verbose_name=_('Категорія'),
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='products',
    )

    name = models.CharField(
        _('Назва'),
        max_length=255,
    )

    slug = models.SlugField(
        _('Slug'),
        max_length=255,
        unique=True,
    )

    short_description = models.TextField(
        _('Короткий опис'),
        blank=True,
    )

    description = models.TextField(
        _('Опис'),
        blank=True,
    )

    volume = models.CharField(
        _('Обʼєм'),
        max_length=100,
        blank=True,
    )

    unit = models.CharField(
        _('Одиниця виміру'),
        max_length=50,
        blank=True,
    )

    price = models.DecimalField(
        _('Ціна'),
        max_digits=10,
        decimal_places=2,
    )

    old_price = models.DecimalField(
        _('Стара ціна'),
        max_digits=10,
        decimal_places=2,
        blank=True,
        null=True,
    )

    stock_quantity = models.PositiveIntegerField(
        _('Кількість на складі'),
        default=0,
    )

    in_stock = models.BooleanField(
        _('В наявності'),
        default=True,
    )

    is_popular = models.BooleanField(
        _('Популярний товар'),
        default=False,
    )

    image = models.ImageField(
        _('Головне зображення'),
        upload_to='products/',
        blank=True,
        null=True,
    )

    seo_title = models.CharField(
        _('SEO заголовок'),
        max_length=255,
        blank=True,
    )

    seo_description = models.TextField(
        _('SEO опис'),
        blank=True,
    )

    is_active = models.BooleanField(
        _('Активний'),
        default=True,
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
        verbose_name = 'Товар'
        verbose_name_plural = 'Товари'
        ordering = ['-created_at']

    def __str__(self):
        return self.name


class ProductImage(models.Model):
    product = models.ForeignKey(
        Product,
        verbose_name=_('Товар'),
        on_delete=models.CASCADE,
        related_name='images',
    )

    image = models.ImageField(
        _('Зображення'),
        upload_to='products/gallery/',
    )

    alt_text = models.CharField(
        _('Опис зображення'),
        max_length=255,
        blank=True,
    )

    class Meta:
        verbose_name = 'Фото товару'
        verbose_name_plural = 'Фото товарів'

    def __str__(self):
        return self.product.name


class CropRecommendation(models.Model):
    product = models.ForeignKey(
        Product,
        verbose_name=_('Товар'),
        on_delete=models.CASCADE,
        related_name='recommendations',
    )

    crop_name = models.CharField(
        _('Культура'),
        max_length=255,
    )

    phase = models.CharField(
        _('Фаза розвитку'),
        max_length=255,
    )

    method = models.TextField(
        _('Метод застосування'),
    )

    dosage = models.CharField(
        _('Норма внесення'),
        max_length=255,
    )

    comment = models.TextField(
        _('Коментар'),
        blank=True,
    )

    class Meta:
        verbose_name = 'Рекомендація по культурі'
        verbose_name_plural = 'Рекомендації по культурах'
        ordering = ['crop_name', 'phase']

    def __str__(self):
        return f'{self.crop_name} - {self.phase}'
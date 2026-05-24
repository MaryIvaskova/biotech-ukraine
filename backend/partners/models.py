from django.db import models
from django.utils.translation import gettext_lazy as _


class Partner(models.Model):
    name = models.CharField(
        _('Назва партнера'),
        max_length=255,
    )

    city = models.CharField(
        _('Місто'),
        max_length=255,
        blank=True,
    )

    address = models.CharField(
        _('Адреса'),
        max_length=255,
        blank=True,
    )

    phone = models.CharField(
        _('Телефон'),
        max_length=50,
        blank=True,
    )

    website = models.URLField(
        _('Сайт або сторінка магазину'),
        blank=True,
    )

    review = models.TextField(
        _('Відгук партнера'),
        blank=True,
    )

    logo = models.ImageField(
        _('Логотип або фото'),
        upload_to='partners/',
        blank=True,
        null=True,
    )

    is_active = models.BooleanField(
        _('Активний'),
        default=True,
    )

    created_at = models.DateTimeField(
        _('Створено'),
        auto_now_add=True,
    )

    class Meta:
        verbose_name = 'Партнер'
        verbose_name_plural = 'Партнери'
        ordering = ['name']

    def __str__(self):
        return self.name
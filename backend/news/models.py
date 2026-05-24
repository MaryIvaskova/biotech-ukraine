from django.db import models
from django.utils.translation import gettext_lazy as _


class News(models.Model):
    title = models.CharField(
        _('Заголовок'),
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

    content = models.TextField(
        _('Текст новини'),
    )

    image = models.ImageField(
        _('Зображення'),
        upload_to='news/',
        blank=True,
        null=True,
    )

    is_active = models.BooleanField(
        _('Активна'),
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
        verbose_name = 'Новина'
        verbose_name_plural = 'Новини'
        ordering = ['-created_at']

    def __str__(self):
        return self.title
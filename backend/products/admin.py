from django.contrib import admin

from .models import Category, Product, ProductImage, CropRecommendation


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug', 'is_active')
    list_filter = ('is_active',)
    search_fields = ('name',)
    prepopulated_fields = {
        'slug': ('name',),
    }


class ProductImageInline(admin.TabularInline):
    model = ProductImage
    extra = 1


class CropRecommendationInline(admin.TabularInline):
    model = CropRecommendation
    extra = 1


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = (
        'name',
        'category',
        'volume',
        'price',
        'stock_quantity',
        'in_stock',
        'is_popular',
        'is_active',
    )

    list_filter = (
        'category',
        'in_stock',
        'is_popular',
        'is_active',
    )

    search_fields = (
        'name',
        'short_description',
        'description',
    )

    prepopulated_fields = {
        'slug': ('name',),
    }

    inlines = [
        ProductImageInline,
        CropRecommendationInline,
    ]


@admin.register(ProductImage)
class ProductImageAdmin(admin.ModelAdmin):
    list_display = ('product', 'alt_text')


@admin.register(CropRecommendation)
class CropRecommendationAdmin(admin.ModelAdmin):
    list_display = (
        'product',
        'crop_name',
        'phase',
        'dosage',
    )

    list_filter = (
        'product',
        'crop_name',
    )

    search_fields = (
        'crop_name',
        'phase',
        'method',
        'dosage',
    )
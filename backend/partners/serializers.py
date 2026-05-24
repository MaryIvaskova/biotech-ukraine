from rest_framework import serializers

from .models import Partner


class PartnerSerializer(serializers.ModelSerializer):
    logo_url = serializers.SerializerMethodField()

    class Meta:
        model = Partner
        fields = [
            'id',
            'name',
            'city',
            'address',
            'phone',
            'website',
            'review',
            'logo',
            'logo_url',
            'is_active',
            'created_at',
        ]

    def get_logo_url(self, obj):
        request = self.context.get('request')

        if obj.logo and request:
            return request.build_absolute_uri(obj.logo.url)

        return None
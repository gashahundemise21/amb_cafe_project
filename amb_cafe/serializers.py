from rest_framework import serializers
from .models import MenuItem

class MenuItemSerializer(serializers.ModelSerializer):
    # Pull all 3 names from the related Category model
    category_name = serializers.CharField(source='category.name', read_only=True)
    category_name_oromo = serializers.CharField(source='category.name_oromo', read_only=True)
    category_name_amharic = serializers.CharField(source='category.name_amharic', read_only=True)

    class Meta:
        model = MenuItem
        # Add the new fields to this list
        fields = [
            'id', 'name', 'name_oromo', 'name_amharic', 
            'price', 'image', 'category', 'category_name', 
            'category_name_oromo', 'category_name_amharic'
        ]
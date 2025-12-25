"""
Serializers for the content API.
"""

from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Article, Category, Tag


class UserSerializer(serializers.ModelSerializer):
    """Serializer for User model."""
    class Meta:
        model = User
        fields = ['id', 'username', 'first_name', 'last_name', 'email']
        read_only_fields = ['id']


class TagSerializer(serializers.ModelSerializer):
    """Serializer for Tag model."""
    class Meta:
        model = Tag
        fields = ['id', 'name', 'slug']
        read_only_fields = ['id', 'slug']


class CategorySerializer(serializers.ModelSerializer):
    """Serializer for Category model."""
    article_count = serializers.IntegerField(source='articles.count', read_only=True)

    class Meta:
        model = Category
        fields = ['id', 'name', 'slug', 'description', 'article_count', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']


class ArticleListSerializer(serializers.ModelSerializer):
    """Serializer for Article list view (lightweight)."""
    author = UserSerializer(read_only=True)
    category = CategorySerializer(read_only=True)
    tags = TagSerializer(many=True, read_only=True)

    class Meta:
        model = Article
        fields = [
            'id', 'title', 'slug', 'excerpt', 'author', 'category', 'tags',
            'featured_image', 'status', 'published_at', 'created_at', 'view_count'
        ]
        read_only_fields = ['id', 'created_at', 'published_at', 'view_count']


class ArticleDetailSerializer(serializers.ModelSerializer):
    """Serializer for Article detail view (full content)."""
    author = UserSerializer(read_only=True)
    category = CategorySerializer(read_only=True)
    tags = TagSerializer(many=True, read_only=True)

    class Meta:
        model = Article
        fields = [
            'id', 'title', 'slug', 'excerpt', 'content', 'author', 'category', 'tags',
            'featured_image', 'status', 'meta_title', 'meta_description',
            'published_at', 'created_at', 'updated_at', 'view_count'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at', 'published_at', 'view_count']


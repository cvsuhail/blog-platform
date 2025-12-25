"""
API views for content management.
"""

from rest_framework import viewsets, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Q
from .models import Article, Category, Tag
from .serializers import (
    ArticleListSerializer,
    ArticleDetailSerializer,
    CategorySerializer,
    TagSerializer
)


class ArticleViewSet(viewsets.ReadOnlyModelViewSet):
    """
    ViewSet for Article model.
    Provides list and detail views for published articles.
    """
    queryset = Article.objects.filter(status='published').select_related('author', 'category').prefetch_related('tags')
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['title', 'excerpt', 'content']
    ordering_fields = ['published_at', 'created_at', 'view_count', 'title']
    ordering = ['-published_at']

    def get_serializer_class(self):
        """Use detail serializer for retrieve, list serializer for list."""
        if self.action == 'retrieve':
            return ArticleDetailSerializer
        return ArticleListSerializer

    def retrieve(self, request, *args, **kwargs):
        """Retrieve article and increment view count."""
        instance = self.get_object()
        instance.increment_view_count()
        serializer = self.get_serializer(instance)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def featured(self, request):
        """Get featured articles (most viewed, recent)."""
        featured = self.queryset.order_by('-view_count', '-published_at')[:5]
        serializer = self.get_serializer(featured, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def recent(self, request):
        """Get recent articles."""
        recent = self.queryset.order_by('-published_at')[:10]
        serializer = self.get_serializer(recent, many=True)
        return Response(serializer.data)


class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    """
    ViewSet for Category model.
    """
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    lookup_field = 'slug'

    @action(detail=True, methods=['get'])
    def articles(self, request, slug=None):
        """Get all articles in a category."""
        category = self.get_object()
        articles = Article.objects.filter(
            category=category,
            status='published'
        ).select_related('author', 'category').prefetch_related('tags')
        
        serializer = ArticleListSerializer(articles, many=True)
        return Response(serializer.data)


class TagViewSet(viewsets.ReadOnlyModelViewSet):
    """
    ViewSet for Tag model.
    """
    queryset = Tag.objects.all()
    serializer_class = TagSerializer
    lookup_field = 'slug'

    @action(detail=True, methods=['get'])
    def articles(self, request, slug=None):
        """Get all articles with a specific tag."""
        tag = self.get_object()
        articles = Article.objects.filter(
            tags=tag,
            status='published'
        ).select_related('author', 'category').prefetch_related('tags')
        
        serializer = ArticleListSerializer(articles, many=True)
        return Response(serializer.data)

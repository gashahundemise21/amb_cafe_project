from rest_framework import viewsets, status
from rest_framework.views import APIView
from rest_framework.response import Response
from .models import MenuItem, Order, OrderItem
from .serializers import MenuItemSerializer

class PublicMenuViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = MenuItem.objects.filter(is_available=True)
    serializer_class = MenuItemSerializer

class CreateOrderView(APIView):
    def post(self, request):
        items_data = request.data.get('items', [])
        
        # Create the main order
        order = Order.objects.create(
            customer_name=request.data.get('customer_name'),
            customer_phone=request.data.get('customer_phone'),
            language=request.data.get('language', 'en')
        )
        
        total = 0
        for item in items_data:
            try:
                m_item = MenuItem.objects.get(id=item['menu_item'])
                qty = item.get('quantity', 1)
                
                # Create the specific items for this order
                OrderItem.objects.create(
                    order=order, 
                    menu_item=m_item, 
                    quantity=qty, 
                    price_at_order=m_item.price
                )
                total += m_item.price * qty
            except MenuItem.DoesNotExist:
                continue
        
        # Update the final total
        order.total_amount = total
        order.save()
        
        return Response({"order_id": order.order_id}, status=status.HTTP_201_CREATED)
    
from django.shortcuts import render
from django.contrib.admin.views.decorators import staff_member_required
from .models import Order, MenuItem, Category
from django.utils import timezone
from django.db.models import Sum

@staff_member_required # Only you and the client can see this
def admin_dashboard(request):
    today = timezone.now().date()
    
    # Statistics
    stats = {
        'total_orders': Order.objects.count(),
        'pending_orders': Order.objects.filter(status='pending').count(),
        'today_revenue': Order.objects.filter(created_at__date=today).aggregate(Sum('total_amount'))['total_amount__sum'] or 0,
        'menu_count': MenuItem.objects.count(),
    }
    
    # Recent Orders
    recent_orders = Order.objects.all().order_by('-created_at')[:10]
    
    return render(request, 'admin/custom_dashboard.html', {
        'stats': stats,
        'recent_orders': recent_orders
    })
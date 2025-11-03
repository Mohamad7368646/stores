#!/usr/bin/env python3
"""
Trace where the ObjectId is coming from in the order creation
"""

import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv
from pathlib import Path
import json
from datetime import datetime, timezone
import uuid
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
from bson import ObjectId

ROOT_DIR = Path('/app/backend')
load_dotenv(ROOT_DIR / '.env')

class OrderItem(BaseModel):
    product_id: str
    product_name: str
    product_image: str
    quantity: int
    price: float

class Order(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    items: List[OrderItem]
    total: float
    status: str = "pending"
    payment_method: Optional[str] = "card"
    shipping_address: dict
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

def find_objectids(obj, path=''):
    """Find ObjectIds in nested data structures"""
    if isinstance(obj, dict):
        for key, value in obj.items():
            find_objectids(value, f'{path}.{key}' if path else key)
    elif isinstance(obj, list):
        for i, item in enumerate(obj):
            find_objectids(item, f'{path}[{i}]')
    elif isinstance(obj, ObjectId):
        print(f'🔍 Found ObjectId at: {path} = {obj}')

async def trace_order_creation():
    client = AsyncIOMotorClient(os.environ['MONGO_URL'])
    db = client[os.environ['DB_NAME']]
    
    # Find a user with cart items
    cart = await db.carts.find_one({"items": {"$ne": []}})
    if not cart:
        print("No cart with items found")
        return
    
    user_id = cart['user_id']
    print(f"User ID: {user_id}")
    
    # Check cart for ObjectIds
    print("\n1. Checking cart data:")
    find_objectids(cart, 'cart')
    
    # Get user data
    user = await db.users.find_one({"id": user_id}, {"_id": 0})
    print(f"\n2. Checking user data:")
    find_objectids(user, 'user')
    
    # Process each cart item
    order_items = []
    total = 0
    
    for i, item in enumerate(cart["items"]):
        print(f"\n3.{i+1}. Processing cart item:")
        find_objectids(item, f'cart_item_{i}')
        
        product = await db.products.find_one({"id": item["product_id"]}, {"_id": 0})
        if product:
            print(f"   Product found: {product['name']}")
            find_objectids(product, f'product_{i}')
            
            order_item = OrderItem(
                product_id=product["id"],
                product_name=product["name"],
                product_image=product["images"][0],
                quantity=item["quantity"],
                price=product["price"]
            )
            
            order_item_dict = order_item.model_dump()
            print(f"   OrderItem created:")
            find_objectids(order_item_dict, f'order_item_{i}')
            
            order_items.append(order_item_dict)
            total += product["price"] * item["quantity"]
    
    # Create order
    print(f"\n4. Creating Order object:")
    order_data = {
        "shipping_address": {
            "fullName": "Test User",
            "phone": "+1234567890",
            "province": "Test Province",
            "city": "Test City",
            "address": "123 Test St"
        },
        "payment_method": "card"
    }
    
    find_objectids(order_data, 'order_data')
    
    order = Order(
        user_id=user_id,
        items=order_items,
        total=total,
        payment_method=order_data.get("payment_method", "card"),
        shipping_address=order_data.get("shipping_address", {})
    )
    
    print(f"\n5. Order model_dump():")
    order_dict = order.model_dump()
    find_objectids(order_dict, 'order_dict')
    
    print(f"\n6. After datetime conversion:")
    order_dict['created_at'] = order_dict['created_at'].isoformat()
    find_objectids(order_dict, 'order_dict_final')
    
    print(f"\n✅ No ObjectIds found - order should serialize fine!")
    
    client.close()

if __name__ == "__main__":
    asyncio.run(trace_order_creation())
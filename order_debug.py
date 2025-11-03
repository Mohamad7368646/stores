#!/usr/bin/env python3
"""
Debug the exact order creation process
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

async def test_order_creation():
    client = AsyncIOMotorClient(os.environ['MONGO_URL'])
    db = client[os.environ['DB_NAME']]
    
    # Find a user with cart items
    cart = await db.carts.find_one({"items": {"$ne": []}})
    if not cart:
        print("No cart with items found")
        return
    
    user_id = cart['user_id']
    print(f"Testing order creation for user: {user_id}")
    
    # Simulate the order creation process
    order_items = []
    total = 0
    
    for item in cart["items"]:
        print(f"\nProcessing cart item: {item}")
        product = await db.products.find_one({"id": item["product_id"]}, {"_id": 0})
        if product:
            print(f"Found product: {product['name']}")
            
            try:
                order_item = OrderItem(
                    product_id=product["id"],
                    product_name=product["name"],
                    product_image=product["images"][0],
                    quantity=item["quantity"],
                    price=product["price"]
                )
                print(f"✅ OrderItem created successfully")
                
                order_item_dict = order_item.model_dump()
                print(f"✅ OrderItem serialized successfully")
                
                order_items.append(order_item_dict)
                total += product["price"] * item["quantity"]
                
            except Exception as e:
                print(f"❌ Error creating OrderItem: {e}")
                return
    
    # Create order
    try:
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
        
        order = Order(
            user_id=user_id,
            items=order_items,
            total=total,
            payment_method=order_data.get("payment_method", "card"),
            shipping_address=order_data.get("shipping_address", {})
        )
        print(f"✅ Order object created successfully")
        
        order_dict = order.model_dump()
        print(f"✅ Order model_dump() successful")
        
        # Convert datetime to string (as done in the API)
        order_dict['created_at'] = order_dict['created_at'].isoformat()
        print(f"✅ Datetime conversion successful")
        
        # Try to serialize to JSON
        json_str = json.dumps(order_dict)
        print(f"✅ JSON serialization successful")
        print(f"Order JSON length: {len(json_str)}")
        
        # Try to insert into database
        await db.orders.insert_one(order_dict)
        print(f"✅ Database insertion successful")
        
    except Exception as e:
        print(f"❌ Error in order creation: {e}")
        import traceback
        traceback.print_exc()
    
    client.close()

if __name__ == "__main__":
    asyncio.run(test_order_creation())
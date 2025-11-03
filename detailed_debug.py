#!/usr/bin/env python3
"""
Detailed debug to find the ObjectId issue
"""

import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv
from pathlib import Path
import json
from bson import ObjectId

ROOT_DIR = Path('/app/backend')
load_dotenv(ROOT_DIR / '.env')

class CustomJSONEncoder(json.JSONEncoder):
    def default(self, obj):
        if isinstance(obj, ObjectId):
            return str(obj)
        return super().default(obj)

async def debug_order_creation():
    client = AsyncIOMotorClient(os.environ['MONGO_URL'])
    db = client[os.environ['DB_NAME']]
    
    # Find a user with cart items
    print("1. Looking for users with cart items...")
    carts = await db.carts.find({"items": {"$ne": []}}).to_list(10)
    print(f"Found {len(carts)} carts with items")
    
    if carts:
        cart = carts[0]
        print(f"Cart user_id: {cart['user_id']}")
        print(f"Cart items: {len(cart['items'])}")
        
        # Check each cart item
        for i, item in enumerate(cart['items']):
            print(f"\nCart item {i+1}:")
            print(f"  Product ID: {item['product_id']}")
            print(f"  Quantity: {item['quantity']}")
            
            # Get the product
            product = await db.products.find_one({"id": item["product_id"]}, {"_id": 0})
            if product:
                print(f"  Product found: {product['name']}")
                print(f"  Product price: {product['price']}")
                print(f"  Product images: {len(product.get('images', []))}")
                
                # Try to serialize the product
                try:
                    json.dumps(product, cls=CustomJSONEncoder)
                    print("  ✅ Product serializes OK")
                except Exception as e:
                    print(f"  ❌ Product serialization error: {e}")
                    print(f"  Product keys: {list(product.keys())}")
                    
                    # Check each field
                    for key, value in product.items():
                        try:
                            json.dumps(value, cls=CustomJSONEncoder)
                        except Exception as field_error:
                            print(f"    ❌ Field '{key}' error: {field_error}")
                            print(f"    Field type: {type(value)}")
            else:
                print(f"  ❌ Product not found for ID: {item['product_id']}")
    
    client.close()

if __name__ == "__main__":
    asyncio.run(debug_order_creation())
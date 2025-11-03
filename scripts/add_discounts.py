#!/usr/bin/env python3
"""
Script to add discount field to products in MongoDB
"""

import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv
from pathlib import Path
import random

ROOT_DIR = Path('/app/backend')
load_dotenv(ROOT_DIR / '.env')

async def add_discounts():
    client = AsyncIOMotorClient(os.environ['MONGO_URL'])
    db = client[os.environ['DB_NAME']]
    
    print("Adding discount field to products...")
    
    # Get all products
    products = await db.products.find({}).to_list(None)
    print(f"Found {len(products)} products")
    
    # Add discount to random products (about 40% of products will have discounts)
    discounts = [0, 10, 15, 20, 25, 30, 35, 40, 45, 50, 60, 70]
    
    for product in products:
        # 40% chance of having a discount
        if random.random() < 0.4:
            discount = random.choice(discounts[1:])  # Exclude 0
        else:
            discount = 0
        
        await db.products.update_one(
            {"id": product["id"]},
            {"$set": {"discount": discount}}
        )
        print(f"Updated {product['name']}: {discount}% discount")
    
    print("\n✅ Successfully added discount field to all products!")
    
    # Show statistics
    products_with_discount = await db.products.count_documents({"discount": {"$gt": 0}})
    print(f"\nStatistics:")
    print(f"Total products: {len(products)}")
    print(f"Products with discount: {products_with_discount}")
    print(f"Products without discount: {len(products) - products_with_discount}")
    
    client.close()

if __name__ == "__main__":
    asyncio.run(add_discounts())

#!/usr/bin/env python3
"""
Debug test to understand the order creation issue
"""

import requests
import json
import uuid

BACKEND_URL = "https://shopchic-1.preview.emergentagent.com/api"

def debug_order_creation():
    session = requests.Session()
    
    # Register user
    test_email = f"debuguser_{uuid.uuid4().hex[:8]}@example.com"
    register_data = {
        "email": test_email,
        "password": "TestPassword123!",
        "name": "Debug User"
    }
    
    print("1. Registering user...")
    response = session.post(f"{BACKEND_URL}/auth/register", json=register_data)
    print(f"Registration status: {response.status_code}")
    if response.status_code == 200:
        user_data = response.json()
        print(f"User ID: {user_data['user']['id']}")
    
    # Get products
    print("\n2. Getting products...")
    response = session.get(f"{BACKEND_URL}/products?limit=1")
    print(f"Products status: {response.status_code}")
    if response.status_code == 200:
        products = response.json()
        print(f"Found {len(products)} products")
        if products:
            product = products[0]
            print(f"First product: {product['name']} - ID: {product['id']}")
            
            # Add to cart
            print("\n3. Adding to cart...")
            cart_item = {"product_id": product["id"], "quantity": 1}
            response = session.post(f"{BACKEND_URL}/cart", json=cart_item)
            print(f"Add to cart status: {response.status_code}")
            print(f"Add to cart response: {response.json()}")
            
            # Check cart
            print("\n4. Checking cart...")
            response = session.get(f"{BACKEND_URL}/cart")
            print(f"Get cart status: {response.status_code}")
            cart_data = response.json()
            print(f"Cart items: {len(cart_data.get('items', []))}")
            
            # Try to create order
            print("\n5. Creating order...")
            order_data = {
                "shipping_address": {
                    "fullName": "Debug User",
                    "phone": "+1234567890",
                    "province": "Test Province",
                    "city": "Test City",
                    "address": "123 Test St"
                },
                "payment_method": "card"
            }
            
            response = session.post(f"{BACKEND_URL}/orders", json=order_data)
            print(f"Create order status: {response.status_code}")
            print(f"Create order response: {response.text}")

if __name__ == "__main__":
    debug_order_creation()
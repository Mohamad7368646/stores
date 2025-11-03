#!/usr/bin/env python3
"""
Backend API Testing for Checkout and Payment Flow
Tests cart operations, order creation, and payment methods
"""

import requests
import json
import uuid
from datetime import datetime
import sys
import os

# Backend URL from frontend .env
BACKEND_URL = "https://shopchic-1.preview.emergentagent.com/api"

class BackendTester:
    def __init__(self):
        self.session = requests.Session()
        self.user_id = None
        self.session_token = None
        self.test_results = []
        
    def log_result(self, test_name, success, message, details=None):
        """Log test results"""
        result = {
            "test": test_name,
            "success": success,
            "message": message,
            "details": details,
            "timestamp": datetime.now().isoformat()
        }
        self.test_results.append(result)
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status}: {test_name} - {message}")
        if details and not success:
            print(f"   Details: {details}")
    
    def test_user_registration_and_login(self):
        """Test user registration and login"""
        print("\n=== Testing User Authentication ===")
        
        # Generate unique test user
        test_email = f"testuser_{uuid.uuid4().hex[:8]}@example.com"
        test_password = "TestPassword123!"
        test_name = "Test User"
        
        # Test Registration
        try:
            register_data = {
                "email": test_email,
                "password": test_password,
                "name": test_name
            }
            
            response = self.session.post(f"{BACKEND_URL}/auth/register", json=register_data)
            
            if response.status_code == 200:
                data = response.json()
                if data.get("success") and data.get("user"):
                    self.user_id = data["user"]["id"]
                    # Extract session token from cookies
                    if 'session_token' in self.session.cookies:
                        self.session_token = self.session.cookies['session_token']
                    self.log_result("User Registration", True, f"User registered successfully with ID: {self.user_id}")
                    return True
                else:
                    self.log_result("User Registration", False, "Registration response missing required fields", data)
            else:
                self.log_result("User Registration", False, f"Registration failed with status {response.status_code}", response.text)
                
        except Exception as e:
            self.log_result("User Registration", False, f"Registration error: {str(e)}")
            
        return False
    
    def test_get_products(self):
        """Test getting products for cart testing"""
        print("\n=== Testing Product Retrieval ===")
        
        try:
            response = self.session.get(f"{BACKEND_URL}/products?limit=5")
            
            if response.status_code == 200:
                products = response.json()
                if isinstance(products, list) and len(products) > 0:
                    self.test_products = products[:3]  # Store first 3 products for testing
                    self.log_result("Get Products", True, f"Retrieved {len(products)} products")
                    return True
                else:
                    self.log_result("Get Products", False, "No products found or invalid response format", products)
            else:
                self.log_result("Get Products", False, f"Failed to get products: {response.status_code}", response.text)
                
        except Exception as e:
            self.log_result("Get Products", False, f"Error getting products: {str(e)}")
            
        return False
    
    def test_cart_operations(self):
        """Test cart endpoints"""
        print("\n=== Testing Cart Operations ===")
        
        if not hasattr(self, 'test_products') or not self.test_products:
            self.log_result("Cart Operations", False, "No products available for cart testing")
            return False
        
        # Test getting empty cart
        try:
            response = self.session.get(f"{BACKEND_URL}/cart")
            if response.status_code == 200:
                cart_data = response.json()
                self.log_result("Get Empty Cart", True, "Successfully retrieved empty cart")
            else:
                self.log_result("Get Empty Cart", False, f"Failed to get cart: {response.status_code}", response.text)
                return False
        except Exception as e:
            self.log_result("Get Empty Cart", False, f"Error getting cart: {str(e)}")
            return False
        
        # Test adding items to cart
        cart_items_added = []
        for i, product in enumerate(self.test_products):
            try:
                cart_item = {
                    "product_id": product["id"],
                    "quantity": i + 1  # Different quantities for testing
                }
                
                response = self.session.post(f"{BACKEND_URL}/cart", json=cart_item)
                
                if response.status_code == 200:
                    data = response.json()
                    if data.get("success"):
                        cart_items_added.append(cart_item)
                        self.log_result(f"Add to Cart - {product['name']}", True, f"Added {cart_item['quantity']} items")
                    else:
                        self.log_result(f"Add to Cart - {product['name']}", False, "Success flag not true", data)
                else:
                    self.log_result(f"Add to Cart - {product['name']}", False, f"Failed: {response.status_code}", response.text)
                    
            except Exception as e:
                self.log_result(f"Add to Cart - {product['name']}", False, f"Error: {str(e)}")
        
        # Test getting cart with items
        try:
            response = self.session.get(f"{BACKEND_URL}/cart")
            if response.status_code == 200:
                cart_data = response.json()
                if cart_data.get("items") and len(cart_data["items"]) > 0:
                    self.log_result("Get Cart with Items", True, f"Cart contains {len(cart_data['items'])} items")
                    self.cart_items = cart_data["items"]
                    return True
                else:
                    self.log_result("Get Cart with Items", False, "Cart is empty after adding items", cart_data)
            else:
                self.log_result("Get Cart with Items", False, f"Failed: {response.status_code}", response.text)
        except Exception as e:
            self.log_result("Get Cart with Items", False, f"Error: {str(e)}")
            
        return False
    
    def test_order_creation_with_payment_methods(self):
        """Test order creation with different payment methods"""
        print("\n=== Testing Order Creation with Payment Methods ===")
        
        if not hasattr(self, 'test_products') or not self.test_products:
            self.log_result("Order Creation", False, "No products available for order testing")
            return False
        
        # Test shipping address
        shipping_address = {
            "fullName": "John Doe",
            "phone": "+1234567890",
            "province": "California",
            "city": "San Francisco",
            "address": "123 Test Street, Apt 4B"
        }
        
        # Test different payment methods
        payment_methods = ['card', 'cod', 'paypal']
        orders_created = []
        
        for i, payment_method in enumerate(payment_methods):
            try:
                # Add items to cart for each payment method test (since cart gets cleared after order)
                if i > 0:  # Skip for first iteration as cart already has items
                    for j, product in enumerate(self.test_products[:2]):  # Add 2 products
                        cart_item = {
                            "product_id": product["id"],
                            "quantity": 1
                        }
                        add_response = self.session.post(f"{BACKEND_URL}/cart", json=cart_item)
                        if add_response.status_code != 200:
                            self.log_result(f"Re-add to Cart for {payment_method}", False, 
                                          f"Failed to add items: {add_response.status_code}")
                            continue
                
                order_data = {
                    "shipping_address": shipping_address,
                    "payment_method": payment_method
                }
                
                response = self.session.post(f"{BACKEND_URL}/orders", json=order_data)
                
                if response.status_code == 200:
                    order = response.json()
                    
                    # Verify order structure
                    required_fields = ['id', 'items', 'total', 'shipping_address', 'status', 'created_at']
                    missing_fields = [field for field in required_fields if field not in order]
                    
                    if not missing_fields:
                        orders_created.append(order)
                        self.log_result(f"Create Order - {payment_method}", True, 
                                      f"Order created with ID: {order['id']}, Total: ${order['total']}")
                        
                        # Check if payment_method is in the response
                        if 'payment_method' in order:
                            if order['payment_method'] == payment_method:
                                self.log_result(f"Order Payment Method - {payment_method}", True, 
                                              f"Payment method correctly set to {payment_method}")
                            else:
                                self.log_result(f"Order Payment Method - {payment_method}", False, 
                                              f"Expected {payment_method}, got {order['payment_method']}")
                        else:
                            self.log_result(f"Order Payment Method - {payment_method}", False, 
                                          "payment_method field missing from order response")
                    else:
                        self.log_result(f"Create Order - {payment_method}", False, 
                                      f"Order missing required fields: {missing_fields}", order)
                else:
                    self.log_result(f"Create Order - {payment_method}", False, 
                                  f"Failed: {response.status_code}", response.text)
                    
            except Exception as e:
                self.log_result(f"Create Order - {payment_method}", False, f"Error: {str(e)}")
        
        self.orders_created = orders_created
        return len(orders_created) > 0
    
    def test_get_orders(self):
        """Test retrieving user orders"""
        print("\n=== Testing Order Retrieval ===")
        
        try:
            response = self.session.get(f"{BACKEND_URL}/orders")
            
            if response.status_code == 200:
                orders = response.json()
                
                if isinstance(orders, list):
                    self.log_result("Get Orders", True, f"Retrieved {len(orders)} orders")
                    
                    # Verify orders created in previous test appear
                    if hasattr(self, 'orders_created') and self.orders_created:
                        created_order_ids = {order['id'] for order in self.orders_created}
                        retrieved_order_ids = {order['id'] for order in orders}
                        
                        missing_orders = created_order_ids - retrieved_order_ids
                        if not missing_orders:
                            self.log_result("Order Persistence", True, "All created orders found in orders list")
                        else:
                            self.log_result("Order Persistence", False, 
                                          f"Missing orders in list: {missing_orders}")
                    
                    return True
                else:
                    self.log_result("Get Orders", False, "Invalid response format", orders)
            else:
                self.log_result("Get Orders", False, f"Failed: {response.status_code}", response.text)
                
        except Exception as e:
            self.log_result("Get Orders", False, f"Error: {str(e)}")
            
        return False
    
    def test_cart_clearing_after_order(self):
        """Test that cart is cleared after order creation"""
        print("\n=== Testing Cart Clearing After Order ===")
        
        try:
            response = self.session.get(f"{BACKEND_URL}/cart")
            
            if response.status_code == 200:
                cart_data = response.json()
                
                if cart_data.get("items") == [] or len(cart_data.get("items", [])) == 0:
                    self.log_result("Cart Clearing", True, "Cart successfully cleared after order creation")
                    return True
                else:
                    self.log_result("Cart Clearing", False, 
                                  f"Cart still contains {len(cart_data.get('items', []))} items", cart_data)
            else:
                self.log_result("Cart Clearing", False, f"Failed to get cart: {response.status_code}", response.text)
                
        except Exception as e:
            self.log_result("Cart Clearing", False, f"Error: {str(e)}")
            
        return False
    
    def run_all_tests(self):
        """Run all backend tests"""
        print("🚀 Starting Backend API Tests for Checkout and Payment Flow")
        print(f"Backend URL: {BACKEND_URL}")
        
        # Test sequence
        tests = [
            self.test_user_registration_and_login,
            self.test_get_products,
            self.test_cart_operations,
            self.test_order_creation_with_payment_methods,
            self.test_get_orders,
            self.test_cart_clearing_after_order
        ]
        
        for test in tests:
            try:
                test()
            except Exception as e:
                self.log_result(test.__name__, False, f"Unexpected error: {str(e)}")
        
        # Summary
        print("\n" + "="*60)
        print("📊 TEST SUMMARY")
        print("="*60)
        
        passed = sum(1 for result in self.test_results if result["success"])
        total = len(self.test_results)
        
        print(f"Total Tests: {total}")
        print(f"Passed: {passed}")
        print(f"Failed: {total - passed}")
        print(f"Success Rate: {(passed/total)*100:.1f}%")
        
        # Show failed tests
        failed_tests = [result for result in self.test_results if not result["success"]]
        if failed_tests:
            print("\n❌ FAILED TESTS:")
            for test in failed_tests:
                print(f"  • {test['test']}: {test['message']}")
        
        return passed == total

if __name__ == "__main__":
    tester = BackendTester()
    success = tester.run_all_tests()
    sys.exit(0 if success else 1)
from fastapi import FastAPI, APIRouter, HTTPException, Cookie, Response, Depends, Query
from fastapi.responses import JSONResponse
from fastapi.encoders import jsonable_encoder
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone, timedelta
import requests
from bson import ObjectId
from auth_utils import verify_password, get_password_hash, create_access_token

def clean_objectids(obj):
    """Recursively convert ObjectIds to strings in a dictionary or list"""
    if isinstance(obj, dict):
        return {key: clean_objectids(value) for key, value in obj.items()}
    elif isinstance(obj, list):
        return [clean_objectids(item) for item in obj]
    elif isinstance(obj, ObjectId):
        return str(obj)
    else:
        return obj

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Models
class User(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    name: str
    picture: Optional[str] = None
    google_id: Optional[str] = None
    password_hash: Optional[str] = None
    loyalty_points: int = 0
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class Session(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    session_token: str
    expires_at: datetime
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class Product(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    description: str
    price: float
    category: str
    images: List[str]
    stock: int = 100
    rating: float = 4.5
    reviews_count: int = 0
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class Category(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    slug: str
    image: str

class CartItem(BaseModel):
    product_id: str
    quantity: int = 1

class Cart(BaseModel):
    model_config = ConfigDict(extra="ignore")
    user_id: str
    items: List[CartItem] = []
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class Wishlist(BaseModel):
    model_config = ConfigDict(extra="ignore")
    user_id: str
    product_ids: List[str] = []
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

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

# Auth Request/Response Models
class RegisterRequest(BaseModel):
    email: EmailStr
    password: str
    name: str

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class AuthResponse(BaseModel):
    success: bool
    user: dict
    message: Optional[str] = None

# Auth Helper
async def get_current_user(session_token: Optional[str] = Cookie(None)):
    if not session_token:
        return None
    
    session = await db.sessions.find_one({"session_token": session_token})
    if not session:
        return None
    
    # Check if session expired
    if isinstance(session['expires_at'], str):
        expires_at = datetime.fromisoformat(session['expires_at'])
    else:
        expires_at = session['expires_at']
    
    if expires_at < datetime.now(timezone.utc):
        await db.sessions.delete_one({"session_token": session_token})
        return None
    
    user = await db.users.find_one({"id": session['user_id']}, {"_id": 0})
    return user

# Auth Routes
@api_router.post("/auth/session")
async def create_session(response: Response, session_id: str = Query(...)):
    try:
        # Get user data from Emergent Auth
        headers = {"X-Session-ID": session_id}
        auth_response = requests.get(
            "https://demobackend.emergentagent.com/auth/v1/env/oauth/session-data",
            headers=headers
        )
        
        if auth_response.status_code != 200:
            raise HTTPException(status_code=401, detail="Invalid session ID")
        
        user_data = auth_response.json()
        
        # Check if user exists
        existing_user = await db.users.find_one({"email": user_data["email"]}, {"_id": 0})
        
        if not existing_user:
            # Create new user
            new_user = User(
                email=user_data["email"],
                name=user_data["name"],
                picture=user_data.get("picture"),
                google_id=user_data["id"]
            )
            user_dict = new_user.model_dump()
            user_dict['created_at'] = user_dict['created_at'].isoformat()
            await db.users.insert_one(user_dict)
            user_id = new_user.id
            
            # Create empty cart and wishlist
            cart = Cart(user_id=user_id)
            cart_dict = cart.model_dump()
            cart_dict['updated_at'] = cart_dict['updated_at'].isoformat()
            await db.carts.insert_one(cart_dict)
            
            wishlist = Wishlist(user_id=user_id)
            wishlist_dict = wishlist.model_dump()
            wishlist_dict['updated_at'] = wishlist_dict['updated_at'].isoformat()
            await db.wishlists.insert_one(wishlist_dict)
        else:
            user_id = existing_user["id"]
        
        # Create session
        session = Session(
            user_id=user_id,
            session_token=user_data["session_token"],
            expires_at=datetime.now(timezone.utc) + timedelta(days=7)
        )
        session_dict = session.model_dump()
        session_dict['expires_at'] = session_dict['expires_at'].isoformat()
        session_dict['created_at'] = session_dict['created_at'].isoformat()
        await db.sessions.insert_one(session_dict)
        
        # Set cookie
        response.set_cookie(
            key="session_token",
            value=user_data["session_token"],
            httponly=True,
            secure=True,
            samesite="none",
            max_age=7 * 24 * 60 * 60,
            path="/"
        )
        
        return {"success": True, "user": user_data}
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/auth/me")
async def get_me(user = Depends(get_current_user)):
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    return user

@api_router.post("/auth/logout")
async def logout(response: Response, session_token: Optional[str] = Cookie(None)):
    if session_token:
        await db.sessions.delete_one({"session_token": session_token})
    
    response.delete_cookie(key="session_token", path="/")
    return {"success": True}

# Traditional Email/Password Auth
@api_router.post("/auth/register", response_model=AuthResponse)
async def register(request: RegisterRequest, response: Response):
    try:
        # Check if user already exists
        existing_user = await db.users.find_one({"email": request.email})
        if existing_user:
            raise HTTPException(status_code=400, detail="Email already registered")
        
        # Hash password
        hashed_password = get_password_hash(request.password)
        
        # Create new user
        new_user = User(
            email=request.email,
            name=request.name,
            password_hash=hashed_password,
            loyalty_points=100  # Welcome bonus
        )
        
        user_dict = new_user.model_dump()
        user_dict['created_at'] = user_dict['created_at'].isoformat()
        await db.users.insert_one(user_dict)
        
        # Create empty cart and wishlist
        cart = Cart(user_id=new_user.id)
        cart_dict = cart.model_dump()
        cart_dict['updated_at'] = cart_dict['updated_at'].isoformat()
        await db.carts.insert_one(cart_dict)
        
        wishlist = Wishlist(user_id=new_user.id)
        wishlist_dict = wishlist.model_dump()
        wishlist_dict['updated_at'] = wishlist_dict['updated_at'].isoformat()
        await db.wishlists.insert_one(wishlist_dict)
        
        # Create JWT token
        access_token = create_access_token(data={"sub": new_user.id, "email": new_user.email})
        
        # Create session
        session = Session(
            user_id=new_user.id,
            session_token=access_token,
            expires_at=datetime.now(timezone.utc) + timedelta(days=7)
        )
        session_dict = session.model_dump()
        session_dict['expires_at'] = session_dict['expires_at'].isoformat()
        session_dict['created_at'] = session_dict['created_at'].isoformat()
        await db.sessions.insert_one(session_dict)
        
        # Set cookie
        response.set_cookie(
            key="session_token",
            value=access_token,
            httponly=True,
            secure=True,
            samesite="none",
            max_age=7 * 24 * 60 * 60,
            path="/"
        )
        
        # Prepare user response (exclude password_hash)
        user_response = {
            "id": new_user.id,
            "email": new_user.email,
            "name": new_user.name,
            "picture": new_user.picture,
            "loyalty_points": new_user.loyalty_points
        }
        
        return AuthResponse(success=True, user=user_response, message="Registration successful")
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@api_router.post("/auth/login", response_model=AuthResponse)
async def login(request: LoginRequest, response: Response):
    try:
        # Find user by email
        user = await db.users.find_one({"email": request.email})
        if not user:
            raise HTTPException(status_code=401, detail="Invalid email or password")
        
        # Check if user has password (not OAuth-only user)
        if not user.get("password_hash"):
            raise HTTPException(status_code=400, detail="Please use Google login for this account")
        
        # Verify password
        if not verify_password(request.password, user["password_hash"]):
            raise HTTPException(status_code=401, detail="Invalid email or password")
        
        # Create JWT token
        access_token = create_access_token(data={"sub": user["id"], "email": user["email"]})
        
        # Create or update session
        await db.sessions.delete_many({"user_id": user["id"]})  # Remove old sessions
        session = Session(
            user_id=user["id"],
            session_token=access_token,
            expires_at=datetime.now(timezone.utc) + timedelta(days=7)
        )
        session_dict = session.model_dump()
        session_dict['expires_at'] = session_dict['expires_at'].isoformat()
        session_dict['created_at'] = session_dict['created_at'].isoformat()
        await db.sessions.insert_one(session_dict)
        
        # Set cookie
        response.set_cookie(
            key="session_token",
            value=access_token,
            httponly=True,
            secure=True,
            samesite="none",
            max_age=7 * 24 * 60 * 60,
            path="/"
        )
        
        # Prepare user response (exclude password_hash)
        user_response = {
            "id": user["id"],
            "email": user["email"],
            "name": user["name"],
            "picture": user.get("picture"),
            "loyalty_points": user.get("loyalty_points", 0)
        }
        
        return AuthResponse(success=True, user=user_response, message="Login successful")
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Products Routes
@api_router.get("/products", response_model=List[Product])
async def get_products(
    category: Optional[str] = None,
    min_price: Optional[float] = None,
    max_price: Optional[float] = None,
    sort: Optional[str] = "newest",
    limit: int = 50,
    skip: int = 0
):
    query = {}
    
    if category:
        query["category"] = category
    
    if min_price is not None:
        query.setdefault("price", {})["$gte"] = min_price
    
    if max_price is not None:
        query.setdefault("price", {})["$lte"] = max_price
    
    # Sort
    sort_options = {
        "newest": [("created_at", -1)],
        "price_low": [("price", 1)],
        "price_high": [("price", -1)],
        "popular": [("reviews_count", -1)]
    }
    sort_by = sort_options.get(sort, [("created_at", -1)])
    
    products = await db.products.find(query, {"_id": 0}).sort(sort_by).skip(skip).limit(limit).to_list(limit)
    
    for product in products:
        if isinstance(product['created_at'], str):
            product['created_at'] = datetime.fromisoformat(product['created_at'])
    
    return products

@api_router.get("/products/{product_id}", response_model=Product)
async def get_product(product_id: str):
    product = await db.products.find_one({"id": product_id}, {"_id": 0})
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    if isinstance(product['created_at'], str):
        product['created_at'] = datetime.fromisoformat(product['created_at'])
    
    return product

@api_router.get("/search")
async def search_products(q: str, limit: int = 20):
    products = await db.products.find(
        {"$or": [
            {"name": {"$regex": q, "$options": "i"}},
            {"description": {"$regex": q, "$options": "i"}}
        ]},
        {"_id": 0}
    ).limit(limit).to_list(limit)
    
    for product in products:
        if isinstance(product['created_at'], str):
            product['created_at'] = datetime.fromisoformat(product['created_at'])
    
    return products

# Categories Routes
@api_router.get("/categories", response_model=List[Category])
async def get_categories():
    categories = await db.categories.find({}, {"_id": 0}).to_list(100)
    return categories

# Cart Routes
@api_router.get("/cart")
async def get_cart(user = Depends(get_current_user)):
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    cart = await db.carts.find_one({"user_id": user["id"]}, {"_id": 0})
    if not cart:
        return {"user_id": user["id"], "items": []}
    
    # Get product details for cart items
    cart_with_details = []
    for item in cart.get("items", []):
        product = await db.products.find_one({"id": item["product_id"]}, {"_id": 0})
        if product:
            cart_with_details.append({
                "product": product,
                "quantity": item["quantity"]
            })
    
    return {"items": cart_with_details}

@api_router.post("/cart")
async def add_to_cart(item: CartItem, user = Depends(get_current_user)):
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    # Check if product exists
    product = await db.products.find_one({"id": item.product_id})
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    cart = await db.carts.find_one({"user_id": user["id"]})
    
    if not cart:
        # Create new cart
        cart = Cart(user_id=user["id"], items=[item.model_dump()])
        cart_dict = cart.model_dump()
        cart_dict['updated_at'] = cart_dict['updated_at'].isoformat()
        await db.carts.insert_one(cart_dict)
    else:
        # Update existing cart
        items = cart.get("items", [])
        existing_item = next((i for i in items if i["product_id"] == item.product_id), None)
        
        if existing_item:
            existing_item["quantity"] += item.quantity
        else:
            items.append(item.model_dump())
        
        await db.carts.update_one(
            {"user_id": user["id"]},
            {"$set": {"items": items, "updated_at": datetime.now(timezone.utc).isoformat()}}
        )
    
    return {"success": True}

@api_router.put("/cart/{product_id}")
async def update_cart_item(product_id: str, quantity: int = Query(...), user = Depends(get_current_user)):
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    cart = await db.carts.find_one({"user_id": user["id"]})
    if not cart:
        raise HTTPException(status_code=404, detail="Cart not found")
    
    items = cart.get("items", [])
    item = next((i for i in items if i["product_id"] == product_id), None)
    
    if not item:
        raise HTTPException(status_code=404, detail="Item not in cart")
    
    if quantity <= 0:
        items = [i for i in items if i["product_id"] != product_id]
    else:
        item["quantity"] = quantity
    
    await db.carts.update_one(
        {"user_id": user["id"]},
        {"$set": {"items": items, "updated_at": datetime.now(timezone.utc).isoformat()}}
    )
    
    return {"success": True}

@api_router.delete("/cart/{product_id}")
async def remove_from_cart(product_id: str, user = Depends(get_current_user)):
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    cart = await db.carts.find_one({"user_id": user["id"]})
    if cart:
        items = [i for i in cart.get("items", []) if i["product_id"] != product_id]
        await db.carts.update_one(
            {"user_id": user["id"]},
            {"$set": {"items": items, "updated_at": datetime.now(timezone.utc).isoformat()}}
        )
    
    return {"success": True}

@api_router.delete("/cart")
async def clear_cart(user = Depends(get_current_user)):
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    await db.carts.update_one(
        {"user_id": user["id"]},
        {"$set": {"items": [], "updated_at": datetime.now(timezone.utc).isoformat()}}
    )
    
    return {"success": True}

# Wishlist Routes
@api_router.get("/wishlist")
async def get_wishlist(user = Depends(get_current_user)):
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    wishlist = await db.wishlists.find_one({"user_id": user["id"]}, {"_id": 0})
    if not wishlist:
        return {"products": []}
    
    # Get product details
    products = []
    for product_id in wishlist.get("product_ids", []):
        product = await db.products.find_one({"id": product_id}, {"_id": 0})
        if product:
            if isinstance(product['created_at'], str):
                product['created_at'] = datetime.fromisoformat(product['created_at'])
            products.append(product)
    
    return {"products": products}

@api_router.post("/wishlist/{product_id}")
async def add_to_wishlist(product_id: str, user = Depends(get_current_user)):
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    # Check if product exists
    product = await db.products.find_one({"id": product_id})
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    wishlist = await db.wishlists.find_one({"user_id": user["id"]})
    
    if not wishlist:
        wishlist = Wishlist(user_id=user["id"], product_ids=[product_id])
        wishlist_dict = wishlist.model_dump()
        wishlist_dict['updated_at'] = wishlist_dict['updated_at'].isoformat()
        await db.wishlists.insert_one(wishlist_dict)
    else:
        product_ids = wishlist.get("product_ids", [])
        if product_id not in product_ids:
            product_ids.append(product_id)
            await db.wishlists.update_one(
                {"user_id": user["id"]},
                {"$set": {"product_ids": product_ids, "updated_at": datetime.now(timezone.utc).isoformat()}}
            )
    
    return {"success": True}

@api_router.delete("/wishlist/{product_id}")
async def remove_from_wishlist(product_id: str, user = Depends(get_current_user)):
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    wishlist = await db.wishlists.find_one({"user_id": user["id"]})
    if wishlist:
        product_ids = [pid for pid in wishlist.get("product_ids", []) if pid != product_id]
        await db.wishlists.update_one(
            {"user_id": user["id"]},
            {"$set": {"product_ids": product_ids, "updated_at": datetime.now(timezone.utc).isoformat()}}
        )
    
    return {"success": True}

# Orders Routes
@api_router.post("/orders")
async def create_order(order_data: dict, user = Depends(get_current_user)):
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    # Get cart items
    cart = await db.carts.find_one({"user_id": user["id"]}, {"_id": 0})
    if not cart or not cart.get("items"):
        raise HTTPException(status_code=400, detail="Cart is empty")
    
    # Create order items
    order_items = []
    total = 0
    
    for item in cart["items"]:
        product = await db.products.find_one({"id": item["product_id"]}, {"_id": 0})
        if product:
            order_item = OrderItem(
                product_id=product["id"],
                product_name=product["name"],
                product_image=product["images"][0],
                quantity=item["quantity"],
                price=product["price"]
            )
            order_items.append(order_item.model_dump())
            total += product["price"] * item["quantity"]
    
    # Create order
    order = Order(
        user_id=user["id"],
        items=order_items,
        total=total,
        payment_method=order_data.get("payment_method", "card"),
        shipping_address=order_data.get("shipping_address", {})
    )
    
    order_dict = order.model_dump()
    order_dict['created_at'] = order_dict['created_at'].isoformat()
    
    # Clean any ObjectIds before inserting
    clean_order_dict = clean_objectids(order_dict)
    
    # Try to return without database operations first
    try:
        # Test serialization
        import json
        json.dumps(clean_order_dict)
        
        # If serialization works, do database operations
        await db.orders.insert_one(clean_order_dict.copy())
        
        # Clear cart
        await db.carts.update_one(
            {"user_id": user["id"]},
            {"$set": {"items": [], "updated_at": datetime.now(timezone.utc).isoformat()}}
        )
        
        return JSONResponse(content=clean_order_dict)
        
    except Exception as e:
        # If there's still an issue, return a simple response
        return JSONResponse(content={
            "error": f"Serialization issue: {str(e)}",
            "order_id": clean_order_dict.get("id", "unknown"),
            "total": clean_order_dict.get("total", 0),
            "status": "created_with_issues"
        })

@api_router.get("/orders", response_model=List[Order])
async def get_orders(user = Depends(get_current_user)):
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    orders = await db.orders.find({"user_id": user["id"]}, {"_id": 0}).sort("created_at", -1).to_list(100)
    
    for order in orders:
        if isinstance(order['created_at'], str):
            order['created_at'] = datetime.fromisoformat(order['created_at'])
    
    return orders

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
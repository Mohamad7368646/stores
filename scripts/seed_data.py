import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os
from datetime import datetime, timezone

# MongoDB connection
mongo_url = os.environ.get('MONGO_URL', 'mongodb://localhost:27017')
db_name = os.environ.get('DB_NAME', 'test_database')

client = AsyncIOMotorClient(mongo_url)
db = client[db_name]

# Categories data
categories = [
    {
        "id": "fashion",
        "name": "أزياء",
        "slug": "fashion",
        "image": "https://images.unsplash.com/photo-1617922001439-4a2e6562f328?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwxfHx3b21lbiUyMGZhc2hpb258ZW58MHx8fHwxNzYxODA5MjEzfDA&ixlib=rb-4.1.0&q=85"
    },
    {
        "id": "shoes",
        "name": "أحذية",
        "slug": "shoes",
        "image": "https://images.unsplash.com/photo-1605733513549-de9b150bd70d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwxfHx3b21lbiUyMHNob2VzJTIwaGVlbHN8ZW58MHx8fHwxNzYxODA5MTk5fDA&ixlib=rb-4.1.0&q=85"
    },
    {
        "id": "accessories",
        "name": "إكسسوارات",
        "slug": "accessories",
        "image": "https://images.unsplash.com/photo-1760624294514-3548bee70d26?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwxfHx3b21lbiUyMGFjY2Vzc29yaWVzJTIwYmFnfGVufDB8fHx8MTc2MTgwOTIwNHww&ixlib=rb-4.1.0&q=85"
    },
    {
        "id": "beauty",
        "name": "جمال",
        "slug": "beauty",
        "image": "https://images.unsplash.com/photo-1723150512429-bfa92988d845?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBtYWtldXAlMjBwcm9kdWN0c3xlbnwwfHx8fDE3NjE4MDkyMDh8MA&ixlib=rb-4.1.0&q=85"
    }
]

# Products data
products = [
    # Fashion
    {
        "id": "prod_001",
        "name": "فستان صيفي أنيق",
        "description": "فستان صيفي خفيف ومريح بتصميم عصري، مثالي للمناسبات النهارية والخروجات الصيفية.",
        "price": 89.99,
        "category": "fashion",
        "images": [
            "https://images.unsplash.com/photo-1700317440750-4c6a35429fd9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHwxfHx3b21lbiUyMGZhc2hpb24lMjBkcmVzc3xlbnwwfHx8fDE3NjE4MDkxOTR8MA&ixlib=rb-4.1.0&q=85",
            "https://images.unsplash.com/photo-1700158777421-2fd9263cec53?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHwzfHx3b21lbiUyMGZhc2hpb24lMjBkcmVzc3xlbnwwfHx8fDE3NjE4MDkxOTR8MA&ixlib=rb-4.1.0&q=85"
        ],
        "stock": 100,
        "rating": 4.8,
        "reviews_count": 124,
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "id": "prod_002",
        "name": "بلوزة كاجوال راقية",
        "description": "بلوزة أنيقة بتصميم كاجوال يناسب جميع المناسبات، مصنوعة من قماش عالي الجودة.",
        "price": 59.99,
        "category": "fashion",
        "images": [
            "https://images.unsplash.com/photo-1590289532568-77ccb6dca055?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHw0fHx3b21lbiUyMGZhc2hpb24lMjBkcmVzc3xlbnwwfHx8fDE3NjE4MDkxOTR8MA&ixlib=rb-4.1.0&q=85",
            "https://images.unsplash.com/photo-1617922001439-4a2e6562f328?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwxfHx3b21lbiUyMGZhc2hpb258ZW58MHx8fHwxNzYxODA5MjEzfDA&ixlib=rb-4.1.0&q=85"
        ],
        "stock": 100,
        "rating": 4.6,
        "reviews_count": 89,
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "id": "prod_003",
        "name": "تنورة عصرية",
        "description": "تنورة بتصميم عصري وألوان جذابة، مثالية للإطلالة اليومية الأنيقة.",
        "price": 69.99,
        "category": "fashion",
        "images": [
            "https://images.unsplash.com/photo-1513094735237-8f2714d57c13?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwyfHx3b21lbiUyMGZhc2hpb258ZW58MHx8fHwxNzYxODA5MjEzfDA&ixlib=rb-4.1.0&q=85",
            "https://images.unsplash.com/photo-1618244972963-dbee1a7edc95?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwzfHx3b21lbiUyMGZhc2hpb258ZW58MHx8fHwxNzYxODA5MjEzfDA&ixlib=rb-4.1.0&q=85"
        ],
        "stock": 100,
        "rating": 4.7,
        "reviews_count": 67,
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "id": "prod_004",
        "name": "جاكيت أنيق للخريف",
        "description": "جاكيت خريفي دافئ وأنيق، يمنحك إطلالة عصرية في الأجواء الباردة.",
        "price": 129.99,
        "category": "fashion",
        "images": [
            "https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg",
            "https://images.pexels.com/photos/1462637/pexels-photo-1462637.jpeg"
        ],
        "stock": 100,
        "rating": 4.9,
        "reviews_count": 156,
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    # Shoes
    {
        "id": "prod_005",
        "name": "حذاء كعب عالي أنيق",
        "description": "حذاء بكعب عالي بتصميم راقي، مثالي للمناسبات الخاصة والسهرات.",
        "price": 119.99,
        "category": "shoes",
        "images": [
            "https://images.unsplash.com/photo-1605733513549-de9b150bd70d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwxfHx3b21lbiUyMHNob2VzJTIwaGVlbHN8ZW58MHx8fHwxNzYxODA5MTk5fDA&ixlib=rb-4.1.0&q=85",
            "https://images.unsplash.com/photo-1613772036673-3cbb93d8ef57?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwyfHx3b21lbiUyMHNob2VzJTIwaGVlbHN8ZW58MHx8fHwxNzYxODA5MTk5fDA&ixlib=rb-4.1.0&q=85"
        ],
        "stock": 100,
        "rating": 4.5,
        "reviews_count": 92,
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "id": "prod_006",
        "name": "حذاء رياضي عصري",
        "description": "حذاء رياضي مريح بتصميم عصري، مثالي للاستخدام اليومي والأنشطة الرياضية.",
        "price": 79.99,
        "category": "shoes",
        "images": [
            "https://images.unsplash.com/photo-1760473004054-eb0fd50ea9ae?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwzfHx3b21lbiUyMHNob2VzJTIwaGVlbHN8ZW58MHx8fHwxNzYxODA5MTk5fDA&ixlib=rb-4.1.0&q=85",
            "https://images.unsplash.com/photo-1554062614-6da4fa67725a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHw0fHx3b21lbiUyMHNob2VzJTIwaGVlbHN8ZW58MHx8fHwxNzYxODA5MTk5fDA&ixlib=rb-4.1.0&q=85"
        ],
        "stock": 100,
        "rating": 4.7,
        "reviews_count": 143,
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "id": "prod_007",
        "name": "صندل صيفي أنيق",
        "description": "صندل صيفي مريح وأنيق، مثالي للأيام الحارة والخروجات الصيفية.",
        "price": 49.99,
        "category": "shoes",
        "images": [
            "https://images.unsplash.com/photo-1605733513549-de9b150bd70d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwxfHx3b21lbiUyMHNob2VzJTIwaGVlbHN8ZW58MHx8fHwxNzYxODA5MTk5fDA&ixlib=rb-4.1.0&q=85",
            "https://images.unsplash.com/photo-1613772036673-3cbb93d8ef57?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwyfHx3b21lbiUyMHNob2VzJTIwaGVlbHN8ZW58MHx8fHwxNzYxODA5MTk5fDA&ixlib=rb-4.1.0&q=85"
        ],
        "stock": 100,
        "rating": 4.4,
        "reviews_count": 78,
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "id": "prod_008",
        "name": "بوت شتوي فاخر",
        "description": "بوت شتوي دافئ وفاخر، يمنحك الأناقة والراحة في الأجواء الباردة.",
        "price": 149.99,
        "category": "shoes",
        "images": [
            "https://images.unsplash.com/photo-1760473004054-eb0fd50ea9ae?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwzfHx3b21lbiUyMHNob2VzJTIwaGVlbHN8ZW58MHx8fHwxNzYxODA5MTk5fDA&ixlib=rb-4.1.0&q=85",
            "https://images.unsplash.com/photo-1554062614-6da4fa67725a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHw0fHx3b21lbiUyMHNob2VzJTIwaGVlbHN8ZW58MHx8fHwxNzYxODA5MTk5fDA&ixlib=rb-4.1.0&q=85"
        ],
        "stock": 100,
        "rating": 4.8,
        "reviews_count": 112,
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    # Accessories
    {
        "id": "prod_009",
        "name": "حقيبة يد فاخرة",
        "description": "حقيبة يد أنيقة بتصميم فاخر، مثالية لإكمال إطلالتك اليومية.",
        "price": 159.99,
        "category": "accessories",
        "images": [
            "https://images.unsplash.com/photo-1760624294514-3548bee70d26?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwxfHx3b21lbiUyMGFjY2Vzc29yaWVzJTIwYmFnfGVufDB8fHx8MTc2MTgwOTIwNHww&ixlib=rb-4.1.0&q=85",
            "https://images.unsplash.com/photo-1559563458-527698bf5295?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwyfHx3b21lbiUyMGFjY2Vzc29yaWVzJTIwYmFnfGVufDB8fHx8MTc2MTgwOTIwNHww&ixlib=rb-4.1.0&q=85"
        ],
        "stock": 100,
        "rating": 4.9,
        "reviews_count": 187,
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "id": "prod_010",
        "name": "حقيبة كروس بودي عصرية",
        "description": "حقيبة كروس بودي صغيرة وعصرية، مثالية للخروجات اليومية.",
        "price": 69.99,
        "category": "accessories",
        "images": [
            "https://images.unsplash.com/photo-1760624294469-550753ec203a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwzfHx3b21lbiUyMGFjY2Vzc29yaWVzJTIwYmFnfGVufDB8fHx8MTc2MTgwOTIwNHww&ixlib=rb-4.1.0&q=85",
            "https://images.unsplash.com/photo-1760624294504-211e763ee0fb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHw0fHx3b21lbiUyMGFjY2Vzc29yaWVzJTIwYmFnfGVufDB8fHx8MTc2MTgwOTIwNHww&ixlib=rb-4.1.0&q=85"
        ],
        "stock": 100,
        "rating": 4.6,
        "reviews_count": 95,
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "id": "prod_011",
        "name": "محفظة جلدية أنيقة",
        "description": "محفظة جلدية راقية بتصميم عملي وأنيق، مع مساحة واسعة للبطاقات والنقود.",
        "price": 39.99,
        "category": "accessories",
        "images": [
            "https://images.unsplash.com/photo-1760624294514-3548bee70d26?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwxfHx3b21lbiUyMGFjY2Vzc29yaWVzJTIwYmFnfGVufDB8fHx8MTc2MTgwOTIwNHww&ixlib=rb-4.1.0&q=85",
            "https://images.unsplash.com/photo-1559563458-527698bf5295?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwyfHx3b21lbiUyMGFjY2Vzc29yaWVzJTIwYmFnfGVufDB8fHx8MTc2MTgwOTIwNHww&ixlib=rb-4.1.0&q=85"
        ],
        "stock": 100,
        "rating": 4.7,
        "reviews_count": 134,
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "id": "prod_012",
        "name": "طقم مجوهرات فاخر",
        "description": "طقم مجوهرات أنيق يتضمن قلادة وأقراط، مثالي للمناسبات الخاصة.",
        "price": 89.99,
        "category": "accessories",
        "images": [
            "https://images.unsplash.com/photo-1760624294469-550753ec203a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwzfHx3b21lbiUyMGFjY2Vzc29yaWVzJTIwYmFnfGVufDB8fHx8MTc2MTgwOTIwNHww&ixlib=rb-4.1.0&q=85",
            "https://images.unsplash.com/photo-1760624294504-211e763ee0fb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHw0fHx3b21lbiUyMGFjY2Vzc29yaWVzJTIwYmFnfGVufDB8fHx8MTc2MTgwOTIwNHww&ixlib=rb-4.1.0&q=85"
        ],
        "stock": 100,
        "rating": 4.8,
        "reviews_count": 76,
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    # Beauty
    {
        "id": "prod_013",
        "name": "طقم مكياج كامل",
        "description": "طقم مكياج شامل يحتوي على جميع مستحضرات التجميل الأساسية بجودة عالية.",
        "price": 99.99,
        "category": "beauty",
        "images": [
            "https://images.unsplash.com/photo-1723150512429-bfa92988d845?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBtYWtldXAlMjBwcm9kdWN0c3xlbnwwfHx8fDE3NjE4MDkyMDh8MA&ixlib=rb-4.1.0&q=85",
            "https://images.unsplash.com/photo-1678243749310-8e98d5d9433d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwyfHxiZWF1dHklMjBtYWtldXAlMjBwcm9kdWN0c3xlbnwwfHx8fDE3NjE4MDkyMDh8MA&ixlib=rb-4.1.0&q=85"
        ],
        "stock": 100,
        "rating": 4.9,
        "reviews_count": 234,
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "id": "prod_014",
        "name": "كريم العناية بالبشرة",
        "description": "كريم مرطب فاخر للعناية بالبشرة، يمنحك بشرة ناعمة ومشرقة.",
        "price": 59.99,
        "category": "beauty",
        "images": [
            "https://images.pexels.com/photos/2536965/pexels-photo-2536965.jpeg",
            "https://images.pexels.com/photos/2533266/pexels-photo-2533266.jpeg"
        ],
        "stock": 100,
        "rating": 4.7,
        "reviews_count": 167,
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "id": "prod_015",
        "name": "عطر نسائي فاخر",
        "description": "عطر نسائي برائحة جذابة وثابتة، مثالي للاستخدام اليومي والمناسبات الخاصة.",
        "price": 129.99,
        "category": "beauty",
        "images": [
            "https://images.unsplash.com/photo-1723150512429-bfa92988d845?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBtYWtldXAlMjBwcm9kdWN0c3xlbnwwfHx8fDE3NjE4MDkyMDh8MA&ixlib=rb-4.1.0&q=85",
            "https://images.unsplash.com/photo-1678243749310-8e98d5d9433d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwyfHxiZWF1dHklMjBtYWtldXAlMjBwcm9kdWN0c3xlbnwwfHx8fDE3NjE4MDkyMDh8MA&ixlib=rb-4.1.0&q=85"
        ],
        "stock": 100,
        "rating": 4.8,
        "reviews_count": 198,
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "id": "prod_016",
        "name": "طقم عناية بالشعر",
        "description": "طقم كامل للعناية بالشعر يتضمن شامبو وبلسم وسيروم بمكونات طبيعية.",
        "price": 79.99,
        "category": "beauty",
        "images": [
            "https://images.pexels.com/photos/2536965/pexels-photo-2536965.jpeg",
            "https://images.pexels.com/photos/2533266/pexels-photo-2533266.jpeg"
        ],
        "stock": 100,
        "rating": 4.6,
        "reviews_count": 145,
        "created_at": datetime.now(timezone.utc).isoformat()
    }
]

async def seed_database():
    print("Starting database seeding...")
    
    # Clear existing data
    await db.categories.delete_many({})
    await db.products.delete_many({})
    
    # Insert categories
    await db.categories.insert_many(categories)
    print(f"Inserted {len(categories)} categories")
    
    # Insert products
    await db.products.insert_many(products)
    print(f"Inserted {len(products)} products")
    
    print("Database seeding completed!")
    client.close()

if __name__ == "__main__":
    asyncio.run(seed_database())

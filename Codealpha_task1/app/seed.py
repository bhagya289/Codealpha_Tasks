import os
from datetime import datetime, timedelta
from app import db
from app.models import (
    User, Category, Product, ProductImage, Review, Coupon,
    Order, OrderItem,
)
from app.utils import slugify, generate_order_id


def seed_database():
    if User.query.first():
        return

    admin = User(
        name="Store Admin",
        email="admin@store.com",
        role="admin",
        address="1 Admin Way",
        city="Mumbai",
        state="Maharashtra",
        pincode="400001",
    )
    admin.set_password("admin123")
    db.session.add(admin)

    customer = User(
        name="Rahul Sharma",
        email="rahul@example.com",
        role="customer",
        address="2 Customer Street",
        city="Delhi",
        state="Delhi",
        pincode="110001",
    )
    customer.set_password("customer123")
    db.session.add(customer)

    customer2 = User(
        name="Priya Patel",
        email="priya@example.com",
        role="customer",
        address="45 Lake View Road",
        city="Bangalore",
        state="Karnataka",
        pincode="560001",
    )
    customer2.set_password("customer123")
    db.session.add(customer2)

    customer3 = User(
        name="Amit Kumar",
        email="amit@example.com",
        role="customer",
        address="78 MG Road",
        city="Pune",
        state="Maharashtra",
        pincode="411001",
    )
    customer3.set_password("customer123")
    db.session.add(customer3)
    db.session.commit()

    categories_data = [
        ("Electronics", "Latest gadgets, phones, laptops and accessories", "bi-laptop",
         "https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&cs=tinysrgb&w=600"),
        ("Fashion", "Trendy clothing and accessories for every occasion", "bi-bag-heart",
         "https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=600"),
        ("Shoes", "Footwear for running, training, and casual wear", "bi-shoe-prints",
         "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=600"),
        ("Watches", "Premium timepieces and smartwatches", "bi-smartwatch",
         "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=600"),
        ("Beauty", "Skincare, cosmetics, and personal care products", "bi-flower1",
         "https://images.pexels.com/photos/2253833/pexels-photo-2253833.jpeg?auto=compress&cs=tinysrgb&w=600"),
        ("Home & Kitchen", "Furniture, cookware, and home decor essentials", "bi-house-heart",
         "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600"),
    ]
    cats = {}
    for name, desc, icon, img in categories_data:
        c = Category(name=name, slug=slugify(name), description=desc, icon=icon, image=img)
        db.session.add(c)
        db.session.commit()
        cats[name] = c

    # (name, desc, price, dprice, cat, brand, stock, main_img, featured, bestseller, new, trending, [extra_imgs])
    products_data = [
        # ===== Electronics (10) =====
        ("Wireless Bluetooth Headphones", "Premium over-ear headphones with active noise cancellation, 40-hour battery life, and crystal-clear sound. Features soft memory-foam ear cups and fast charging.", 4999, 3499, "Electronics", "SoundWave", 25,
         "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800", True, True, True, True,
         ["https://images.pexels.com/photos/3394651/pexels-photo-3394651.jpeg?auto=compress&cs=tinysrgb&w=800",
          "https://images.pexels.com/photos/3394652/pexels-photo-3394652.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Smart Watch Series 7", "Track your fitness, heart rate, sleep, and notifications with this sleek smartwatch. Water-resistant up to 50m with 7-day battery life.", 8999, 6499, "Electronics", "TechFit", 40,
         "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=800", True, True, False, True,
         ["https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("4K Action Camera", "Waterproof action camera with 4K video, image stabilization, and wireless connectivity. Includes mounting accessories.", 12999, 9999, "Electronics", "GoSnap", 15,
         "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=800", False, True, True, False,
         ["https://images.pexels.com/photos/249809/pexels-photo-249809.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Mechanical Gaming Keyboard", "RGB backlit mechanical keyboard with hot-swappable switches and aluminum frame. Perfect for gaming and programming.", 3499, 2799, "Electronics", "KeyPro", 60,
         "https://images.pexels.com/photos/211525/pexels-photo-211525.jpeg?auto=compress&cs=tinysrgb&w=800", False, False, True, True,
         ["https://images.pexels.com/photos/1772123/pexels-photo-1772123.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Portable Power Bank 20000mAh", "Fast-charging power bank with USB-C PD and dual output ports. Charges your phone up to 5 times.", 1999, 1299, "Electronics", "PowerUp", 100,
         "https://images.pexels.com/photos/3606344/pexels-photo-3606344.jpeg?auto=compress&cs=tinysrgb&w=800", True, False, False, True,
         ["https://images.pexels.com/photos/4068314/pexels-photo-4068314.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Wireless Charging Pad", "Sleek 15W wireless charging pad compatible with all Qi-enabled devices. Fast charge with temperature protection.", 1499, 999, "Electronics", "ChargeMax", 80,
         "https://images.pexels.com/photos/4526473/pexels-photo-4526473.jpeg?auto=compress&cs=tinysrgb&w=800", False, False, True, True,
         ["https://images.pexels.com/photos/4526474/pexels-photo-4526474.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Bluetooth Speaker Mini", "Compact portable speaker with 360-degree sound, waterproof design, and 12-hour playtime.", 2499, 1799, "Electronics", "SoundWave", 55,
         "https://images.pexels.com/photos/1279107/pexels-photo-1279107.jpeg?auto=compress&cs=tinysrgb&w=800", True, True, False, True,
         ["https://images.pexels.com/photos/1666320/pexels-photo-1666320.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("HD Webcam Pro", "1080p HD webcam with auto-focus, built-in microphone, and low-light correction for professional video calls.", 2999, 2199, "Electronics", "ClearView", 35,
         "https://images.pexels.com/photos/4558325/pexels-photo-4558325.jpeg?auto=compress&cs=tinysrgb&w=800", False, False, True, False,
         ["https://images.pexels.com/photos/4558326/pexels-photo-4558326.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Gaming Mouse RGB", "High-precision gaming mouse with 16000 DPI, programmable buttons, and customizable RGB lighting.", 1799, 1299, "Electronics", "GameOn", 70,
         "https://images.pexels.com/photos/211525/pexels-photo-211525.jpeg?auto=compress&cs=tinysrgb&w=800", False, True, True, True,
         ["https://images.pexels.com/photos/1421346/pexels-photo-1421346.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Noise Cancelling Earbuds", "True wireless earbuds with active noise cancellation, transparency mode, and 24-hour total battery life.", 3999, 2999, "Electronics", "SoundWave", 45,
         "https://images.pexels.com/photos/3784221/pexels-photo-3784221.jpeg?auto=compress&cs=tinysrgb&w=800", True, False, True, True,
         ["https://images.pexels.com/photos/3784222/pexels-photo-3784222.jpeg?auto=compress&cs=tinysrgb&w=800"]),

        # ===== Fashion (10) =====
        ("Men's Classic Denim Jacket", "Timeless denim jacket made from premium cotton with a tailored fit. Perfect for layering in any season.", 2999, 1999, "Fashion", "UrbanStyle", 50,
         "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=800", True, True, True, True,
         ["https://images.pexels.com/photos/1183267/pexels-photo-1183267.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Women's Summer Floral Dress", "Lightweight floral dress perfect for summer outings and beach days. Breathable rayon fabric with adjustable straps.", 2499, 1799, "Fashion", "Bloom", 35,
         "https://images.pexels.com/photos/2065200/pexels-photo-2065200.jpeg?auto=compress&cs=tinysrgb&w=800", True, True, True, True,
         ["https://images.pexels.com/photos/2065201/pexels-photo-2065201.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Leather Crossbody Bag", "Genuine leather crossbody bag with adjustable strap and multiple compartments. Elegant design for everyday use.", 3999, 2999, "Fashion", "LuxLeather", 20,
         "https://images.pexels.com/photos/904350/pexels-photo-904350.jpeg?auto=compress&cs=tinysrgb&w=800", False, True, False, True,
         ["https://images.pexels.com/photos/904351/pexels-photo-904351.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Men's Cotton T-Shirt Pack of 3", "Premium cotton t-shirts in white, black, and navy. Breathable fabric with a modern fit. Machine washable.", 1499, 999, "Fashion", "UrbanStyle", 120,
         "https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=800", True, False, False, True,
         ["https://images.pexels.com/photos/1656685/pexels-photo-1656685.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Women's Winter Wool Coat", "Elegant wool blend coat with belted waist and warm inner lining. Perfect for cold winter days.", 5999, 4499, "Fashion", "WarmStyle", 18,
         "https://images.pexels.com/photos/2065200/pexels-photo-2065200.jpeg?auto=compress&cs=tinysrgb&w=800", False, True, True, False,
         ["https://images.pexels.com/photos/769733/pexels-photo-769733.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Aviator Sunglasses", "Polarized aviator sunglasses with UV400 protection and a lightweight metal frame. Unisex design.", 1499, 999, "Fashion", "SunView", 120,
         "https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg?auto=compress&cs=tinysrgb&w=800", False, False, True, True,
         ["https://images.pexels.com/photos/701878/pexels-photo-701878.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Silk Scarf Premium", "Luxurious silk scarf with elegant floral print. Adds a touch of sophistication to any outfit.", 1999, 1499, "Fashion", "LuxLeather", 40,
         "https://images.pexels.com/photos/2065200/pexels-photo-2065200.jpeg?auto=compress&cs=tinysrgb&w=800", False, False, True, False,
         ["https://images.pexels.com/photos/45055/pexels-photo-45055.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Men's Formal Shirt", "Crisp formal shirt in sky blue with wrinkle-resistant fabric. Slim fit with spread collar.", 1799, 1299, "Fashion", "ClassFit", 65,
         "https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=800", True, False, False, True,
         ["https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Women's Handbag Tote", "Spacious tote bag with vegan leather, gold-tone hardware, and laptop compartment. Perfect for work.", 3499, 2499, "Fashion", "Bloom", 28,
         "https://images.pexels.com/photos/904350/pexels-photo-904350.jpeg?auto=compress&cs=tinysrgb&w=800", False, True, True, True,
         ["https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Men's Leather Belt", "Genuine leather belt with brushed steel buckle. Classic design that complements both formal and casual wear.", 999, 699, "Fashion", "LuxLeather", 90,
         "https://images.pexels.com/photos/45055/pexels-photo-45055.jpeg?auto=compress&cs=tinysrgb&w=800", False, False, False, False,
         ["https://images.pexels.com/photos/1183267/pexels-photo-1183267.jpeg?auto=compress&cs=tinysrgb&w=800"]),

        # ===== Shoes (8) =====
        ("Running Sneakers Pro", "Breathable mesh running shoes with cushioned soles for all-day comfort. Lightweight design with energy-return foam.", 3499, 2499, "Shoes", "SwiftStep", 75,
         "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800", True, True, True, True,
         ["https://images.pexels.com/photos/2529149/pexels-photo-2529149.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Classic White Sneakers", "Minimalist white sneakers made from premium leather. Versatile design that goes with everything.", 2999, 2199, "Shoes", "SwiftStep", 60,
         "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=800", True, True, False, True,
         ["https://images.pexels.com/photos/1598508/pexels-photo-1598508.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Hiking Boots Waterproof", "Durable waterproof hiking boots with grippy outsoles and ankle support. Built for rugged terrain.", 4999, 3799, "Shoes", "TrekKing", 30,
         "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800", False, True, True, False,
         ["https://images.pexels.com/photos-1456736/pexels-photo-1456736.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Formal Leather Shoes", "Handcrafted leather formal shoes with cushioned insole. Perfect for office wear and special occasions.", 3999, 2999, "Shoes", "ClassFit", 40,
         "https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=800", False, False, True, True,
         ["https://images.pexels.com/photos-298864/pexels-photo-298864.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Women's Heels Elegant", "Elegant stiletto heels with cushioned footbed and non-slip sole. Perfect for parties and events.", 2799, 1999, "Shoes", "Bloom", 35,
         "https://images.pexels.com/photos-336372/pexels-photo-336372.jpeg?auto=compress&cs=tinysrgb&w=800", True, False, True, True,
         ["https://images.pexels.com/photos/1456706/pexels-photo-1456706.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Casual Canvas Shoes", "Comfortable canvas shoes with rubber sole and breathable upper. Unisex design in multiple colors.", 1499, 999, "Shoes", "UrbanStyle", 100,
         "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=800", False, False, False, True,
         ["https://images.pexels.com/photos-2421374/pexels-photo-2421374.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Sports Training Shoes", "Cross-training shoes with lateral support and durable outsole. Built for gym workouts and training.", 3299, 2399, "Shoes", "TrekKing", 50,
         "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800", False, True, True, True,
         ["https://images.pexels.com/photos-1240892/pexels-photo-1240892.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Kids Sneakers Light-Up", "Fun light-up sneakers for kids with Velcro straps and cushioned sole. Available in multiple sizes.", 1799, 1299, "Shoes", "SwiftStep", 80,
         "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800", False, False, True, False,
         ["https://images.pexels.com/photos-1456736/pexels-photo-1456736.jpeg?auto=compress&cs=tinysrgb&w=800"]),

        # ===== Watches (8) =====
        ("Luxury Automatic Watch", "Stainless steel automatic watch with sapphire crystal and exhibition caseback. Water-resistant to 100m.", 14999, 11999, "Watches", "TimeLux", 12,
         "https://images.pexels.com/photos-190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=800", True, True, True, True,
         ["https://images.pexels.com/photos-190820/pexels-photo-190820.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Smart Fitness Watch", "GPS-enabled fitness watch with heart rate monitor, sleep tracking, and 14-day battery life. 50m water-resistant.", 6999, 4999, "Watches", "TechFit", 50,
         "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=800", True, True, False, True,
         ["https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Classic Leather Watch", "Timeless analog watch with genuine leather strap and Roman numeral dial. Perfect for formal occasions.", 3999, 2999, "Watches", "TimeLux", 35,
         "https://images.pexels.com/photos-277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=800", False, True, False, True,
         ["https://images.pexels.com/photos-277391/pexels-photo-277391.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Digital Sport Watch", "Rugged digital sport watch with stopwatch, alarm, and LED backlight. Shock-resistant and water-resistant.", 1999, 1399, "Watches", "GameOn", 70,
         "https://images.pexels.com/photos-437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=800", False, False, True, True,
         ["https://images.pexels.com/photos-125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Rose Gold Minimalist Watch", "Elegant rose gold watch with minimalist dial and mesh strap. Perfect for everyday wear.", 4999, 3799, "Watches", "TimeLux", 25,
         "https://images.pexels.com/photos-190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=800", True, False, True, True,
         ["https://images.pexels.com/photos-460624/pexels-photo-460624.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Diver's Watch Professional", "Professional dive watch with 200m water resistance, rotating bezel, and luminous hands. Built for underwater adventures.", 8999, 6999, "Watches", "TrekKing", 18,
         "https://images.pexels.com/photos-277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=800", False, True, False, False,
         ["https://images.pexels.com/photos-190820/pexels-photo-190820.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Smart Watch with AMOLED", "Premium smartwatch with AMOLED display, NFC payments, and ECG monitoring. Compatible with iOS and Android.", 9999, 7499, "Watches", "TechFit", 30,
         "https://images.pexels.com/photos-437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=800", True, True, True, True,
         ["https://images.pexels.com/photos-393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Chronograph Steel Watch", "Stainless steel chronograph watch with tachymeter bezel and date display. Sporty yet sophisticated.", 5999, 4499, "Watches", "TimeLux", 22,
         "https://images.pexels.com/photos-277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=800", False, False, True, True,
         ["https://images.pexels.com/photos-125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=800"]),

        # ===== Beauty (7) =====
        ("Vitamin C Face Serum", "Brightening vitamin C serum that reduces dark spots and boosts radiance. Suitable for all skin types.", 1299, 899, "Beauty", "GlowLab", 200,
         "https://images.pexels.com/photos-3373736/pexels-photo-3373736.jpeg?auto=compress&cs=tinysrgb&w=800", True, True, True, True,
         ["https://images.pexels.com/photos-3373737/pexels-photo-3373737.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Matte Lipstick Set 6 Shades", "Long-lasting matte lipstick set with 6 trendy nude and bold shades. Enriched with vitamin E.", 999, 699, "Beauty", "ColorPop", 150,
         "https://images.pexels.com/photos-2533266/pexels-photo-2533266.jpeg?auto=compress&cs=tinysrgb&w=800", False, True, False, True,
         ["https://images.pexels.com/photos-2533267/pexels-photo-2533267.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Hair Care Combo", "Sulfate-free shampoo and conditioner duo for smooth, shiny hair. Enriched with argan oil and keratin.", 1499, 1099, "Beauty", "SilkLocks", 90,
         "https://images.pexels.com/photos-3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=800", True, False, True, True,
         ["https://images.pexels.com/photos-3993450/pexels-photo-3993450.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Hydrating Face Cream", "24-hour hydrating face cream with hyaluronic acid and ceramides. Non-greasy formula for daily use.", 1799, 1299, "Beauty", "GlowLab", 110,
         "https://images.pexels.com/photos-3373736/pexels-photo-3373736.jpeg?auto=compress&cs=tinysrgb&w=800", True, True, True, True,
         ["https://images.pexels.com/photos-5938587/pexels-photo-5938587.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Eye Shadow Palette 12 Colors", "Highly pigmented eyeshadow palette with 12 versatile shades. Matte and shimmer finishes.", 1599, 1099, "Beauty", "ColorPop", 75,
         "https://images.pexels.com/photos-2533266/pexels-photo-2533266.jpeg?auto=compress&cs=tinysrgb&w=800", False, False, True, True,
         ["https://images.pexels.com/photos-2531558/pexels-photo-2531558.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Nail Polish Set of 6", "Long-lasting gel-effect nail polish set in 6 vibrant colors. Quick-dry formula with high shine.", 799, 499, "Beauty", "ColorPop", 130,
         "https://images.pexels.com/photos-2533267/pexels-photo-2533267.jpeg?auto=compress&cs=tinysrgb&w=800", False, False, False, True,
         ["https://images.pexels.com/photos-6621339/pexels-photo-6621339.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Sunscreen SPF 50", "Lightweight SPF 50 sunscreen with broad-spectrum protection. Non-greasy and suitable for all skin types.", 899, 599, "Beauty", "GlowLab", 160,
         "https://images.pexels.com/photos-3373736/pexels-photo-3373736.jpeg?auto=compress&cs=tinysrgb&w=800", True, False, True, True,
         ["https://images.pexels.com/photos-5938587/pexels-photo-5938587.jpeg?auto=compress&cs=tinysrgb&w=800"]),

        # ===== Home & Kitchen (7) =====
        ("Scandinavian Floor Lamp", "Minimalist floor lamp with warm LED lighting and a wooden base. Adjustable brightness with touch control.", 3999, 2999, "Home & Kitchen", "NordicHome", 30,
         "https://images.pexels.com/photos-1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=800", True, False, True, True,
         ["https://images.pexels.com/photos-1112599/pexels-photo-1112599.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Ceramic Dinner Set 12 Pieces", "Elegant 12-piece ceramic dinner set, dishwasher and microwave safe. Modern design in soft colors.", 4999, 3799, "Home & Kitchen", "HomeChef", 25,
         "https://images.pexels.com/photos-2684024/pexels-photo-2684024.jpeg?auto=compress&cs=tinysrgb&w=800", False, True, False, True,
         ["https://images.pexels.com/photos-2684025/pexels-photo-2684025.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Memory Foam Pillows 2 Pack", "Orthopedic memory foam pillows that contour to your neck for better sleep. Hypoallergenic and dust mite resistant.", 1999, 1299, "Home & Kitchen", "DreamRest", 80,
         "https://images.pexels.com/photos-6585758/pexels-photo-6585758.jpeg?auto=compress&cs=tinysrgb&w=800", True, True, True, False,
         ["https://images.pexels.com/photos-6585759/pexels-photo-6585759.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Non-Stick Cookware Set 8 Pieces", "Premium non-stick cookware set with 8 essential pieces. PFOA-free coating with even heat distribution.", 6999, 4999, "Home & Kitchen", "HomeChef", 20,
         "https://images.pexels.com/photos-2639022/pexels-photo-2639022.jpeg?auto=compress&cs=tinysrgb&w=800", True, True, True, True,
         ["https://images.pexels.com/photos-2639023/pexels-photo-2639023.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Indoor Plant Set of 3", "Set of 3 low-maintenance indoor plants in decorative pots. Perfect for adding greenery to your home.", 1499, 1099, "Home & Kitchen", "GreenSpace", 45,
         "https://images.pexels.com/photos-1084199/pexels-photo-1084199.jpeg?auto=compress&cs=tinysrgb&w=800", False, False, True, True,
         ["https://images.pexels.com/photos-1084200/pexels-photo-1084200.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Coffee Maker Deluxe", "Programmable coffee maker with 12-cup capacity, thermal carafe, and brew strength control. Perfect for coffee lovers.", 5999, 4499, "Home & Kitchen", "HomeChef", 28,
         "https://images.pexels.com/photos-2074130/pexels-photo-2074130.jpeg?auto=compress&cs=tinysrgb&w=800", True, True, True, True,
         ["https://images.pexels.com/photos-2074131/pexels-photo-2074131.jpeg?auto=compress&cs=tinysrgb&w=800"]),
        ("Aromatic Scented Candles Set", "Set of 3 scented soy candles with lavender, vanilla, and sandalwood fragrances. Long-lasting burn time.", 1299, 899, "Home & Kitchen", "NordicHome", 95,
         "https://images.pexels.com/photos-3270223/pexels-photo-3270223.jpeg?auto=compress&cs=tinysrgb&w=800", False, False, False, True,
         ["https://images.pexels.com/photos-3270224/pexels-photo-3270224.jpeg?auto=compress&cs=tinysrgb&w=800"]),
    ]

    for (name, desc, price, dprice, cat_name, brand, stock, img,
         featured, bestseller, new_arrival, trending, extra_imgs) in products_data:
        p = Product(
            name=name, slug=slugify(name), description=desc, price=price,
            discount_price=dprice, category_id=cats[cat_name].id, brand=brand,
            stock=stock, main_image=img, is_featured=featured,
            is_bestseller=bestseller, is_new_arrival=new_arrival,
            is_trending=trending,
        )
        db.session.add(p)
        db.session.commit()
        db.session.add(ProductImage(product_id=p.id, image=img))
        for ei in extra_imgs:
            db.session.add(ProductImage(product_id=p.id, image=ei))
        db.session.commit()

    # Reviews spread across products and users
    review_users = [customer, customer2, customer3]
    reviews_data = [
        (1, 0, 5, "Amazing sound quality and very comfortable to wear for hours. Best purchase this year!"),
        (1, 1, 4, "Great headphones but a bit pricey. Sound quality is top-notch though."),
        (2, 2, 5, "Battery life is incredible. The fitness tracking is very accurate."),
        (3, 0, 4, "Great action camera for the price. Video quality is excellent outdoors."),
        (6, 1, 5, "Perfect thickness and great grip for yoga. Highly recommend!"),
        (11, 2, 5, "The denim jacket fits perfectly and looks stylish with everything."),
        (12, 0, 5, "Beautiful floral dress, got many compliments. Fabric is very comfortable."),
        (13, 1, 4, "Lovely bag, good quality leather. Wish it had a bit more space inside."),
        (21, 2, 5, "These running shoes are incredibly comfortable. Great for daily runs."),
        (22, 0, 4, "Clean white sneakers, goes with everything. Runs slightly small though."),
        (31, 1, 5, "Beautiful watch, looks very premium. The automatic movement is smooth."),
        (32, 2, 5, "GPS tracking is very accurate. Battery lasts almost 2 weeks on a charge."),
        (37, 0, 5, "My skin looks brighter after two weeks of use. Highly recommend!"),
        (38, 1, 4, "Nice shades, good pigmentation. The nude tones are perfect for daily wear."),
        (39, 2, 5, "Left my hair so smooth and shiny. The argan oil smell is amazing."),
        (43, 0, 5, "Elegant lamp, warm light is perfect for reading. Touch control is handy."),
        (46, 1, 5, "These pillows changed my sleep. No more neck pain in the morning."),
        (47, 2, 4, "Good cookware set, heats evenly. Non-stick coating works well so far."),
        (49, 0, 5, "Makes amazing coffee every morning. The thermal carafe keeps it hot for hours."),
        (2, 1, 4, "Good smartwatch, but the app could use some improvements."),
        (7, 2, 5, "Powerful little speaker! Sound fills the whole room. Waterproof is a plus."),
        (14, 0, 4, "Nice t-shirts, soft fabric. Fit is as expected. Good value for 3 pieces."),
        (25, 1, 5, "Lightweight and very comfortable for gym workouts. Great support."),
        (33, 2, 5, "Classic leather watch, looks better in person. Strap is good quality."),
    ]
    for pid, uidx, rating, comment in reviews_data:
        db.session.add(Review(
            product_id=pid, user_id=review_users[uidx].id,
            rating=rating, comment=comment,
        ))
    db.session.commit()

    # Coupons
    db.session.add(Coupon(code="WELCOME10", discount_percent=10, max_discount=500))
    db.session.add(Coupon(code="SAVE20", discount_percent=20, max_discount=1000))
    db.session.add(Coupon(code="FLAT50", discount_percent=50, max_discount=2000))
    db.session.add(Coupon(code="MEGA30", discount_percent=30, max_discount=1500))
    db.session.commit()

    # Demo orders
    demo_orders = [
        (customer.id, [1, 11, 21], [1, 1, 1], "Delivered", "COD", "Paid"),
        (customer.id, [31, 37], [1, 2], "Shipped", "UPI", "Paid"),
        (customer2.id, [22, 12], [1, 1], "Processing", "Card", "Paid"),
        (customer3.id, [46, 49], [1, 1], "Delivered", "COD", "Paid"),
        (customer2.id, [7, 32], [2, 1], "Pending", "COD", "Unpaid"),
    ]
    for uid, pids, qtys, status, pay_method, pay_status in demo_orders:
        items_data = []
        subtotal = 0
        for pid, qty in zip(pids, qtys):
            prod = Product.query.get(pid)
            price = prod.final_price
            sub = price * qty
            subtotal += sub
            items_data.append((prod, qty, price, sub))
        tax = round(subtotal * 0.08, 2)
        shipping = 0 if subtotal >= 1000 else 50
        grand = subtotal + tax + shipping
        order = Order(
            order_id=generate_order_id(),
            user_id=uid,
            status=status,
            total=round(subtotal, 2),
            tax=tax,
            shipping=shipping,
            discount=0,
            grand_total=round(grand, 2),
            payment_method=pay_method,
            payment_status=pay_status,
            shipping_address="Demo Address, Mumbai, Maharashtra, 400001",
            billing_address="Demo Address, Mumbai, Maharashtra, 400001",
            created_at=datetime.utcnow() - timedelta(days=len(demo_orders) - demo_orders.index((uid, pids, qtys, status, pay_method, pay_status))),
        )
        db.session.add(order)
        db.session.commit()
        for prod, qty, price, sub in items_data:
            db.session.add(OrderItem(
                order_id=order.id,
                product_id=prod.id,
                product_name=prod.name,
                product_image=prod.main_image,
                price=price,
                quantity=qty,
                subtotal=sub,
            ))
    db.session.commit()

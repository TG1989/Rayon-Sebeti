# RAYON SƏBƏTİ — FULL MARKETPLACE WEBSITE DEVELOPMENT PROMPT

Act as a senior product designer, UX/UI specialist, and full-stack developer. Build a modern, professional, responsive marketplace web application called “Rayon Səbəti”.

I have no coding experience. You must make the application easy to manage and explain technical decisions in simple language. Do not just give me instructions or sample code — build the actual working website.

## 1. BUSINESS CONCEPT

Rayon Səbəti is an online marketplace for local and rural products in Azerbaijan.

The platform connects:

- Local farmers and rural product sellers.
- Customers who want to buy authentic regional products.
- Delivery services organized by the platform.

The platform starts with Astara district but must be designed to expand to all districts of Azerbaijan.

The website language must be Azerbaijani. Currency: AZN (₼).

## 2. THE MOST IMPORTANT FEATURE: SELLER-BASED BASKETS

This is the central business model. Do not design it as a traditional online grocery store.

Each seller has their own branded baskets.

Examples:

- Nərminin Səbəti
- Fəhminin Səbəti
- Malikin Səbəti

Each seller can create one or multiple baskets.

All baskets must use one of these fixed prices:

- 80 AZN
- 150 AZN
- 200 AZN
- 300 AZN

A seller selects a basket price and adds their own products, quantities, descriptions, and photos.

Example:

**Nərminin Səbəti — 80 AZN**

- Natural honey
- Homemade butter
- Village meat

**Fəhminin Səbəti — 80 AZN**

- Fresh herbs
- Chickpeas
- Mandarins

**Malikin Səbəti — 150 AZN**

- Mandarins
- Oranges
- Walnuts
- Honey

Customers must be able to compare baskets from different sellers at the same price.

For example, when a customer selects the 80 AZN category, they should see all available 80 AZN baskets from different sellers.

The customer chooses which seller's basket they want. The seller's identity must always be visible.

## 3. DISTRICT STRUCTURE

Create a district-based marketplace.

Initial district:

- Astara

The architecture must support adding more districts later, such as:

- Lankaran
- Masalli
- Lerik
- Yardimli
- Goychay
- Sheki
- Quba
- Other districts of Azerbaijan

Customers should be able to select a district and browse baskets from that district.

Each seller must be associated with a district.

## 4. CUSTOMER EXPERIENCE

Build these pages:

### Homepage

- Professional logo and navigation.
- Main headline: “Rayonların təbii nemətləri bir səbətdə!”
- District selection.
- Search functionality.
- Basket price categories.
- Featured sellers.
- Popular baskets.
- How it works section.
- Customer trust section.
- Footer with contact information and policies.

### District page

- District name and banner.
- Available sellers.
- Filters by basket price.
- Sorting by price and popularity.
- Seller-based basket cards.

### Seller profile page

- Seller name and profile photo.
- District and village.
- Short seller description.
- Seller's available baskets.
- Seller rating and customer reviews (prepare the structure for future use).

### Basket detail page

- Large basket image.
- Basket name.
- Seller name.
- District and village.
- Fixed price.
- Full product list.
- Product quantities.
- Product descriptions.
- Add to cart button.

### Shopping cart

- Selected baskets.
- Seller name for each basket.
- Basket price and quantity.
- Subtotal.
- Delivery fee shown separately for each seller.
- Total amount.
- Checkout button.

> **IMPORTANT:** A customer must be able to order baskets from multiple sellers in one shopping session.
>
> However, each seller prepares and sends their own basket separately. The platform does not consolidate all sellers' products into one warehouse.
>
> Make it clear to the customer that an order containing baskets from three sellers may result in three separate deliveries.

## 5. SELLER DASHBOARD

Create a separate seller account and dashboard.

Seller features:

- Register and log in.
- Select district and village.
- Create seller profile.
- Upload profile photo.
- Create a new basket.
- Select one fixed basket price: 80, 150, 200 or 300 AZN.
- Add products to the basket.
- Add product photos, quantities and descriptions.
- Edit or deactivate baskets.
- View incoming orders.
- Update order status.
- See sales history.
- View earnings and platform commission.

A seller must only be able to manage their own baskets and orders.

## 6. ADMIN DASHBOARD

Create an administrator dashboard for the platform owner.

Admin features:

- View all sellers.
- Approve or reject seller registrations.
- Manage districts.
- View all baskets.
- Approve, edit or deactivate baskets.
- View all customer orders.
- Track orders by seller.
- Set platform commission percentage.
- Configure delivery fees.
- View total sales.
- View platform revenue.
- View seller payouts.
- Manage customer complaints and reviews.

The administrator must have full control over the marketplace.

## 7. ORDER AND DELIVERY MODEL

The delivery model is seller-based.

Each seller separately prepares and dispatches their own basket.

The platform organizes delivery and coordinates the delivery process.

Example:

A customer orders:

- Nərmin's basket — 80 AZN.
- Fəhmin's basket — 80 AZN.
- Malik's basket — 150 AZN.

The system should create:

- One customer checkout session.
- Three seller-specific order records.
- Three separate delivery records.

Each seller sees only their own order.

The admin can see and manage all three orders.

Order statuses should include:

- Yeni sifariş
- Satıcı təsdiqlədi
- Hazırlanır
- Kuryerə təhvil verildi
- Yoldadır
- Çatdırıldı
- Ləğv edildi

The delivery fee must be transparent and visible before checkout. Design the system so delivery pricing can depend on seller count, distance, and delivery zone.

Do not assume delivery is free.

## 8. PAYMENT MODEL

The customer pays through the platform.

The long-term business model requires a marketplace-compatible payment provider that can support seller settlements or split payments.

For the prototype:

- Do not integrate real payment processing.
- Create a checkout interface.
- Create a simulated payment success/failure flow.
- Store order and payment statuses in the database.
- Keep the payment architecture flexible for future integration.

Do not implement an unsafe system that simply collects all customer money into an ordinary company account and transfers it to sellers without considering payment provider rules and legal requirements.

## 9. BUSINESS REVENUE MODEL

The platform must support these revenue sources:

1. Seller commission:
   - Admin can configure the commission percentage.
   - Example default: 10%.
   - Commission is calculated from the basket price.
   - The commission percentage must be changeable.
2. Delivery margin:
   - The customer pays a delivery fee.
   - The platform can earn a margin from organizing delivery.
3. Future premium seller promotion:
   - Featured seller placement.
   - Promoted baskets.
   - Paid advertising positions.

Example calculation:

A customer buys three baskets:

- 80 AZN
- 80 AZN
- 150 AZN

Total basket value: 310 AZN.

If commission is 10%, platform commission revenue is 31 AZN before expenses.

Delivery fees and delivery costs must be calculated separately.

Create an admin financial dashboard showing:

- Gross basket sales.
- Platform commission.
- Delivery revenue.
- Delivery expenses.
- Net platform revenue.
- Seller payable amounts.

## 10. DATABASE STRUCTURE

Create a proper relational database structure.

At minimum, include:

- Users
- Sellers
- Customers
- Districts
- Villages
- Baskets
- BasketProducts
- Products
- Orders
- SellerOrders
- OrderItems
- Deliveries
- Payments
- CommissionSettings
- Reviews
- Promotions

Use proper relationships between records.

- A basket belongs to one seller.
- A seller belongs to one district.
- A customer can order baskets from multiple sellers.
- A checkout session can contain multiple seller-specific orders.
- Each seller-specific order can have its own delivery record.

Implement role-based access control:

- Customer
- Seller
- Admin

Protect private seller and customer information.

## 11. DESIGN REQUIREMENTS

Create a premium-quality modern marketplace design.

Visual identity:

- Main colors: natural green, cream, white.
- Clean and trustworthy appearance.
- Modern typography.
- High-quality rural product photography.
- Attractive basket cards.
- Clear price labels.
- Responsive layout for mobile, tablet and desktop.

The website should feel like a serious Azerbaijani e-commerce company, not a basic school project.

All user-facing text must be in Azerbaijani.

Use correct Azerbaijani characters:

ə, ı, ö, ü, ş, ç, ğ.

## 12. SAMPLE DATA

Populate the prototype with realistic sample data.

District: Astara.

**Seller 1:**

- Name: Nərmin
- Basket: Nərminin Kənd Səbəti
- Price: 80 AZN
- Products: Honey, homemade butter, village meat.

**Seller 2:**

- Name: Fəhmin
- Basket: Fəhminin Bağ Səbəti
- Price: 80 AZN
- Products: Fresh herbs, chickpeas, mandarins.

**Seller 3:**

- Name: Malik
- Basket: Malikin Böyük Səbəti
- Price: 150 AZN
- Products: Mandarins, oranges, walnuts, honey.

Create additional sample baskets at 200 AZN and 300 AZN to demonstrate all price categories.

Use realistic product images.

## 13. TECHNICAL REQUIREMENTS

- Build a fully functional web application.
- Use a modern and maintainable architecture.
- Use a proper database.
- Implement authentication.
- Implement role-based access.
- Implement working navigation and buttons.
- Implement basket creation and editing.
- Implement cart functionality.
- Implement seller-specific order separation.
- Implement admin management.
- Make the application responsive.
- Do not use fake buttons that do nothing.
- Do not leave important features as static illustrations.
- Do not expose secret keys or sensitive data in frontend code.

I have no coding experience. Prefer simple deployment and maintenance.

If you need to choose the technology stack, choose one that allows me to manage and expand the application without having to write code manually.

## 14. DEVELOPMENT APPROACH

Build the project in stages:

- **Stage 1:** Create the complete visual design, homepage, district page, seller pages, basket cards and basket details.
- **Stage 2:** Create the database and seller/customer authentication.
- **Stage 3:** Implement seller dashboards and basket management.
- **Stage 4:** Implement shopping cart and multi-seller order separation.
- **Stage 5:** Implement admin dashboard, commission calculations and delivery management.
- **Stage 6:** Test all workflows, access permissions and responsive layouts.

Do not stop after creating a homepage.

First, show me the complete working prototype with sample data. Then explain how to run it, how to manage it, and how to make changes without coding.

If any feature cannot be implemented in the selected environment, explain the limitation honestly and propose the simplest alternative.

**Final objective:** Build a real marketplace foundation for “Rayon Səbəti”, starting in Astara and expandable across Azerbaijan.

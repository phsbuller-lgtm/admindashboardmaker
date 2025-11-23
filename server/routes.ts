import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { hashPassword, comparePasswords, getSessionExpiration, requireAuth, requireAdmin } from "./auth";
import { stripeService } from "./stripeService";
import { getStripePublishableKey } from "./stripeClient";
import { z } from "zod";
import {
  insertProductSchema,
  insertCustomerSchema,
  insertOrderSchema,
  insertTeamMemberSchema,
  insertContentSchema,
  insertContactSubmissionSchema,
  insertSettingsSchema,
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Products Routes
  app.get("/api/products", async (req, res) => {
    try {
      const products = await storage.getAllProducts();
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.getProduct(req.params.id);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch product" });
    }
  });

  app.post("/api/products", requireAdmin, async (req, res) => {
    try {
      const validatedData = insertProductSchema.parse(req.body);
      const product = await storage.createProduct(validatedData);
      res.status(201).json(product);
    } catch (error) {
      res.status(400).json({ error: "Invalid product data" });
    }
  });

  app.patch("/api/products/:id", requireAdmin, async (req, res) => {
    try {
      const validatedData = insertProductSchema.partial().parse(req.body);
      const product = await storage.updateProduct(req.params.id, validatedData);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json(product);
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: "Invalid product data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update product" });
    }
  });

  app.delete("/api/products/:id", requireAdmin, async (req, res) => {
    try {
      const success = await storage.deleteProduct(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete product" });
    }
  });

  // Customers Routes
  app.get("/api/customers", async (req, res) => {
    try {
      const customers = await storage.getAllCustomers();
      res.json(customers);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch customers" });
    }
  });

  app.get("/api/customers/:id", async (req, res) => {
    try {
      const customer = await storage.getCustomer(req.params.id);
      if (!customer) {
        return res.status(404).json({ error: "Customer not found" });
      }
      res.json(customer);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch customer" });
    }
  });

  app.post("/api/customers", requireAdmin, async (req, res) => {
    try {
      const validatedData = insertCustomerSchema.parse(req.body);
      const customer = await storage.createCustomer(validatedData);
      res.status(201).json(customer);
    } catch (error) {
      res.status(400).json({ error: "Invalid customer data" });
    }
  });

  app.patch("/api/customers/:id", requireAdmin, async (req, res) => {
    try {
      const validatedData = insertCustomerSchema.partial().parse(req.body);
      const customer = await storage.updateCustomer(req.params.id, validatedData);
      if (!customer) {
        return res.status(404).json({ error: "Customer not found" });
      }
      res.json(customer);
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: "Invalid customer data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update customer" });
    }
  });

  app.delete("/api/customers/:id", requireAdmin, async (req, res) => {
    try {
      const success = await storage.deleteCustomer(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Customer not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete customer" });
    }
  });

  // Orders Routes
  app.get("/api/orders", requireAdmin, async (req, res) => {
    try {
      const orders = await storage.getAllOrders();
      res.json(orders);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch orders" });
    }
  });

  app.get("/api/orders/:id", requireAuth, async (req, res) => {
    try {
      const user = (req as any).user;
      const order = await storage.getOrder(req.params.id);
      
      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }

      if (order.userId !== user.id && !user.isAdmin) {
        return res.status(403).json({ error: "Unauthorized" });
      }

      res.json(order);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch order" });
    }
  });

  app.post("/api/orders", requireAdmin, async (req, res) => {
    try {
      const validatedData = insertOrderSchema.parse(req.body);
      const order = await storage.createOrder(validatedData);
      res.status(201).json(order);
    } catch (error) {
      res.status(400).json({ error: "Invalid order data" });
    }
  });

  app.patch("/api/orders/:id", requireAdmin, async (req, res) => {
    try {
      const validatedData = insertOrderSchema.partial().parse(req.body);
      const order = await storage.updateOrder(req.params.id, validatedData);
      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }
      res.json(order);
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: "Invalid order data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update order" });
    }
  });

  app.delete("/api/orders/:id", requireAdmin, async (req, res) => {
    try {
      const success = await storage.deleteOrder(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Order not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete order" });
    }
  });

  // Team Members Routes
  app.get("/api/team", async (req, res) => {
    try {
      const teamMembers = await storage.getAllTeamMembers();
      res.json(teamMembers);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch team members" });
    }
  });

  app.get("/api/team/:id", async (req, res) => {
    try {
      const teamMember = await storage.getTeamMember(req.params.id);
      if (!teamMember) {
        return res.status(404).json({ error: "Team member not found" });
      }
      res.json(teamMember);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch team member" });
    }
  });

  app.post("/api/team", requireAdmin, async (req, res) => {
    try {
      const validatedData = insertTeamMemberSchema.parse(req.body);
      const teamMember = await storage.createTeamMember(validatedData);
      res.status(201).json(teamMember);
    } catch (error) {
      res.status(400).json({ error: "Invalid team member data" });
    }
  });

  app.patch("/api/team/:id", requireAdmin, async (req, res) => {
    try {
      const validatedData = insertTeamMemberSchema.partial().parse(req.body);
      const teamMember = await storage.updateTeamMember(req.params.id, validatedData);
      if (!teamMember) {
        return res.status(404).json({ error: "Team member not found" });
      }
      res.json(teamMember);
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: "Invalid team member data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update team member" });
    }
  });

  app.delete("/api/team/:id", requireAdmin, async (req, res) => {
    try {
      const success = await storage.deleteTeamMember(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Team member not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete team member" });
    }
  });

  // Content Routes
  app.get("/api/content", async (req, res) => {
    try {
      const content = await storage.getAllContent();
      res.json(content);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch content" });
    }
  });

  app.get("/api/content/type/:type", async (req, res) => {
    try {
      const content = await storage.getContentByType(req.params.type);
      res.json(content);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch content" });
    }
  });

  app.get("/api/content/:id", async (req, res) => {
    try {
      const content = await storage.getContent(req.params.id);
      if (!content) {
        return res.status(404).json({ error: "Content not found" });
      }
      res.json(content);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch content" });
    }
  });

  app.post("/api/content", requireAdmin, async (req, res) => {
    try {
      const validatedData = insertContentSchema.parse(req.body);
      const content = await storage.createContent(validatedData);
      res.status(201).json(content);
    } catch (error) {
      res.status(400).json({ error: "Invalid content data" });
    }
  });

  app.patch("/api/content/:id", requireAdmin, async (req, res) => {
    try {
      const validatedData = insertContentSchema.partial().parse(req.body);
      const content = await storage.updateContent(req.params.id, validatedData);
      if (!content) {
        return res.status(404).json({ error: "Content not found" });
      }
      res.json(content);
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: "Invalid content data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update content" });
    }
  });

  app.delete("/api/content/:id", requireAdmin, async (req, res) => {
    try {
      const success = await storage.deleteContent(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Content not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete content" });
    }
  });

  // Contact Submissions Routes
  app.get("/api/contact", requireAdmin, async (req, res) => {
    try {
      const submissions = await storage.getAllContactSubmissions();
      res.json(submissions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch contact submissions" });
    }
  });

  app.get("/api/contact/:id", requireAdmin, async (req, res) => {
    try {
      const submission = await storage.getContactSubmission(req.params.id);
      if (!submission) {
        return res.status(404).json({ error: "Submission not found" });
      }
      res.json(submission);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch submission" });
    }
  });

  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSubmissionSchema.parse(req.body);
      const submission = await storage.createContactSubmission(validatedData);
      res.status(201).json({ message: "Thank you for contacting us! We will get back to you soon.", data: submission });
    } catch (error) {
      res.status(400).json({ error: "Invalid contact submission data" });
    }
  });

  app.delete("/api/contact/:id", requireAdmin, async (req, res) => {
    try {
      const success = await storage.deleteContactSubmission(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Submission not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete submission" });
    }
  });

  // Settings Routes (public read, admin write)
  app.get("/api/settings", async (req, res) => {
    try {
      const settings = await storage.getAllSettings();
      res.json(settings);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch settings" });
    }
  });

  app.get("/api/settings/:key", async (req, res) => {
    try {
      const setting = await storage.getSetting(req.params.key);
      if (!setting) {
        return res.status(404).json({ error: "Setting not found" });
      }
      res.json(setting);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch setting" });
    }
  });

  app.post("/api/settings", requireAdmin, async (req, res) => {
    try {
      const validatedData = insertSettingsSchema.parse(req.body);
      const setting = await storage.createOrUpdateSetting(validatedData);
      res.status(200).json(setting);
    } catch (error) {
      res.status(400).json({ error: "Invalid setting data" });
    }
  });

  app.delete("/api/settings/:key", requireAdmin, async (req, res) => {
    try {
      const success = await storage.deleteSetting(req.params.key);
      if (!success) {
        return res.status(404).json({ error: "Setting not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete setting" });
    }
  });

  // Authentication Routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const { username, email, password } = req.body;
      
      if (!username || !email || !password) {
        return res.status(400).json({ error: "Username, email, and password are required" });
      }

      const existingUser = await storage.getUserByEmail(email);
      if (existingUser) {
        return res.status(409).json({ error: "Email already registered" });
      }

      const existingUsername = await storage.getUserByUsername(username);
      if (existingUsername) {
        return res.status(409).json({ error: "Username already taken" });
      }

      const hashedPassword = await hashPassword(password);
      const user = await storage.createUser({ username, email, password: hashedPassword });

      const session = await storage.createSession({
        userId: user.id,
        expiresAt: getSessionExpiration(),
      });

      res.status(201).json({
        user: { id: user.id, username: user.username, email: user.email, isAdmin: user.isAdmin },
        sessionId: session.id,
      });
    } catch (error) {
      console.error("Registration error:", error);
      res.status(500).json({ error: "Failed to register user" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      
      if (!email || !password) {
        return res.status(400).json({ error: "Email and password are required" });
      }

      const user = await storage.getUserByEmail(email);
      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const passwordValid = await comparePasswords(password, user.password);
      if (!passwordValid) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const session = await storage.createSession({
        userId: user.id,
        expiresAt: getSessionExpiration(),
      });

      res.json({
        user: { id: user.id, username: user.username, email: user.email, isAdmin: user.isAdmin },
        sessionId: session.id,
      });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ error: "Failed to login" });
    }
  });

  app.post("/api/auth/logout", requireAuth, async (req, res) => {
    try {
      const sessionId = (req as any).sessionId;
      await storage.deleteSession(sessionId);
      res.json({ message: "Logged out successfully" });
    } catch (error) {
      res.status(500).json({ error: "Failed to logout" });
    }
  });

  app.get("/api/auth/me", requireAuth, async (req, res) => {
    const user = (req as any).user;
    res.json({ id: user.id, username: user.username, email: user.email, isAdmin: user.isAdmin });
  });

  // Session endpoint for anonymous users
  app.post("/api/session", async (req, res) => {
    try {
      const session = await storage.createSession({
        userId: null,
        expiresAt: getSessionExpiration(),
      });
      res.json({ sessionId: session.id });
    } catch (error) {
      res.status(500).json({ error: "Failed to create session" });
    }
  });

  // Cart Routes
  app.get("/api/cart", async (req, res) => {
    try {
      const sessionId = req.headers.authorization?.replace('Bearer ', '');
      
      if (!sessionId) {
        return res.status(401).json({ error: "Session required. Please create a session first." });
      }

      const session = await storage.getSession(sessionId);
      
      if (!session || session.expiresAt <= new Date()) {
        return res.status(401).json({ error: "Invalid or expired session. Please create a new session." });
      }

      let cart;
      if (session.userId) {
        cart = await storage.getCartByUserId(session.userId);
      } else {
        cart = await storage.getCartBySessionId(session.id);
      }

      if (!cart) {
        cart = await storage.createCart({ 
          sessionId: session.userId ? null : session.id,
          userId: session.userId 
        });
      }

      const items = await storage.getCartItems(cart.id);
      const itemsWithProducts = await Promise.all(
        items.map(async (item) => {
          const product = await storage.getProduct(item.productId);
          return { ...item, product };
        })
      );

      res.json({ cart, items: itemsWithProducts });
    } catch (error) {
      console.error("Get cart error:", error);
      res.status(500).json({ error: "Failed to fetch cart" });
    }
  });

  app.post("/api/cart/items", async (req, res) => {
    try {
      const { productId, quantity } = req.body;
      const sessionId = req.headers.authorization?.replace('Bearer ', '');

      if (!sessionId) {
        return res.status(401).json({ error: "Session required. Please create a session first." });
      }

      if (!productId || !quantity) {
        return res.status(400).json({ error: "Product ID and quantity are required" });
      }

      const product = await storage.getProduct(productId);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }

      const session = await storage.getSession(sessionId);
      
      if (!session || session.expiresAt <= new Date()) {
        return res.status(401).json({ error: "Invalid or expired session. Please create a new session." });
      }

      let cart;
      if (session.userId) {
        cart = await storage.getCartByUserId(session.userId);
        if (!cart) {
          cart = await storage.createCart({ userId: session.userId, sessionId: null });
        }
      } else {
        cart = await storage.getCartBySessionId(session.id);
        if (!cart) {
          cart = await storage.createCart({ sessionId: session.id, userId: null });
        }
      }

      const existingItems = await storage.getCartItems(cart!.id);
      const existingItem = existingItems.find(item => item.productId === productId);

      if (existingItem) {
        const updated = await storage.updateCartItem(existingItem.id, existingItem.quantity + quantity);
        return res.json(updated);
      }

      const item = await storage.addCartItem({
        cartId: cart!.id,
        productId,
        quantity,
        price: product.price,
      });

      res.status(201).json(item);
    } catch (error) {
      console.error("Add to cart error:", error);
      res.status(500).json({ error: "Failed to add item to cart" });
    }
  });

  app.patch("/api/cart/items/:id", async (req, res) => {
    try {
      const { quantity } = req.body;
      const sessionId = req.headers.authorization?.replace('Bearer ', '');
      
      if (quantity === undefined) {
        return res.status(400).json({ error: "Quantity is required" });
      }

      if (quantity <= 0) {
        return res.status(400).json({ error: "Quantity must be greater than 0" });
      }

      if (!sessionId) {
        return res.status(401).json({ error: "Session required" });
      }

      const session = await storage.getSession(sessionId);
      if (!session || session.expiresAt <= new Date()) {
        return res.status(401).json({ error: "Invalid or expired session" });
      }

      const existingItem = await storage.getCartItem(req.params.id);
      if (!existingItem) {
        return res.status(404).json({ error: "Cart item not found" });
      }

      let userCart;
      if (session.userId) {
        userCart = await storage.getCartByUserId(session.userId);
      } else {
        userCart = await storage.getCartBySessionId(session.id);
      }

      if (!userCart || existingItem.cartId !== userCart.id) {
        return res.status(403).json({ error: "Unauthorized: Cannot modify this cart item" });
      }

      const item = await storage.updateCartItem(req.params.id, quantity);
      res.json(item);
    } catch (error) {
      console.error("Update cart item error:", error);
      res.status(500).json({ error: "Failed to update cart item" });
    }
  });

  app.delete("/api/cart/items/:id", async (req, res) => {
    try {
      const sessionId = req.headers.authorization?.replace('Bearer ', '');

      if (!sessionId) {
        return res.status(401).json({ error: "Session required" });
      }

      const session = await storage.getSession(sessionId);
      if (!session || session.expiresAt <= new Date()) {
        return res.status(401).json({ error: "Invalid or expired session" });
      }

      const existingItem = await storage.getCartItem(req.params.id);
      if (!existingItem) {
        return res.status(404).json({ error: "Cart item not found" });
      }

      let userCart;
      if (session.userId) {
        userCart = await storage.getCartByUserId(session.userId);
      } else {
        userCart = await storage.getCartBySessionId(session.id);
      }

      if (!userCart || existingItem.cartId !== userCart.id) {
        return res.status(403).json({ error: "Unauthorized: Cannot modify this cart item" });
      }

      const success = await storage.removeCartItem(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Remove cart item error:", error);
      res.status(500).json({ error: "Failed to remove cart item" });
    }
  });

  // Checkout & Payment Routes
  app.post("/api/checkout", requireAuth, async (req, res) => {
    try {
      const user = (req as any).user;
      const { paymentMethod, customerName, customerEmail } = req.body;

      const cart = await storage.getCartByUserId(user.id);
      if (!cart) {
        return res.status(400).json({ error: "Cart is empty" });
      }

      const items = await storage.getCartItems(cart.id);
      if (items.length === 0) {
        return res.status(400).json({ error: "Cart is empty" });
      }

      const total = items.reduce((sum, item) => {
        return sum + (parseFloat(item.price) * item.quantity);
      }, 0);

      const productsData = await Promise.all(
        items.map(async (item) => {
          const product = await storage.getProduct(item.productId);
          return {
            id: product?.id,
            name: product?.name,
            quantity: item.quantity,
            price: item.price,
          };
        })
      );

      const order = await storage.createOrder({
        userId: user.id,
        customerName: customerName || user.username,
        customerEmail: customerEmail || user.email,
        products: JSON.stringify(productsData),
        total: total.toFixed(2),
        paymentMethod: paymentMethod || 'bank_transfer',
        paymentStatus: 'pending',
        status: 'pending',
      });

      await storage.clearCart(cart.id);

      res.status(201).json({ order, message: "Order created successfully" });
    } catch (error) {
      console.error("Checkout error:", error);
      res.status(500).json({ error: "Failed to process checkout" });
    }
  });

  app.post("/api/payment/stripe", requireAuth, async (req, res) => {
    try {
      const user = (req as any).user;
      const { orderId } = req.body;

      const order = await storage.getOrder(orderId);
      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }

      if (order.userId !== user.id) {
        return res.status(403).json({ error: "Unauthorized" });
      }

      let stripeCustomerId = user.stripeCustomerId;
      if (!stripeCustomerId) {
        const customer = await stripeService.createCustomer(user.email, user.username, user.id);
        stripeCustomerId = customer.id;
        await storage.updateUserStripeCustomer(user.id, stripeCustomerId);
      }

      const paymentIntent = await stripeService.createPaymentIntent(
        parseFloat(order.total),
        'usd',
        stripeCustomerId
      );

      await storage.updateOrder(orderId, {
        stripePaymentIntentId: paymentIntent.id,
        paymentMethod: 'stripe',
      });

      res.json({ clientSecret: paymentIntent.client_secret });
    } catch (error) {
      console.error("Stripe payment error:", error);
      res.status(500).json({ error: "Failed to create payment intent" });
    }
  });

  app.get("/api/stripe/config", async (req, res) => {
    try {
      const publishableKey = await getStripePublishableKey();
      res.json({ publishableKey });
    } catch (error) {
      res.status(500).json({ error: "Failed to get Stripe config" });
    }
  });

  const server = createServer(app);
  return server;
}

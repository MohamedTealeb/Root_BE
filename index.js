import dotenv from "dotenv";
import express from "express";
import path from "path";
import { connectDB } from "./DB/connection.js";
import authRoutes from "./src/Modules/auth/auth.routes.js";
import categoryRoutes from "./src/Modules/category/category.routes.js"
import subcategoryRoutes from "./src/Modules/subcategory/subcategory.routes.js"
import menuItemRoutes from "./src/Modules/MenuItems/menuitems.routes.js";
import contactRoutes from "./src/Modules/contact-us/contact-us.routes.js";
import bookingRoutes from "./src/Modules/Booking/booking.routes.js";
import dashboardRoutes from "./src/Modules/dashboard/dashboard.routes.js";
import globalErrorHandler from "./src/middelware/globalErrorHandler.js";
import AppError from "./src/utils/response.js";
import { ERROR_CODES } from "./src/utils/errorCodes.js";
import cors from "cors";
dotenv.config();

const app = express();

app.use(cors({
origin: [
  'http://localhost:3000',
  'http://localhost:3001',
  'https://dashboard.rootsresto.be',
  'https://rootsresto-leuven.be'
],
 // Add all frontend URLs
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'  ]
}));

app.use(express.json());
// Use absolute path so /uploads works regardless of process cwd (fixes 404 on production)
const uploadsDir = path.join(process.cwd(), "uploads");
app.use("/uploads", express.static(uploadsDir));
connectDB();

app.use("/auth", authRoutes);
app.use('/category',categoryRoutes)
app.use('/subcategory',subcategoryRoutes)
app.use("/menu-items", menuItemRoutes);
app.use("/contact", contactRoutes);
app.use("/booking",bookingRoutes)
app.use("/dashboard", dashboardRoutes);

app.get("/health-check", (req, res) => {
    res.send("API is running...");
});

app.use((req, res, next) => {
  next(new AppError(ERROR_CODES.NOT_FOUND));
});

app.use(globalErrorHandler);

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});

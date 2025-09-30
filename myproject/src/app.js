const express = require("express");
require("dotenv").config();
require("./config/database");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const mongoSanitize = require('express-mongo-sanitize');
const xss = require('xss-clean');
const rateLimit = require('./middleware/rateLimit');

const authRoutes = require("./routes/authRoutes");
const courseRoutes = require("./routes/courseRoutes");
const lessonRoutes = require("./routes/lessonRoutes");
const subscriptionRoutes = require("./routes/subscriptionRoutes");
const educatorRoutes = require("./routes/educatorRoutes");
const liveClassRoutes = require("./routes/liveClassRoutes");
const testRoutes = require("./routes/testRoutes");
const doubtRoutes = require("./routes/doubtRoutes");
const materialRoutes = require("./routes/materialRoutes");
const progressRoutes = require("./routes/progressRoutes");
const searchRoutes = require("./routes/searchRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.use(rateLimit);
app.use(mongoSanitize());
app.use(xss());

// routes
app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/lessons", lessonRoutes);
app.use("/api/subscriptions", subscriptionRoutes);
app.use("/api/educators", educatorRoutes);
app.use("/api/live-classes", liveClassRoutes);
app.use("/api/tests", testRoutes);
app.use("/api/doubts", doubtRoutes);
app.use("/api/materials", materialRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/search", searchRoutes);

// health
app.get("/health", (req, res) => res.json({ ok: true }));

// error handler (last)
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));

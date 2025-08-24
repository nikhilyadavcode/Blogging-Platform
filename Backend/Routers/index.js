// const express = require("express")

// const router = express.Router()

// const authRoute = require("./auth")
// const storyRoute = require("./story")
// const userRoute = require("./user")
// const commentRoute = require("./comment")

// router.use("/auth",authRoute)
// router.use("/story",storyRoute)
// router.use("/user",userRoute)
// router.use("/comment",commentRoute)

// app.get("/", (req, res) => {
//   res.send("Backend API is running 🚀");
// });

// module.exports = router


const express = require("express");

const router = express.Router();

const authRoute = require("./auth");
const storyRoute = require("./story");
const userRoute = require("./user");
const commentRoute = require("./comment");

router.get("/", (req, res) => {
  res.send("Backend API is running 🚀");
});

router.use("/auth", authRoute);
router.use("/story", storyRoute);
router.use("/user", userRoute);
router.use("/comment", commentRoute);

module.exports = router;

const mongoose = require("mongoose");
require("dotenv").config();

const User = require("../db/userModel");
const Photo = require("../db/photoModel");

async function check() {
  const url = process.env.DB_URL;
  if (!url) {
    console.error("DB_URL not set");
    process.exit(2);
  }
  try {
    await mongoose.connect(url);
    console.log("Connected to DB");
    const userCount = await User.countDocuments();
    const photoCount = await Photo.countDocuments();
    console.log("Users:", userCount);
    console.log("Photos:", photoCount);
    const users = await User.find({}, "_id first_name last_name")
      .limit(5)
      .lean();
    console.log("Sample users:", users);
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error("Error checking DB:", err);
    process.exit(1);
  }
}
check();

const User = require("../models/user");
const jwt = require("jsonwebtoken");

const {
  generateAccessToken,
} = require("../middleware/jwt"); 


exports.googleAuthController = async (profile) => {
  const email = profile.emails?.[0]?.value;

  if (!email) {
    throw new Error("Google account has no email");
  }

  let user = await User.findOne({ email });

  if (!user) {
    user = await User.create({
      name: profile.displayName,
      email,
      role: "user",
      provider: "google",
    });
  }

  const token = generateAccessToken(user);

  return { user, token };
};

exports.facebookAuthController = async (profile) => {
  const email = profile.emails?.[0]?.value;

  if (!email) {
    throw new Error("Facebook account has no email");
  }

  let user = await User.findOne({ email });

  if (!user) {
    user = await User.create({
      name: profile.displayName,
      email,
      role: "user",
      provider: "facebook",
    });
  }

  const token = generateAccessToken(user);

  return { user, token };
};

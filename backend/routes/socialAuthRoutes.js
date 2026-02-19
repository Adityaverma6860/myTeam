// const express = require("express");
// const passport = require("passport");

// const router = express.Router();

// // Google Login
// router.get(
//   "/google",
//   passport.authenticate("google", { scope: ["profile", "email"] })
// );

// router.get(
//   "/google/callback",
//   passport.authenticate("google", { session: false }),
//   (req, res) => {
//     res.redirect(`http://localhost:3000/social-success?token=${req.user.token}`);
//   }
// );

// // Facebook Login
// router.get(
//   "/facebook",
//   passport.authenticate("facebook", { scope: ["email"] })
// );

// router.get(
//   "/facebook/callback",
//   passport.authenticate("facebook", { session: false }),
//   (req, res) => {
//     res.redirect(`http://localhost:3000/social-success?token=${req.user.token}`);
//   }
// );

// module.exports = router;


// // http://localhost:5000/auth/google
// // http://localhost:5000/auth/facebook


// MVC


const express = require("express");
const passport = require("passport");

const router = express.Router();

// Google
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

router.get(
  "/google/callback",
  passport.authenticate("google", { session: false }),
  (req, res) => {
    res.redirect(`http://localhost:3000/social-success?token=${req.user.token}`);
  }
);

// Facebook
router.get(
  "/facebook",
  passport.authenticate("facebook", { scope: ["email"] })
);

router.get(
  "/facebook/callback",
  passport.authenticate("facebook", { session: false }),
  (req, res) => {
    res.redirect(`http://localhost:3000/social-success?token=${req.user.token}`);
  }
);

module.exports = router;

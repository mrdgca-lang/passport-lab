import express from "express";
const router = express.Router();
import { ensureAuthenticated } from "../middleware/checkAuth";
import { isAdmin } from "../middleware/checkAuth";
import session, { Session } from "express-session";

router.get("/", (req, res) => {
  res.send("welcome");
});

router.get("/dashboard", ensureAuthenticated, (req, res) => {
  res.render("dashboard", {
    user: req.user,
  });
});

router.get("/admin", isAdmin, (req, res) => {
  const store = req.sessionStore;
  if (!store || typeof store.all !== "function") {
    return console.error("Error");
  }
  store.all((err, sessions) => {
    if (err) {
      return console.error(err);
    }

    res.render("admin", {
      user: req.user,
      sessions: sessions,
    });
  });
});

export default router;

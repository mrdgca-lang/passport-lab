import express from "express";
import passport from 'passport';
import { forwardAuthenticated } from "../middleware/checkAuth";

const router = express.Router();

router.get('/github',
  passport.authenticate('github'));


router.get('/github/callback', 
  passport.authenticate('github', { failureRedirect: '/login' }),
  function(req, res) {
    res.redirect('/dashboard');
  });


router.get("/login", forwardAuthenticated, (req, res) => {
    const error = req.session.messages?.at(-1) ?? "";
    res.render("login",{error});
})

router.post(
  "/login",
  passport.authenticate("local", {
    successRedirect: "/dashboard",
    failureRedirect: "/auth/login",
    failureMessage: true
    /* FIX ME: 😭 failureMsg needed when login fails */ 
    // * DONE
  })
);

router.get("/logout", (req, res) => {
  req.logout((err) => {
    if (err) console.log(err);
  });
  res.redirect("/auth/login");
});

router.get("/revokeSession/:sid", (req, res) => {
  const sid = req.params.sid;
  req.sessionStore.destroy(sid, (err) => {
    if (err) {
      console.log(err);
    }
  });
  res.redirect("/admin");
});

export default router;

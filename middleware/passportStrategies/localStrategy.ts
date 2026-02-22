import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { getUserByEmailIdAndPassword, getUserById } from "../../controllers/userController";
import { PassportStrategy } from '../../interfaces/index';

const localStrategy = new LocalStrategy(
  {
    usernameField: "email",
    passwordField: "password",
  },
  (email, password, done) => {
    try {
      const user = getUserByEmailIdAndPassword(email, password);
      return done(null, user!);
    } catch(error: any){
      console.log(error)
      return done(null, false, {
        message: error.message,
      });
    }
  }
);

/*
FIX ME (types) 😭 
*/
// * DONE
passport.serializeUser<number>(function (user, done) {
  done(null, user.id);
});

/*
FIX ME (types) 😭
*/
// * DONE
passport.deserializeUser<number>(function (id, done) {
  let user = getUserById(id);
  if (user) {
    done(null, user);
  } else {
    done({ message: "User not found" }, null);
  }
});

const passportLocalStrategy: PassportStrategy = {
  name: 'local',
  strategy: localStrategy,
};

export default passportLocalStrategy;

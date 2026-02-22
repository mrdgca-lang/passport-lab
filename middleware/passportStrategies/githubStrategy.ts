import { Strategy as GitHubStrategy } from 'passport-github2';
import { PassportStrategy } from '../../interfaces/index';
import { database } from '../../models/userModel';
import { env } from '../../config/env';



const githubStrategy: GitHubStrategy = new GitHubStrategy(
    {
        clientID: env.githubClientId,
        clientSecret:env.githubClientSecret,
        callbackURL: env.githubCallbackUrl,
        passReqToCallback: true,        
    },

    /* FIX ME 😭 */
    async (req: Express.Request, accessToken: string, refreshToken: string, profile: any, done: any) => {
        let user = null;
        user = database.find(user => user.id == profile.id);
        if (!user) {
            user = { id: profile.id, name: profile.displayName };
            database.push(user);
        }
        done(null,user);
    },
);

const passportGitHubStrategy: PassportStrategy = {
    name: 'github',
    strategy: githubStrategy,
};

export default passportGitHubStrategy;

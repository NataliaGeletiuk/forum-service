import {Router} from 'express'
import authorization from '../middlewares/authorization.middleware.js';
import {ADMIN, MODERATOR} from "../configuration/constants.js";
import {isOwner} from "../middlewares/authorizationIsOwner.middleware.js";


const authorizationRouter = Router();


// authorizationRouter.patch('/account/user/:login/role/:role', authorization.hasRole(ADMIN))
// authorizationRouter.delete('/account/user/:login/role/:role', authorization.hasRole(ADMIN))
authorizationRouter.all('/account/user/:login/role/:role', authorization.hasRole(ADMIN));
authorizationRouter.delete('account/user/:login', isOwner('login'), authorization.hasRole(ADMIN));
authorizationRouter.patch('account/user/:login', isOwner('login'), authorization.hasRole(ADMIN));

authorizationRouter.post('/post/:author', isOwner('author'));
authorizationRouter.delete('/post/:id', isOwner('author'), authorization.hasRole(MODERATOR));
authorizationRouter.patch('/post/:id', isOwner('author'));
authorizationRouter.patch('/post/:id/comment/:commenter', isOwner('author'))




export default authorizationRouter;

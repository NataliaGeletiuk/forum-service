export const isOwner = (paramName = 'login') => {
    return (req, res, next) => {
        if (!req.principal) {
            return res.status(401).send('Unauthorized');
        }

        const userLogin = req.principal.userName;
        const ownerFromParams = req.params[paramName];

        if (userLogin === ownerFromParams) {
            return next();
        }

        return res.status(403).send('Access denied');
    };
};
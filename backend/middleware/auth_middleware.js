const auth_middleware = (req, res, next) => {
    if (!req.session?.user) {
        return res.status(401).json('not auth')
    }

    next();
};

module.exports = { auth_middleware }
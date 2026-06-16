const express = require('express')
const session = require('express-session')
const cors = require('cors')


const { auth_middleware } = require('./middleware/auth_middleware.js')


const app = express()

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
}))

app.use(express.json())

app.use(
    session({
        saveUninitialized: false,
        secret: 'abcd-efgi-uiut-njyt',
        resave: false,
        cookie: {
            secure: false,
            httpOnly: true,
            sameSite: 'lax',
            maxAge: 60000 * 15
        }
    })
);

app.use(express.static('static'))


const { auth_router } = require('./modules/auth/express_auth_routes.js')
const { product_router } = require('./modules/products/express_products_routes.js')
const { shoping_cart_router } = require('./modules/shopping_cart/express_shopping_cart_router.js')


app.use(auth_router)
app.use('/api', product_router)
app.use('/api', auth_middleware, shoping_cart_router)


app.listen(2222)


module.export = { app }

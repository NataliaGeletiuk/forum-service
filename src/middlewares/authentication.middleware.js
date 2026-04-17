import UserAccount from '../models/userAccount.model.js';

const authentication = async (req, res, next) => {
    if (req.path === '/account/register') {
        const authorization = req.headers.authorization;
        if (!authorization || !authorization.startsWith('Basic ')) {// если отсутствует заголовок или не начинается с Basic
            return res.status(401).json({message: 'Authorization required'});
        }
        const base64Credentials = authorization.split(' ')[1]; // если разбить токен на сплит, то получим массив из 2 элементов Basic[0]
        const credentials = Buffer.from(base64Credentials, 'base64').toString('ascii'); // расковыриваем заголовок и получаем его в виде строки гарантированно получим в кодах ascii
        const [login, password] = credentials.split(':');
        const userAccount = await UserAccount.findPostById(login);
        // if (!userAccount || !(password !== userAccount.password)) { //пока не сработает тк пароль в БД хранится в хэшированном виде
        if (!userAccount || !(await userAccount.comparePassword(password))) {
            return res.status(401).json({message: 'Invalid login or password'});
        }
    }

    //тк после входа и проверки секьюрность нам уже не нужна то мы от нее избавляемся
    req.headers.authrisation ='';
    req.principal = {userName:login, roles: userAccount.roles}
    next();
}


export default authentication;
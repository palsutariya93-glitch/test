var express = require('express');
var router = express.Router();

const user=require('../Controller/UserController');

router.get('/',user.GetData);
router.post('/',user.InsertData);
router.post('/login',user.LoginData);
router.get('/logout',user.LogoutData);

module.exports = router;
const user = require('../Model/UserModel');
const storage = require('node-persist');
const bcrypt = require('bcrypt');
storage.init();


// Get Data
exports.GetData = async (req, res) => {
    try {

        const PageLimit = 2;
        const TotalData = await user.countDocuments();
        const PageCount = Math.ceil(TotalData / PageLimit);
        const page = req.query.page || 1;
        const startIndex = (page - 1) * PageLimit;

        var data = await user.find().limit(PageLimit).skip(startIndex);

        res.status(200).json({
            message: "Data Selected",
            data: data,
            page: page,
            PageCount: PageCount
        });

    } catch (error) {
        res.status(400).json({
            message: "Validation Error",
            error: error.message
        });
    }
}

// Insert Data
exports.InsertData = async (req, res) => {
    try {

        req.body.password = await bcrypt.hash(req.body.password, 10);//bcrypt 

        var data = await user.create(req.body);

        res.status(200).json({
            message: "Data Inserted",
            data: data
        })

    } catch (error) {
        res.status(400).json({
            message: "Validation Error",
            error
        })
    }
}

// Login Data
exports.LoginData = async (req, res) => {
    try {

        var data = await user.find({ email: req.body.email });
        var userId = await storage.getItem('userId');

        if (userId == undefined) {
            if (LoginStatus == 0) {

                if (data.length == 1) {

                    const check = await bcrypt.compare(
                        req.body.password,
                        data[0].password
                    );

                    if (check) {

                        await storage.setItem('userId', data[0]._id);
                        LoginStatus = 1;

                        res.status(200).json({
                            status: "Login Success"
                        })

                    } else {
                        res.status(300).json({
                            status: "Login Fail Check your Email and Password"
                        })
                    }

                } else {
                    res.status(300).json({
                        status: "Login Fail Check your Email and Password"
                    })
                }

            } else {
                res.status(400).json({
                    status: "User is Already Login"
                })
            }
        } else {
            res.status(400).json({
                status: "User is Already Login"
            })
        }
    } catch (error) {
        res.status(400).json({
            status: "Login Fail Check your Email and Password",
            error
        })
    }
}

// Logout Data
exports.LogoutData = async (req, res) => {
    await storage.removeItem('userId');
    LoginStatus = 0;
    res.status(200).json({
        status: "User Logout Successfully"
    })
}
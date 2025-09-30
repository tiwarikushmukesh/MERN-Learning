const { Router } = require("express");
const adminMiddleware = require("../middleware/admin");
const router = Router();
const {Admin, Course} = require("../db/index");

// Admin Routes
router.post('/signup', async (req, res) => {
  try{
    const {username, password} = req.body;
    await Admin.create({username, password});
    res.send({message: 'Admin created successfully'});
  }catch(err){
    res.status(400).send({message: 'Admin not created'})
  }
});

router.post('/courses', adminMiddleware,async (req, res) => {
  try{
    const {title, description, price, imageLink} = req.body;
    const newCourse = await Course.create({title, description, price, imageLink,});
    res.send({message: "Course created successfully", courseId: newCourse._id});
  }catch(err){
    res.status(400).send({message: 'Course not created'});
  }
});

router.get('/courses', adminMiddleware,async (req, res) => {
  const response = await Course.find({});
  res.json({
    courses: response
  });
});

module.exports = router;

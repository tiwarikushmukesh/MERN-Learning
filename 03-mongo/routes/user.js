const { Router } = require("express");
const router = Router();
const userMiddleware = require("../middleware/user");
const {User, Course} = require("../db/index");
// User Routes
router.post('/signup',async (req, res) => {
    // Implement user signup logic
  const {username, password} = req.body;
  await User.create({username, password});
  res.send({message:"User created successfully"});
});

router.get('/courses', (req, res) => {
    Course.find({}).then((response)=>{
    res.json({response});
  });
});

router.post('/courses/:courseId', userMiddleware, async (req, res) => {
    // Implement course purchase logic
  const courseId = req.params.courseId;
  const username = req.headers.username;
  await User.updateOne({username:username},{"$push":{
    purchasedCourses: courseId
  }});

  res.send({message: "Course purchased!"})
});

// Get purchased courses
router.get('/purchasedCourses', userMiddleware, async (req, res) => {
  try {
    const user = await User.findOne({ username: req.headers.username });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const courses = await Course.find({
      _id: { "$in": user.purchasedCourses }
    });

    res.json({ courses });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router

const express = require('express');
const router = express.Router();
const profileControllers = require('../controller/profileControllers')


router.get("/", profileControllers.getProfiles);
router.get("/:id", profileControllers.getProfileById);
router.post("/", profileControllers.postProfile);
router.put("/:id", profileControllers.putProfile);
router.patch("/:id", profileControllers.patchProfile);
router.delete("/:id", profileControllers.deleteProfile);

module.exports = router;
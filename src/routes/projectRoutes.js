const express = require("express");
const {
  createProject,
  listProjects,
  getProjectById,
  updateProject,
  deleteProject
} = require("../controllers/projectController");
const { createDpr, listDprs } = require("../controllers/dprController");
const authenticate = require("../middleware/auth");
const authorize = require("../middleware/authorize");
const validate = require("../middleware/validate");
const {
  createProjectSchema,
  updateProjectSchema,
  projectQuerySchema
} = require("../validators/projectValidators");
const { createDprSchema, dprQuerySchema } = require("../validators/dprValidators");

const router = express.Router();

router.use(authenticate);

router
  .route("/")
  .post(authorize("admin", "manager"), validate(createProjectSchema), createProject)
  .get(validate(projectQuerySchema, "query"), listProjects);

router
  .route("/:id")
  .get(getProjectById)
  .put(authorize("admin", "manager"), validate(updateProjectSchema), updateProject)
  .delete(authorize("admin"), deleteProject);

router
  .route("/:id/dpr")
  .post(validate(createDprSchema), createDpr)
  .get(validate(dprQuerySchema, "query"), listDprs);

module.exports = router;

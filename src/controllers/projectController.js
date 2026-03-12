const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/apiError");
const { Project, User, DailyReport, Task } = require("../models");

const createProject = asyncHandler(async (req, res) => {
  if (req.body.endDate < req.body.startDate) {
    throw new ApiError(400, "endDate must be greater than or equal to startDate.");
  }

  const project = await Project.create({
    ...req.body,
    createdBy: req.user.id
  });

  res.status(201).json({
    message: "Project created successfully.",
    projectId: project.id
  });
});

const listProjects = asyncHandler(async (req, res) => {
  const where = {};
  if (req.query.status) {
    where.status = req.query.status;
  }

  const result = await Project.findAndCountAll({
    where,
    include: [
      {
        model: User,
        as: "creator",
        attributes: ["id", "name", "email", "role"]
      }
    ],
    limit: req.query.limit,
    offset: req.query.offset,
    order: [["createdAt", "DESC"]]
  });

  res.status(200).json({
    total: result.count,
    limit: req.query.limit,
    offset: req.query.offset,
    projects: result.rows
  });
});

const getProjectById = asyncHandler(async (req, res) => {
  const project = await Project.findByPk(req.params.id, {
    include: [
      {
        model: User,
        as: "creator",
        attributes: ["id", "name", "email", "role"]
      },
      {
        model: Task,
        as: "tasks",
        include: [
          {
            model: User,
            as: "assignee",
            attributes: ["id", "name", "email", "role"]
          }
        ]
      },
      {
        model: DailyReport,
        as: "dailyReports",
        include: [
          {
            model: User,
            as: "user",
            attributes: ["id", "name", "email", "role"]
          }
        ]
      }
    ]
  });

  if (!project) {
    throw new ApiError(404, "Project not found.");
  }

  const payload = project.toJSON();
  payload.tasks.sort((a, b) => a.id - b.id);
  payload.dailyReports.sort((a, b) => new Date(b.date) - new Date(a.date));

  res.status(200).json(payload);
});

const updateProject = asyncHandler(async (req, res) => {
  const project = await Project.findByPk(req.params.id);
  if (!project) {
    throw new ApiError(404, "Project not found.");
  }

  const nextStart = req.body.startDate || project.startDate;
  const nextEnd = req.body.endDate || project.endDate;
  if (nextEnd < nextStart) {
    throw new ApiError(400, "endDate must be greater than or equal to startDate.");
  }

  await project.update(req.body);

  res.status(200).json({
    message: "Project updated successfully.",
    project
  });
});

const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findByPk(req.params.id);
  if (!project) {
    throw new ApiError(404, "Project not found.");
  }

  await project.destroy();

  res.status(200).json({ message: "Project deleted successfully." });
});

module.exports = {
  createProject,
  listProjects,
  getProjectById,
  updateProject,
  deleteProject
};

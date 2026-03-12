const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/apiError");
const { Project, DailyReport, User } = require("../models");

const createDpr = asyncHandler(async (req, res) => {
  const project = await Project.findByPk(req.params.id);
  if (!project) {
    throw new ApiError(404, "Project not found.");
  }

  const dpr = await DailyReport.create({
    projectId: project.id,
    userId: req.user.id,
    date: req.body.date,
    workDescription: req.body.work_description,
    weather: req.body.weather,
    workerCount: req.body.worker_count
  });

  res.status(201).json({
    message: "Daily progress report created successfully.",
    dprId: dpr.id
  });
});

const listDprs = asyncHandler(async (req, res) => {
  const project = await Project.findByPk(req.params.id);
  if (!project) {
    throw new ApiError(404, "Project not found.");
  }

  const where = { projectId: project.id };
  if (req.query.date) {
    where.date = req.query.date;
  }

  const reports = await DailyReport.findAll({
    where,
    include: [
      {
        model: User,
        as: "user",
        attributes: ["id", "name", "email", "role"]
      }
    ],
    order: [["date", "DESC"], ["createdAt", "DESC"]]
  });

  res.status(200).json(reports);
});

module.exports = { createDpr, listDprs };

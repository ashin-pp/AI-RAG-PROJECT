import express from "express";

import {
  parseCommand
}
from "../services/parser.service.js";

import {
  routeCommand
}
from "../services/router.service.js";

import {
  taskAgent
}
from "../agents/task.agent.js";

import {
  Task
}
from "../models/task.model.js";

const router =
  express.Router();

router.get(
  "/test",
  async (req, res) => {

    try {

      // PARSE MESSAGE
      const parsed =
        parseCommand(
          "@rahul @task complete dashboard before 5 pm today"
        );

      // ROUTE TO AGENT
      const agent =
        routeCommand(
          parsed.command
        );

      // TASK AGENT
      if (
        agent === "TASK_AGENT"
      ) {

        // AI EXTRACTION
        const result =
          await taskAgent(
            parsed.message
          );

        // SAVE TO MONGODB
        const savedTask =
          await Task.create({

            title:
              result.title,

            deadline:
              result.deadline,

            assignedTo:
              parsed.mentions[0],
          });

        // RESPONSE
        return res.json({

          success: true,

          parsed,

          agent,

          task: savedTask,
        });
      }

      return res.json({

        success: false,

        message:
          "Unknown Agent",
      });

    } catch (error) {

      console.log(error);

      return res.status(500).json({

        success: false,

        message:
          "Server Error",
      });
    }
  }
);

export default router;
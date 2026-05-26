export function routeCommand(
  command?: string
) {

  switch (command) {

    case "task":
      return "TASK_AGENT";

    case "notify":
      return "NOTIFY_AGENT";

    case "remind":
      return "REMINDER_AGENT";

    case "schedule":
      return "SCHEDULE_AGENT";

    case "polls":
      return "POLL_AGENT";

    case "info":
      return "INFO_AGENT";

    default:
      return "UNKNOWN_AGENT";
  }
}
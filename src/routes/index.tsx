import { createFileRoute } from "@tanstack/react-router";
import Main from "../containers/Main";

export const Route = createFileRoute("/")({ component: Main });

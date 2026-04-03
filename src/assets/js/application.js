// =============================================================================
// STIMULUS APPLICATION
// =============================================================================

import { Application } from "@hotwired/stimulus";

// Start Stimulus application
const application = Application.start();

// Configure Stimulus development experience
application.debug = false;
window.Stimulus = application;

// =============================================================================
// CONTROLLER REGISTRATION
//
// Import and register controllers manually. This approach:
// - Works without a build step
// - Is explicit about what's loaded
// - Supports CDN-based Stimulus via importmap
// =============================================================================

// Example registration (uncomment when adding controllers):
// import ToggleController from "./controllers/toggle_controller.js";
// application.register("toggle", ToggleController);

export { application };
